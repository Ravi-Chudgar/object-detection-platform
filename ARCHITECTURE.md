# Project Architecture Guide

## System Overview

This is a full-stack AI/ML application with containerized microservices architecture.

## Components

### 1. Frontend (React)
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **API Client**: Axios
- **Key Features**:
  - Image upload with preview
  - Real-time detection results
  - Live statistics dashboard
  - Responsive design

### 2. Backend (Django)
- **Framework**: Django 4.2 with Django REST Framework
- **Database**: PostgreSQL
- **Key Modules**:
  - `core/` - Project settings and configuration
  - `detection/` - Models and detection logic
  - `api/` - REST endpoints and serializers

### 3. AI/ML Service
- **Model**: YOLOv8 (You Only Look Once v8)
- **Framework**: PyTorch + Ultralytics
- **Inference**: CPU/GPU support
- **Model Options**: nano, small, medium, large, xlarge

### 4. Database (PostgreSQL)
- **Purpose**: Persistent storage of sessions and detections
- **Tables**: DetectionSession, Detection, DetectionStatistics
- **Connection Pooling**: Django ORM handles connection management

### 5. Reverse Proxy (Nginx)
- **Purpose**: Load balancing and static file serving
- **Configuration**: Virtual hosts for backend and frontend
- **Benefits**: Caching, compression, security headers

## Data Flow

```
User uploads image → Frontend → Nginx → Backend API
                                           ↓
                                    YOLO Model
                                           ↓
                                    Processes image
                                           ↓
                                    Saves to PostgreSQL
                                           ↓
Displays results ← Frontend ← Backend API response
```

## Technology Choices

### Why Django?
- Mature framework with excellent ORM
- Built-in admin panel
- Strong community and third-party packages
- Easy to scale and maintain

### Why React?
- Component-based architecture
- Reusable UI components
- Virtual DOM for performance
- Large ecosystem

### Why PostgreSQL?
- Relational database ideal for structured data
- ACID compliance for data integrity
- Efficient indexing and queries
- Scalability

### Why YOLO?
- Real-time object detection
- Small model sizes (nano for speed)
- High accuracy
- Active development and community support

### Why Docker?
- Containerization for easy deployment
- Environment consistency (dev, test, prod)
- Orchestration with Docker Compose
- Cloud-ready

## Deployment Architecture

```
┌─────────────────────────────────────┐
│         Internet / Users            │
└────────────┬────────────────────────┘
             │ HTTPS/HTTP
             ▼
┌─────────────────────────────────────┐
│    Nginx Reverse Proxy (Port 80)    │
│  - Static Assets                    │
│  - API Gateway                      │
└────────────┬────────────────────────┘
             │
   ┌─────────┴──────────┐
   ▼                    ▼
Frontend Container  Backend Container
:3000              :8000
   │                    │
   └─────────┬──────────┘
             ▼
PostgreSQL Container :5432
```

## Directory Structure Explained

```
object-detection-platform/
│
├── backend/                    # Django backend
│   ├── core/                   # Django settings & config
│   │   ├── settings.py         # Django configuration
│   │   ├── urls.py             # URL routing
│   │   └── wsgi.py             # WSGI app
│   │
│   ├── detection/              # Detection app
│   │   ├── models.py           # Database models
│   │   │                        # - DetectionSession
│   │   │                        # - Detection
│   │   │                        # - DetectionStatistics
│   │   ├── services.py         # YOLO detection logic
│   │   ├── views.py            # (defined in api/)
│   │   └── admin.py            # Admin interface
│   │
│   ├── api/                    # REST API app
│   │   ├── views.py            # REST viewsets
│   │   ├── serializers.py      # DRF serializers
│   │   ├── urls.py             # API routes
│   │   └── permissions.py      # (optional) Custom permissions
│   │
│   ├── tests/                  # Unit & integration tests
│   │   └── test_models.py      # Model tests
│   │
│   ├── manage.py               # Django CLI
│   ├── requirements.txt        # Python dependencies
│   ├── entrypoint.sh           # Container startup script
│   └── README.md               # Backend documentation
│
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── ImageUpload.jsx     # Upload form
│   │   │   ├── DetectionResults.jsx # Results table
│   │   │   └── Statistics.jsx       # Stats dashboard
│   │   │
│   │   ├── api.js              # Axios API client
│   │   ├── App.jsx             # Root component
│   │   ├── main.jsx            # React entry point
│   │   └── index.css           # Global styles
│   │
│   ├── public/                 # Static files
│   ├── package.json            # Dependencies
│   ├── vite.config.js          # Vite configuration
│   └── README.md               # Frontend documentation
│
├── docker/                     # Docker configurations
│   ├── Dockerfile.backend      # Backend image
│   ├── Dockerfile.frontend     # Frontend image
│   └── nginx.conf              # Nginx configuration
│
├── .github/
│   └── workflows/              # GitHub Actions
│       ├── ci-cd.yml           # Main CI/CD pipeline
│       └── code-quality.yml    # Code quality checks
│
├── docker-compose.yml          # Multi-container orchestration
├── .env.example                # Environment template
├── .gitignore                  # Git ignore rules
├── README.md                   # Main documentation
├── GETTING_STARTED.md          # Quick start guide
├── API_REFERENCE.md            # API documentation
└── ARCHITECTURE.md             # This file
```

## Development Workflow

### Local Development
1. Clone repository
2. Create `.env` file from `.env.example`
3. Start services with Docker Compose
4. Access applications:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:8000
   - Admin: http://localhost:8000/admin

### Code Changes
- Backend changes auto-reload (if running with `python manage.py runserver`)
- Frontend changes auto-reload (Vite dev server)
- Database: Run migrations with `python manage.py migrate`

### Testing
- Backend: `pytest tests/` in backend folder
- Frontend: `npm test` (configure if needed)

### Deployment
1. Push to main branch on GitHub
2. GitHub Actions CI/CD triggers:
   - Run tests
   - Build Docker images
   - Push to registry
   - Deploy to cloud (if configured)

## Performance Considerations

### Model Loading
- YOLO model loads on first request (~500MB)
- Singleton pattern prevents repeated loading
- Consider pre-loading in production

### Inference
- First inference: 30-60 seconds (initialization)
- Subsequent: 1-3 seconds (nano model on CPU)
- GPU: 0.2-0.5 seconds per inference

### Database
- Indexes on `session_id`, `status`, `class_name`
- Connection pooling via Django ORM
- Pagination for large datasets

### Frontend
- Gzip compression via Nginx
- CSS minification (Tailwind)
- Image lazy loading (if needed)

## Security Measures

- ✅ CORS configuration
- ✅ Environment variables for secrets
- ✅ Input validation (image files)
- ✅ SQL injection protection (Django ORM)
- ✅ CSRF protection
- ✅ Error handling (no sensitive info in responses)

## Scaling Strategy

### Horizontal Scaling
- YOLO inference can run on multiple replicas
- Database: PostgreSQL replication
- Load balancer: Nginx or cloud LB

### Vertical Scaling
- Increase model size (small, medium, large)
- GPU acceleration for inference
- Connection pooling tuning

### Optimization
- Caching layer (Redis)
- CDN for static files
- Async task processing (Celery)

## Monitoring & Logging

### Current Implementation
- Health check endpoint
- Django logging
- Container health checks

### Recommended Additions
- Application Performance Monitoring (APM)
- Centralized logging (ELK, Datadog)
- Metrics collection (Prometheus)
- Error tracking (Sentry)

## Future Enhancements

1. **Multi-model Support**: Support multiple detection models
2. **Batch Processing**: Process multiple images at once
3. **Video Analysis**: Process video files
4. **Real-time Streaming**: WebSocket for live detection
5. **Model Optimization**: Quantization, pruning for faster inference
6. **Advanced Analytics**: Trend analysis, anomaly detection
7. **User Authentication**: User accounts and API keys
8. **Rate Limiting**: Prevent abuse
9. **Export Features**: Download results as CSV, JSON
10. **Comparison Mode**: Side-by-side detection comparison

---

For implementation details, see:
- [README.md](README.md) - Overview
- [GETTING_STARTED.md](GETTING_STARTED.md) - Setup guide
- [API_REFERENCE.md](API_REFERENCE.md) - API documentation
