# ⚡ Quick Reference Card

## 🚀 Start Here (Copy-Paste Ready)

```bash
# 1. Open PowerShell/Terminal
cd f:\AIML\object-detection-platform

# 2. Setup (first time only)
copy .env.example .env
docker-compose up -d

# 3. Wait 30-60 seconds for services to start
docker-compose ps

# 4. Initialize database
docker-compose exec backend python manage.py migrate

# 5. Open in browser
# Frontend: http://localhost:3000
# Admin: http://localhost:8000/admin
# API Docs: http://localhost:8000/api/v1
```

---

## 📱 Access Points

| Service | URL | User | Password |
|---------|-----|------|----------|
| Frontend | http://localhost:3000 | - | - |
| API | http://localhost:8000/api/v1 | - | - |
| Admin | http://localhost:8000/admin | admin | (you set) |
| Nginx | http://localhost | - | - |

---

## 🔧 Essential Commands

```bash
# View status
docker-compose ps

# View logs
docker-compose logs -f backend

# Stop everything
docker-compose down

# Create admin user
docker-compose exec backend python manage.py createsuperuser

# Run tests
docker-compose exec backend pytest tests/ -v

# Access Django shell
docker-compose exec backend python manage.py shell

# Run migrations
docker-compose exec backend python manage.py migrate
```

---

## 📂 Important Files

| File | Purpose |
|------|---------|
| `.env.example` | Environment template |
| `.env` | Your actual config (copy from .example) |
| `docker-compose.yml` | All 5 services configuration |
| `backend/core/settings.py` | Django configuration |
| `frontend/src/App.jsx` | React main component |
| `backend/detection/services.py` | YOLO detection logic |
| `.github/workflows/ci-cd.yml` | GitHub Actions pipeline |

---

## 🎯 Testing the Application

### Step 1: Upload Image
1. Go to http://localhost:3000
2. Click upload area
3. Select an image with objects (people, cars, etc.)
4. Click "Detect Objects"

### Step 2: View Results
- See detected objects in table
- Check confidence scores
- View bounding box coordinates

### Step 3: Check API
```bash
curl http://localhost:8000/api/v1/detection-sessions/summary/
```

---

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 8000 in use | `netstat -ano \| findstr :8000` then kill |
| Port 3000 in use | Change in docker-compose.yml |
| DB connection error | `docker-compose restart db` |
| Containers not starting | Check logs: `docker-compose logs` |
| Model won't download | Run: `docker-compose exec backend python -c "from ultralytics import YOLO; YOLO('yolov8n.pt')"` |
| Out of memory | Allocate 4GB+ to Docker |

---

## 📚 Documentation

```
README.md              ← Start here (overview)
├── GETTING_STARTED.md ← Setup instructions
├── LAUNCH_GUIDE.md    ← Complete launch guide  
├── API_REFERENCE.md   ← All API endpoints
├── ARCHITECTURE.md    ← System design
└── PROJECT_SUMMARY.md ← Project statistics
```

---

## 🔑 Key Concepts

**Frontend**: React with Tailwind CSS  
**Backend**: Django REST API  
**Database**: PostgreSQL  
**AI/ML**: YOLOv8 from Ultralytics  
**Container**: Docker + Docker Compose  
**CI/CD**: GitHub Actions  

---

## ⚙️ Configuration

Edit `.env` file for:
```
DEBUG=True/False
SECRET_KEY=your_key
YOLO_MODEL=yolov8n.pt
MODEL_CONFIDENCE=0.5
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

---

## 🔗 API Quick Reference

```bash
# Detect objects
POST /api/v1/detection-sessions/detect/
  image: <file>
  confidence: 0.5

# Get sessions
GET /api/v1/detection-sessions/

# Get stats
GET /api/v1/detection-sessions/summary/

# Health check
GET /api/v1/health/health/
```

---

## 📊 Project Stats

- **Backend**: Django REST (1,500+ lines)
- **Frontend**: React/Vite (500+ lines)
- **Docker**: 5 services (backend, frontend, db, redis, nginx)
- **CI/CD**: 2 GitHub Actions workflows
- **Documentation**: 1,500+ lines
- **Total**: 3,500+ lines of code & docs

---

## ✨ Features

✅ Real-time object detection  
✅ Image upload & processing  
✅ Detection history  
✅ Live statistics  
✅ REST API  
✅ Admin panel  
✅ Docker containerized  
✅ Automated CI/CD  
✅ Comprehensive docs  

---

## 🎓 Interview Talking Points

1. **"Explain architecture"** → Microservices with Docker
2. **"Technology stack"** → React, Django, PostgreSQL, YOLO
3. **"How to scale"** → Load balancing, caching, DB optimization
4. **"Security"** → CORS, env variables, input validation
5. **"Testing"** → Pytest for backend, CI/CD pipeline
6. **"Deployment"** → Docker, cloud-ready, monitored

---

## 🚀 Deployment Checklist

- [ ] Change SECRET_KEY
- [ ] Set DEBUG=False
- [ ] Update ALLOWED_HOSTS
- [ ] Setup SSL/HTTPS
- [ ] Configure backups
- [ ] Enable monitoring
- [ ] Setup logging
- [ ] Test load
- [ ] Security audit

---

## 💡 Pro Tips

1. **First run takes longer** - YOLO model downloads (~150MB)
2. **GPU support** - Already configured, just add CUDA
3. **Smaller/faster** - Use yolov8n.pt (nano model)
4. **Add features** - See ARCHITECTURE.md for ideas
5. **Production** - Use Gunicorn + Nginx (already configured)

---

## 📞 Common Issues

**Issue**: Containers won't start  
**Fix**: `docker-compose down -v && docker-compose up -d`

**Issue**: Database won't connect  
**Fix**: `docker-compose exec backend python manage.py migrate`

**Issue**: Port already in use  
**Fix**: Kill process or change port in docker-compose.yml

**Issue**: Out of memory  
**Fix**: Allocate more RAM to Docker Desktop

---

## 🎯 What's Next?

1. ✅ Setup complete (you're here)
2. 📝 Customize styling
3. 🔐 Add authentication
4. 📈 Deploy to cloud
5. 🚀 Monitor production

---

## 📖 For Deep Dives

| Topic | File |
|-------|------|
| **API Documentation** | API_REFERENCE.md |
| **System Design** | ARCHITECTURE.md |
| **Deployment** | LAUNCH_GUIDE.md |
| **Getting Started** | GETTING_STARTED.md |
| **Full Overview** | README.md |

---

**You're all set! 🚀 Start with Step 1 above to launch your application.**

Questions? Check the relevant documentation file above.
