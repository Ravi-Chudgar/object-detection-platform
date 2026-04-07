from rest_framework import serializers
from detection.models import DetectionSession, Detection, DetectionStatistics


class DetectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Detection
        fields = ('id', 'class_name', 'confidence', 'bbox_x1', 'bbox_y1', 'bbox_x2', 'bbox_y2', 'created_at')
        read_only_fields = ('id', 'created_at')


class DetectionSessionSerializer(serializers.ModelSerializer):
    detections = DetectionSerializer(many=True, read_only=True)
    detection_count = serializers.SerializerMethodField()
    
    class Meta:
        model = DetectionSession
        fields = ('id', 'session_id', 'image', 'annotated_image', 'status', 'processing_time', 'person_count', 'created_at', 'detections', 'detection_count')
        read_only_fields = ('session_id', 'status', 'processing_time', 'annotated_image', 'person_count', 'created_at')
    
    def get_detection_count(self, obj):
        return obj.detections.count()


class DetectionStatisticsSerializer(serializers.ModelSerializer):
    class Meta:
        model = DetectionStatistics
        fields = ('id', 'date', 'total_detections', 'total_sessions', 'avg_confidence', 'avg_processing_time')
        read_only_fields = ('date',)


class DetectRequestSerializer(serializers.Serializer):
    """Serializer for detection request"""
    image = serializers.ImageField()
    confidence = serializers.FloatField(required=False, min_value=0.0, max_value=1.0)
    
    def validate_confidence(self, value):
        if value and (value < 0 or value > 1):
            raise serializers.ValidationError("Confidence must be between 0 and 1")
        return value
