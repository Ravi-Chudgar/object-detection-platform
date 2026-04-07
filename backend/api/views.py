from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from django.db.models import Avg, Count
from django.utils import timezone
from django.core.files.base import ContentFile
import uuid
import time
import logging

from detection.models import DetectionSession, Detection, DetectionStatistics
from detection.services import YOLODetectionService
from .serializers import (
    DetectionSessionSerializer,
    DetectionSerializer,
    DetectionStatisticsSerializer,
    DetectRequestSerializer
)

logger = logging.getLogger(__name__)


class DetectionSessionViewSet(viewsets.ModelViewSet):
    """ViewSet for detection sessions"""
    queryset = DetectionSession.objects.all()
    serializer_class = DetectionSessionSerializer
    parser_classes = (MultiPartParser, FormParser)
    permission_classes = [permissions.AllowAny]
    
    @action(detail=False, methods=['post'], parser_classes=(MultiPartParser, FormParser))
    def detect(self, request):
        """
        Perform object detection on uploaded image
        
        Query parameters:
        - confidence: float (0-1) - detection confidence threshold
        """
        serializer = DetectRequestSerializer(data=request.data)
        
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        session = None
        try:
            # Get confidence threshold
            confidence = serializer.validated_data.get('confidence', 0.5)
            
            # Create session
            session_id = str(uuid.uuid4())
            session = DetectionSession.objects.create(
                session_id=session_id,
                image=serializer.validated_data['image'],
                status='processing'
            )
            
            # Get image file path
            image_file = session.image
            image_path = image_file.path if hasattr(image_file, 'path') else str(image_file)
            
            logger.info(f"Image saved to: {image_path}, confidence: {confidence}")
            
            # Perform detection
            start_time = time.time()
            detection_service = YOLODetectionService()
            detections, annotated_image_bytes = detection_service.detect(image_path, confidence)
            processing_time = time.time() - start_time
            
            # Count persons in detections
            person_count = sum(1 for det in detections if det['class_name'].lower() == 'person')
            
            # Save detections to database
            for det in detections:
                Detection.objects.create(
                    session=session,
                    class_name=det['class_name'],
                    confidence=det['confidence'],
                    bbox_x1=det['bbox']['x1'],
                    bbox_y1=det['bbox']['y1'],
                    bbox_x2=det['bbox']['x2'],
                    bbox_y2=det['bbox']['y2'],
                )
            
            # Save annotated image
            annotated_filename = f"{session_id}_annotated.png"
            session.annotated_image.save(
                annotated_filename,
                ContentFile(annotated_image_bytes),
                save=True
            )
            
            # Update session
            session.status = 'completed'
            session.processing_time = processing_time
            session.person_count = person_count
            session.save()
            
            # Update statistics
            self._update_statistics()
            
            logger.info(f"Detection completed for session {session_id}: {len(detections)} objects")
            
            response_data = DetectionSessionSerializer(session).data
            response_data['annotated_image'] = f'/api/v1/detection-sessions/{session.id}/annotated-image/'
            
            return Response(response_data, status=status.HTTP_201_CREATED)
            
        except Exception as e:
            logger.error(f"Detection error: {str(e)}")
            if session:
                session.status = 'failed'
                session.save()
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
    
    @action(detail=True, methods=['get'])
    def annotated_image(self, request, pk=None):
        """Retrieve annotated image with detection frames for a session"""
        from django.http import FileResponse
        session = self.get_object()
        if session.annotated_image:
            try:
                response = FileResponse(session.annotated_image.open('rb'), content_type='image/png')
                response['Content-Disposition'] = f'inline; filename="{session.session_id}_annotated.png"'
                return response
            except Exception as e:
                logger.error(f"Error serving annotated image: {str(e)}")
        
        # Fallback to original image if annotated not available
        if session.image:
            try:
                response = FileResponse(session.image.open('rb'), content_type='image/png')
                response['Content-Disposition'] = f'inline; filename="{session.session_id}.png"'
                return response
            except Exception as e:
                logger.error(f"Error serving image: {str(e)}")
        
        return Response({'error': 'No image found'}, status=status.HTTP_404_NOT_FOUND)
    
    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """Get detection statistics"""
        stats = DetectionStatistics.objects.first()
        if stats:
            serializer = DetectionStatisticsSerializer(stats)
            return Response(serializer.data)
        return Response({})
    
    @action(detail=False, methods=['get'])
    def summary(self, request):
        """Get summary statistics"""
        total_sessions = DetectionSession.objects.count()
        total_detections = Detection.objects.count()
        avg_confidence = Detection.objects.aggregate(Avg('confidence'))['confidence__avg'] or 0
        avg_processing = DetectionSession.objects.filter(
            status='completed'
        ).aggregate(Avg('processing_time'))['processing_time__avg'] or 0
        
        return Response({
            'total_sessions': total_sessions,
            'total_detections': total_detections,
            'average_confidence': round(avg_confidence, 3),
            'average_processing_time': round(avg_processing, 3),
        })
    
    @staticmethod
    def _update_statistics():
        """Update daily statistics"""
        from django.utils import timezone
        today = timezone.now().date()
        
        stats, created = DetectionStatistics.objects.get_or_create(date=today)
        stats.total_sessions = DetectionSession.objects.filter(created_at__date=today).count()
        stats.total_detections = Detection.objects.filter(created_at__date=today).count()
        stats.avg_confidence = Detection.objects.filter(
            created_at__date=today
        ).aggregate(Avg('confidence'))['confidence__avg'] or 0
        stats.avg_processing_time = DetectionSession.objects.filter(
            created_at__date=today,
            status='completed'
        ).aggregate(Avg('processing_time'))['processing_time__avg'] or 0
        
        stats.save()


class DetectionViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for individual detections"""
    queryset = Detection.objects.all()
    serializer_class = DetectionSerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        queryset = Detection.objects.all()
        session_id = self.request.query_params.get('session_id')
        if session_id:
            queryset = queryset.filter(session__session_id=session_id)
        return queryset


class HealthCheckView(viewsets.ViewSet):
    """Health check endpoint"""
    permission_classes = [permissions.AllowAny]
    
    @action(detail=False, methods=['get'])
    def health(self, request):
        try:
            detection_service = YOLODetectionService()
            model_info = detection_service.get_model_info()
            return Response({
                'status': 'healthy',
                'model': model_info,
            })
        except Exception as e:
            return Response({
                'status': 'unhealthy',
                'error': str(e)
            }, status=status.HTTP_503_SERVICE_UNAVAILABLE)
