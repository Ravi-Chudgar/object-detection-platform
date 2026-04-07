import pytest
from django.test import TestCase
from detection.models import DetectionSession, Detection


@pytest.mark.django_db
class TestDetectionSession(TestCase):
    
    def setUp(self):
        self.session = DetectionSession.objects.create(
            session_id='test-session-001',
            status='completed',
            processing_time=1.5
        )
    
    def test_session_creation(self):
        self.assertEqual(self.session.session_id, 'test-session-001')
        self.assertEqual(self.session.status, 'completed')
    
    def test_session_string_representation(self):
        self.assertIn('test-session-001', str(self.session))


@pytest.mark.django_db
class TestDetection(TestCase):
    
    def setUp(self):
        self.session = DetectionSession.objects.create(
            session_id='test-session-002',
            status='completed'
        )
        self.detection = Detection.objects.create(
            session=self.session,
            class_name='person',
            confidence=0.95,
            bbox_x1=10.0,
            bbox_y1=20.0,
            bbox_x2=100.0,
            bbox_y2=150.0
        )
    
    def test_detection_creation(self):
        self.assertEqual(self.detection.class_name, 'person')
        self.assertEqual(self.detection.confidence, 0.95)
    
    def test_detection_relation(self):
        self.assertEqual(self.detection.session, self.session)
        self.assertIn(self.detection, self.session.detections.all())
