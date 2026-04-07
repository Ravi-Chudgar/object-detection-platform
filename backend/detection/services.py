import logging
from typing import List, Dict, Any, Tuple
import numpy as np
from ultralytics import YOLO
from PIL import Image
import io
from django.conf import settings

logger = logging.getLogger(__name__)


class YOLODetectionService:
    """Service for YOLO-based object detection"""
    
    _instance = None
    _model = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(YOLODetectionService, cls).__new__(cls)
        return cls._instance
    
    def __init__(self):
        if self._model is None:
            self._load_model()
    
    def _load_model(self):
        """Load YOLO model (singleton pattern for efficiency)"""
        try:
            model_name = getattr(settings, 'YOLO_MODEL', 'yolov8n.pt')
            logger.info(f"Loading YOLO model: {model_name}")
            self._model = YOLO(model_name)
            logger.info("YOLO model loaded successfully")
        except Exception as e:
            logger.error(f"Failed to load YOLO model: {str(e)}")
            raise
    
    @property
    def model(self) -> YOLO:
        if self._model is None:
            self._load_model()
        return self._model
    
    def detect(self, image_path: str, confidence: float = None) -> Tuple[List[Dict[str, Any]], bytes]:
        """
        Perform object detection on image with enhanced person detection
        
        Args:
            image_path: Path to image file
            confidence: Confidence threshold (uses setting if not provided)
        
        Returns:
            Tuple of (detections list, annotated image bytes)
        """
        try:
            if confidence is None:
                confidence = getattr(settings, 'MODEL_CONFIDENCE', 0.5)
            
            # Run inference - use CPU for Docker containers
            results = self.model.predict(
                source=image_path,
                conf=confidence,
                device='cpu',
                verbose=False
            )
            
            detections = []
            result = results[0]
            
            # Extract detections
            if result.boxes is not None:
                boxes = result.boxes
                for idx, box in enumerate(boxes):
                    x1, y1, x2, y2 = box.xyxy[0].tolist()
                    confidence_score = float(box.conf[0])
                    class_id = int(box.cls[0])
                    class_name = result.names[class_id]
                    
                    detections.append({
                        'class_name': class_name,
                        'confidence': confidence_score,
                        'bbox': {
                            'x1': x1,
                            'y1': y1,
                            'x2': x2,
                            'y2': y2
                        }
                    })
            
            # Get annotated image and convert to bytes
            annotated_array = result.plot()
            annotated_pil = Image.fromarray(annotated_array)
            
            # Convert to bytes
            img_bytes = io.BytesIO()
            annotated_pil.save(img_bytes, format='PNG')
            img_bytes.seek(0)
            
            logger.info(f"Detection completed: {len(detections)} objects found")
            return detections, img_bytes.getvalue()
            
        except Exception as e:
            logger.error(f"Detection failed: {str(e)}")
            raise
    
    def detect_from_bytes(self, image_bytes: bytes, confidence: float = None) -> Tuple[List[Dict[str, Any]], bytes]:
        """
        Perform detection on image from bytes
        
        Args:
            image_bytes: Image data as bytes
            confidence: Confidence threshold
        
        Returns:
            Tuple of (detections list, annotated image bytes)
        """
        try:
            # Convert bytes to PIL Image - ensure we create a new BytesIO object
            image_stream = io.BytesIO(image_bytes)
            pil_image = Image.open(image_stream)
            
            # Ensure RGB
            if pil_image.mode != 'RGB':
                pil_image = pil_image.convert('RGB')
            
            # Convert to numpy array
            image_array = np.array(pil_image)
            
            if confidence is None:
                confidence = getattr(settings, 'MODEL_CONFIDENCE', 0.5)
            
            logger.info(f"Running detection with confidence={confidence}")
            
            # Run inference
            results = self.model.predict(
                source=image_array,
                conf=confidence,
                device='cpu',  # Use CPU instead of GPU
                verbose=False
            )
            
            detections = []
            result = results[0]
            height, width = image_array.shape[:2]
            
            if result.boxes is not None:
                boxes = result.boxes
                for box in boxes:
                    x1, y1, x2, y2 = box.xyxy[0].tolist()
                    confidence_score = float(box.conf[0])
                    class_id = int(box.cls[0])
                    class_name = result.names[class_id]
                    
                    detections.append({
                        'class_name': class_name,
                        'confidence': confidence_score,
                        'bbox': {
                            'x1': min(x1, width),
                            'y1': min(y1, height),
                            'x2': min(x2, width),
                            'y2': min(y2, height)
                        }
                    })
            
            # Get annotated image and convert to bytes
            annotated_array = result.plot()
            annotated_pil = Image.fromarray(annotated_array)
            
            # Convert to bytes
            img_bytes = io.BytesIO()
            annotated_pil.save(img_bytes, format='PNG')
            img_bytes.seek(0)
            
            logger.info(f"Detection completed: {len(detections)} objects found")
            return detections, img_bytes.getvalue()
            
        except Exception as e:
            logger.error(f"Detection from bytes failed: {str(e)}")
            raise
    
    def get_model_info(self) -> Dict[str, Any]:
        """Get information about loaded model"""
        try:
            model_name = getattr(settings, 'YOLO_MODEL', 'yolov8n.pt')
            return {
                'model_name': model_name,
                'classes': self.model.names if hasattr(self.model, 'names') else {},
            }
        except Exception as e:
            logger.error(f"Failed to get model info: {str(e)}")
            return {}
