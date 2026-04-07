# 🎯 Object Detection AI Platform

An **enterprise-grade AI/ML application** showcasing real-time object detection using YOLOv8. Built with Django, React, PostgreSQL, and Docker - perfect for portfolio and interviews.

![Architecture](https://img.shields.io/badge/Architecture-Microservices-blue) ![Status](https://img.shields.io/badge/Status-Production%20Ready-green) ![License](https://img.shields.io/badge/License-MIT-orange)

## ✨ Key Features

- 🤖 **Real-time Object Detection** - YOLOv8 powered detection
- 🎨 **Modern UI** - React with Tailwind CSS
- 🔧 **REST API** - Django REST Framework
- 🗄️ **PostgreSQL** - Production database
- 🐳 **Docker & Compose** - Containerized deployment
- 📊 **Statistics Dashboard** - Real-time analytics
- 🔄 **CI/CD Pipeline** - GitHub Actions automated testing
- 🧪 **Unit Tests** - pytest with coverage
- 📈 **Scalable Architecture** - Ready for production

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                  Frontend (React)                    │
│  - Image Upload Component                            │
│  - Detection Results Display                         │
│  - Real-time Statistics Dashboard                    │
└────────────────────┬────────────────────────────────┘
                     │ HTTP/REST
                     ▼
┌─────────────────────────────────────────────────────┐
│                  Nginx Reverse Proxy                 │
│  - Load Balancing                                    │
│  - Static File Serving                               │
│  - SSL/TLS Termination (optional)                    │
└────────────────────┬────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        ▼                         ▼
┌──────────────────┐    ┌──────────────────┐
│ Django Backend   │    │  PostgreSQL DB   │
│ - REST API       │    │  - Sessions      │
│ - YOLO Service   │    │  - Detections    │
│ - Business Logic │    │  - Statistics    │
└──────────────────┘    └──────────────────┘
        │
        ▼
┌──────────────────┐
│   YOLO Model     │
│   (YOLOv8n.pt)   │
└──────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Git
- (Optional) Python 3.11+ and Node.js 18+ for local development

### Option 1: Docker Compose (Recommended)

```bash
# Clone the repository
git clone <repo-url>
cd object-detection-platform

# Copy environment file
cp .env.example .env

# Start all services
docker-compose up -d

# Run migrations
docker-compose exec backend python manage.py migrate

# Create superuser (optional)
docker-compose exec backend python manage.py createsuperuser

# Access the application
# Frontend: http://localhost:3000
# API: http://localhost:8000/api/v1
# Admin: http://localhost:8000/admin
```

### Option 2: Local Development

**Backend Setup:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Start server
python manage.py runserver
```

**Frontend Setup:**
```bash
cd frontend
npm install
npm run dev
```

## 📖 API Documentation

### Base URL
```
http://localhost:8000/api/v1
```

### Endpoints

#### Upload & Detect
```bash
POST /detection-sessions/detect/
Content-Type: multipart/form-data

Parameters:
- image: Image file (PNG, JPG, GIF)
- confidence: Detection confidence threshold (0-1, default: 0.5)

Response:
{
  "id": 1,
  "session_id": "uuid",
  "status": "completed",
  "processing_time": 1.234,
  "detection_count": 5,
  "detections": [
    {
      "id": 1,
      "class_name": "person",
      "confidence": 0.95,
      "bbox_x1": 10.5,
      "bbox_y1": 20.3,
      "bbox_x2": 100.2,
      "bbox_y2": 150.8
    }
  ]
}
```

#### Get Sessions
```bash
GET /detection-sessions/
GET /detection-sessions/{id}/
GET /detection-sessions/summary/
```

#### Get Statistics
```bash
GET /detection-sessions/statistics/

Response:
{
  "total_sessions": 150,
  "total_detections": 542,
  "average_confidence": 0.875,
  "average_processing_time": 1.234
}
```

#### Health Check
```bash
GET /health/health/

Response:
{
  "status": "healthy",
  "model": {
    "model_name": "YOLOv8",
    "classes": {...},
    "img_size": 640
  }
}
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest tests/ -v
pytest tests/ --cov=detection --cov=api  # With coverage
```

### Frontend Tests
```bash
cd frontend
npm run lint
npm run build
```

## 🐳 Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f backend

# Run commands in container
docker-compose exec backend python manage.py migrate
docker-compose exec backend python manage.py createsuperuser

# Rebuild images
docker-compose build --no-cache
```

## 📊 Database Schema

### DetectionSession
- `id` - Primary key
- `session_id` - Unique session identifier (UUID)
- `image` - Uploaded image path
- `status` - pending, processing, completed, failed
- `processing_time` - Inference duration in seconds
- `created_at` - Timestamp
- `updated_at` - Last update timestamp

### Detection
- `id` - Primary key
- `session_id` - Foreign key to DetectionSession
- `class_name` - Object class (e.g., "person", "car")
- `confidence` - Detection confidence score (0-1)
- `bbox_x1, bbox_y1, bbox_x2, bbox_y2` - Bounding box coordinates
- `created_at` - Timestamp

### DetectionStatistics
- `id` - Primary key
- `date` - Date (unique)
- `total_sessions` - Count of sessions for the day
- `total_detections` - Count of detections for the day
- `avg_confidence` - Average confidence score
- `avg_processing_time` - Average processing time

## 🔐 Security Features

- ✅ CORS configuration
- ✅ Environment variable management
- ✅ Database password security
- ✅ Input validation & sanitization
- ✅ Rate limiting ready
- ✅ Health checks
- ✅ Error handling

## 📈 Performance Optimizations

- YOLOv8 nano model for faster inference
- GPU support (via environment configuration)
- Database indexing on frequently queried fields
- Image compression in transit
- Caching headers for static files
- Connection pooling for database

## 🔄 CI/CD Pipeline

GitHub Actions workflows included:

1. **CI/CD Pipeline** (`.github/workflows/ci-cd.yml`)
   - Run backend tests
   - Run frontend tests
   - Code linting
   - Container builds
   - Security scanning
   - Integration tests
   - Deployment

2. **Code Quality** (`.github/workflows/code-quality.yml`)
   - Code formatting checks
   - Type checking
   - Security analysis

## 📦 Deployment

### Cloud Deployment Options

**AWS:**
```bash
# Using ECR and ECS
aws ecr get-login-password --region us-east-1 | docker login ...
docker build -t object-detection-backend ./backend
docker tag object-detection-backend:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/...
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/...
```

**Azure:**
```bash
# Using ACR
az acr login --name <registry-name>
docker build -t object-detection-backend ./backend
docker tag object-detection-backend <registry>.azurecr.io/object-detection-backend
docker push <registry>.azurecr.io/object-detection-backend
```

**Google Cloud:**
```bash
# Using GCR
gcloud auth configure-docker
docker build -t gcr.io/PROJECT-ID/object-detection-backend ./backend
docker push gcr.io/PROJECT-ID/object-detection-backend
```

## 🛠️ Configuration

### Environment Variables

Create `.env` file (see `.env.example`):

```env
# Django
SECRET_KEY=your-secret-key
DEBUG=False
ALLOWED_HOSTS=yourdomain.com

# Database
DB_NAME=detection_db
DB_USER=postgres
DB_PASSWORD=secure-password
DB_HOST=db
DB_PORT=5432

# CORS
CORS_ALLOWED_ORIGINS=https://yourdomain.com

# AI/ML
YOLO_MODEL=yolov8m.pt  # nano, small, medium, large, xlarge
MODEL_CONFIDENCE=0.5
```

## 📚 Project Structure

```
object-detection-platform/
├── backend/
│   ├── core/                 # Django project configuration
│   ├── detection/           # Detection models & services
│   │   ├── models.py
│   │   ├── services.py      # YOLO detection logic
│   │   └── admin.py
│   ├── api/                 # API endpoints
│   │   ├── views.py         # REST views
│   │   ├── serializers.py   # DRF serializers
│   │   └── urls.py
│   ├── tests/               # Unit tests
│   ├── manage.py
│   ├── requirements.txt
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.jsx          # Main app
│   │   ├── api.js           # API client
│   │   └── index.css        # Styles
│   ├── public/
│   ├── package.json
│   └── README.md
├── docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── nginx.conf
├── .github/workflows/       # CI/CD pipelines
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## 🎓 Learning Resources

This project demonstrates:
- Django REST Framework best practices
- React functional components & hooks
- Docker containerization
- CI/CD automation
- AI/ML model integration
- PostgreSQL database design
- API design & documentation
- Testing & security

## 📝 Interview Talking Points

1. **Architecture**: Explain microservices design, containerization benefits
2. **Tech Stack**: Justify technology choices (Django, React, PostgreSQL, YOLO)
3. **Scalability**: Discuss horizontal scaling, caching, load balancing
4. **Security**: Highlight CORS, environment management, input validation
5. **Testing**: Show CI/CD pipeline, automated testing strategy
6. **Performance**: Explain optimization techniques (caching, compression)
7. **DevOps**: Demonstrate Docker knowledge, orchestration capabilities

## 🐛 Troubleshooting

### Port already in use
```bash
# Change ports in docker-compose.yml or
lsof -i :8000  # Find process using port
kill -9 <PID>
```

### Database connection error
```bash
# Check database is running
docker-compose ps

# Restart database
docker-compose restart db
docker-compose exec backend python manage.py migrate
```

### YOLO model download issue
```bash
# Manually download model
docker-compose exec backend python -c "from ultralytics import YOLO; YOLO('yolov8n.pt')"
```

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💻 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📧 Support

For issues and questions, please open a GitHub Issue or contact via email.

---

**Made with ❤️ for AI/ML Portfolio** | Ready for interviews and production deployment
