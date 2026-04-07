from django.db import models
from django.utils import timezone

class DetectionSession(models.Model):
    """Store detection session records"""
    SESSION_STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
    ]
    
    session_id = models.CharField(max_length=100, unique=True)
    image = models.ImageField(upload_to='sessions/')
    annotated_image = models.ImageField(upload_to='annotated/', null=True, blank=True)
    status = models.CharField(max_length=20, choices=SESSION_STATUS_CHOICES, default='pending')
    processing_time = models.FloatField(null=True, blank=True)
    person_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['session_id']),
            models.Index(fields=['status']),
        ]
    
    def __str__(self):
        return f"Session {self.session_id} - {self.status}"


class Detection(models.Model):
    """Store individual detected objects"""
    session = models.ForeignKey(DetectionSession, on_delete=models.CASCADE, related_name='detections')
    class_name = models.CharField(max_length=100)
    confidence = models.FloatField()
    bbox_x1 = models.FloatField()
    bbox_y1 = models.FloatField()
    bbox_x2 = models.FloatField()
    bbox_y2 = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-confidence']
        indexes = [
            models.Index(fields=['session', 'class_name']),
        ]
    
    def __str__(self):
        return f"{self.class_name} ({self.confidence:.2f})"


class DetectionStatistics(models.Model):
    """Store aggregate statistics"""
    date = models.DateField(auto_now_add=True, unique=True)
    total_detections = models.IntegerField(default=0)
    total_sessions = models.IntegerField(default=0)
    avg_confidence = models.FloatField(default=0.0)
    avg_processing_time = models.FloatField(default=0.0)
    
    class Meta:
        verbose_name_plural = "Detection Statistics"
        ordering = ['-date']
    
    def __str__(self):
        return f"Stats for {self.date}"
