# API Reference

## Base URL
```
http://localhost:8000/api/v1
```

## Authentication
Currently, endpoints allow anonymous access. To add authentication, add token auth:
```python
# In settings.py
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.TokenAuthentication',
    ],
}
```

## Detection Sessions

### Upload Image for Detection
```http
POST /detection-sessions/detect/
Content-Type: multipart/form-data

image: <image-file>
confidence: 0.5  # optional, default 0.5
```

**Response (200 OK):**
```json
{
  "id": 1,
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "image": "/media/sessions/image.jpg",
  "status": "completed",
  "processing_time": 1.234,
  "created_at": "2024-01-15T10:30:00Z",
  "detection_count": 5,
  "detections": [
    {
      "id": 1,
      "class_name": "person",
      "confidence": 0.95,
      "bbox_x1": 10.5,
      "bbox_y1": 20.3,
      "bbox_x2": 100.2,
      "bbox_y2": 150.8,
      "created_at": "2024-01-15T10:30:01Z"
    },
    {
      "id": 2,
      "class_name": "car",
      "confidence": 0.87,
      "bbox_x1": 200.0,
      "bbox_y1": 100.0,
      "bbox_x2": 350.0,
      "bbox_y2": 300.0,
      "created_at": "2024-01-15T10:30:01Z"
    }
  ],
  "annotated_image": "/api/v1/detection-sessions/1/annotated-image/"
}
```

### List All Sessions
```http
GET /detection-sessions/?page=1
```

**Query Parameters:**
- `page`: Page number (default: 1)
- (Can add filters for status, date range, etc.)

**Response (200 OK):**
```json
{
  "count": 150,
  "next": "http://localhost:8000/api/v1/detection-sessions/?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "session_id": "550e8400-e29b-41d4-a716-446655440000",
      "status": "completed",
      "processing_time": 1.234,
      "detection_count": 5,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get Session Details
```http
GET /detection-sessions/{id}/
```

**Response (200 OK):**
```json
{
  "id": 1,
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "image": "/media/sessions/image.jpg",
  "status": "completed",
  "processing_time": 1.234,
  "created_at": "2024-01-15T10:30:00Z",
  "detection_count": 5,
  "detections": [...]
}
```

### Get Annotated Image
```http
GET /detection-sessions/{id}/annotated-image/
```

**Response (200 OK):**
```json
{
  "image_url": "/media/sessions/annotated_image.jpg",
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "status": "completed"
}
```

### Get Session Summary Statistics
```http
GET /detection-sessions/summary/
```

**Response (200 OK):**
```json
{
  "total_sessions": 150,
  "total_detections": 542,
  "average_confidence": 0.875,
  "average_processing_time": 1.234
}
```

### Get Daily Statistics
```http
GET /detection-sessions/statistics/
```

**Response (200 OK):**
```json
{
  "id": 1,
  "date": "2024-01-15",
  "total_detections": 25,
  "total_sessions": 10,
  "avg_confidence": 0.89,
  "avg_processing_time": 1.15
}
```

## Detections

### List Detections
```http
GET /detections/?session_id=550e8400-e29b-41d4-a716-446655440000
```

**Query Parameters:**
- `session_id`: Filter by session ID

**Response (200 OK):**
```json
{
  "count": 5,
  "results": [
    {
      "id": 1,
      "class_name": "person",
      "confidence": 0.95,
      "bbox_x1": 10.5,
      "bbox_y1": 20.3,
      "bbox_x2": 100.2,
      "bbox_y2": 150.8,
      "created_at": "2024-01-15T10:30:01Z"
    }
  ]
}
```

### Get Single Detection
```http
GET /detections/{id}/
```

**Response (200 OK):**
```json
{
  "id": 1,
  "class_name": "person",
  "confidence": 0.95,
  "bbox_x1": 10.5,
  "bbox_y1": 20.3,
  "bbox_x2": 100.2,
  "bbox_y2": 150.8,
  "created_at": "2024-01-15T10:30:01Z"
}
```

## Health & Status

### Health Check
```http
GET /health/health/
```

**Response (200 OK):**
```json
{
  "status": "healthy",
  "model": {
    "model_name": "YOLOv8n",
    "classes": {
      "0": "person",
      "1": "bicycle",
      "2": "car",
      ...
    },
    "img_size": [640, 640]
  }
}
```

**Response (503 Service Unavailable):**
```json
{
  "status": "unhealthy",
  "error": "CUDA not available"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid image format",
  "details": "Only PNG, JPG, GIF supported"
}
```

### 404 Not Found
```json
{
  "detail": "Not found."
}
```

### 500 Internal Server Error
```json
{
  "error": "Detection failed",
  "details": "YOLO model inference error"
}
```

## cURL Examples

```bash
# Upload image and detect objects
curl -X POST http://localhost:8000/api/v1/detection-sessions/detect/ \
  -F "image=@/path/to/image.jpg" \
  -F "confidence=0.5"

# List all sessions
curl http://localhost:8000/api/v1/detection-sessions/

# Get session details
curl http://localhost:8000/api/v1/detection-sessions/1/

# Get summary statistics
curl http://localhost:8000/api/v1/detection-sessions/summary/

# Check health
curl http://localhost:8000/api/v1/health/health/
```

## Python Requests Examples

```python
import requests

BASE_URL = "http://localhost:8000/api/v1"

# Upload image
with open("image.jpg", "rb") as f:
    files = {"image": f}
    data = {"confidence": 0.5}
    response = requests.post(
        f"{BASE_URL}/detection-sessions/detect/",
        files=files,
        data=data
    )
    result = response.json()
    print(f"Detections: {result['detection_count']}")

# Get statistics
response = requests.get(f"{BASE_URL}/detection-sessions/summary/")
stats = response.json()
print(f"Total sessions: {stats['total_sessions']}")
```

## Rate Limiting (To Be Implemented)

Recommended rate limiting per user:
- 100 requests per hour for general endpoints
- 10 detections per minute (to control GPU usage)

## Pagination

All list endpoints support pagination:
- `?page=1` - Get first page
- `?page=2` - Get second page
- Default page size: 10 items

## CORS Headers

The API includes CORS headers for cross-origin requests:
```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

---

For more details, refer to the main [README.md](README.md)
