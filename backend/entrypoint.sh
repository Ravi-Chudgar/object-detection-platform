#!/bin/bash
set -e

echo "Running database migrations..."
python manage.py migrate

echo "Creating superuser..."
python manage.py createsuperuser --noinput --username admin --email admin@example.com || true

echo "Collecting static files..."
python manage.py collectstatic --noinput

echo "Starting Django server..."
gunicorn core.wsgi:application --bind 0.0.0.0:8000 --workers 4
