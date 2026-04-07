# Object Detection Backend

Django REST API backend for object detection using YOLO model.

## Features

- YOLO-based object detection (YOLOv8)
- RESTful API endpoints
- PostgreSQL database
- Session-based detection history
- Real-time detection results
- Confidence threshold configuration
- Statistics and analytics

## Installation

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

## API Endpoints

### Detection
- `POST /api/v1/detection-sessions/detect/` - Perform object detection
- `GET /api/v1/detection-sessions/` - List all sessions
- `GET /api/v1/detection-sessions/{id}/` - Get session details
- `GET /api/v1/detection-sessions/{id}/annotated-image/` - Get annotated image
- `GET /api/v1/detection-sessions/summary/` - Get summary statistics

### Health Check
- `GET /api/v1/health/health/` - Health status and model info

## Environment Variables

See `.env.example` for all available configuration options.
