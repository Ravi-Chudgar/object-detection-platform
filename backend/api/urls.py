from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DetectionSessionViewSet, DetectionViewSet, HealthCheckView

router = DefaultRouter()
router.register(r'detection-sessions', DetectionSessionViewSet, basename='detection-session')
router.register(r'detections', DetectionViewSet, basename='detection')
router.register(r'health', HealthCheckView, basename='health')

urlpatterns = [
    path('', include(router.urls)),
]
