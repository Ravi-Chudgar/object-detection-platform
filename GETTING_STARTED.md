# Getting Started

## Prerequisites

- Docker Desktop (includes Docker & Docker Compose)
- Git
- A text editor (VS Code recommended)

## Installation Steps

### 1. Clone Repository
```bash
git clone <repository-url>
cd object-detection-platform
```

### 2. Environment Setup
```bash
# Copy example environment file
cp .env.example .env

# Edit .env with your settings (optional for local development)
# Most defaults work fine for local setup
```

### 3. Start with Docker Compose
```bash
# Start all services (backend, frontend, database, nginx)
docker-compose up -d

# Wait for services to be healthy (~30 seconds)
docker-compose ps
```

### 4. Initialize Database
```bash
# Run migrations
docker-compose exec backend python manage.py migrate

# Create admin user
docker-compose exec backend python manage.py createsuperuser
# Follow prompts to create superuser account
```

### 5. (Optional) Load Sample Data
```bash
docker-compose exec backend python manage.py shell
# In shell:
# from detection.models import DetectionStatistics
# DetectionStatistics.objects.create(date=timezone.now().date())
```

## Accessing the Application

- **Frontend**: http://localhost:3000
- **API**: http://localhost:8000/api/v1
- **Admin Panel**: http://localhost:8000/admin
- **Health Check**: http://localhost:8000/api/v1/health/health/

## Common Commands

```bash
# View logs
docker-compose logs -f backend          # Backend logs
docker-compose logs -f frontend         # Frontend logs

# Execute commands
docker-compose exec backend python manage.py createsuperuser
docker-compose exec backend python manage.py migrate
docker-compose exec backend pytest             # Run tests

# Stop services
docker-compose down

# Rebuild services
docker-compose build --no-cache
docker-compose up -d
```

## Local Development (Without Docker)

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Access on http://localhost:5173
```

## Troubleshooting

### Out of memory during YOLO model download
```bash
# The first run downloads ~150MB YOLO model
# Ensure you have at least 4GB free disk space
```

### "Port 8000 already in use"
```bash
# Option 1: Use different port
# Edit docker-compose.yml and change port mapping

# Option 2: Kill existing process
lsof -i :8000
kill -9 <PID>
```

### Database connection failed
```bash
# Restart database service
docker-compose down
docker-compose up -d db
docker-compose up -d backend
```

## Next Steps

1. **Upload an image** - Try with a sample image containing people/objects
2. **Adjust confidence** - Use the slider to adjust detection sensitivity
3. **View statistics** - Check the dashboard for analytics
4. **Explore API** - Use Postman or curl to test endpoints
5. **Check admin panel** - View stored sessions and detections

## Performance Tips

- First detection may take 30-60s (model initialization)
- Subsequent detections are faster
- Use smaller YOLO model (yolov8n) for faster performance
- Adjust confidence threshold to reduce false positives

Good luck! 🚀
