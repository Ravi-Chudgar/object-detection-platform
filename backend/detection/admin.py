from django.contrib import admin
from .models import DetectionSession, Detection, DetectionStatistics

@admin.register(DetectionSession)
class DetectionSessionAdmin(admin.ModelAdmin):
    list_display = ('session_id', 'status', 'processing_time', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('session_id',)
    readonly_fields = ('created_at', 'updated_at', 'processing_time')

@admin.register(Detection)
class DetectionAdmin(admin.ModelAdmin):
    list_display = ('class_name', 'confidence', 'session', 'created_at')
    list_filter = ('class_name', 'confidence')
    search_fields = ('class_name',)

@admin.register(DetectionStatistics)
class DetectionStatisticsAdmin(admin.ModelAdmin):
    list_display = ('date', 'total_sessions', 'total_detections', 'avg_confidence')
    readonly_fields = ('date',)
