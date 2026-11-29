# Flaner Backend - Production Deployment Guide

## 🚀 Deployment Options

### Option 1: Docker & Docker Compose (Recommended)

#### Local Development with Docker

```bash
# Start services (PostgreSQL + API + PgAdmin)
docker-compose up -d

# Check logs
docker-compose logs -f api

# Stop services
docker-compose down
```

Access points:
- API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- PgAdmin: http://localhost:5050
  - Email: admin@flaner.com
  - Password: admin

#### Production Deployment

1. **Build Image**
   ```bash
   docker build -t flaner-api:1.0.0 .
   ```

2. **Push to Registry**
   ```bash
   docker tag flaner-api:1.0.0 your-registry/flaner-api:1.0.0
   docker push your-registry/flaner-api:1.0.0
   ```

3. **Deploy to Server**
   ```bash
   docker run -d \
     --name flaner_api \
     -p 8000:8000 \
     -e DATABASE_URL=postgresql://user:pass@db-host:5432/flaner_db \
     -e SECRET_KEY=your-production-secret \
     -e CORS_ORIGINS=https://flaner.com \
     -e ENV=production \
     your-registry/flaner-api:1.0.0
   ```

### Option 2: Traditional Server Deployment

#### Prerequisites
- Python 3.8+
- PostgreSQL 12+
- Supervisor or systemd
- Nginx or Apache

#### Installation

```bash
# Clone repository
cd /var/www/flaner-backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with production settings

# Initialize database
python init_db.py init
```

#### Systemd Service

Create `/etc/systemd/system/flaner-api.service`:

```ini
[Unit]
Description=Flaner FastAPI Backend
After=network.target postgresql.service
Requires=postgresql.service

[Service]
Type=notify
User=www-data
Group=www-data
WorkingDirectory=/var/www/flaner-backend
Environment="PATH=/var/www/flaner-backend/venv/bin"
Environment="DATABASE_URL=postgresql://user:pass@localhost/flaner_db"
Environment="SECRET_KEY=your-production-secret-key"
Environment="ENV=production"
ExecStart=/var/www/flaner-backend/venv/bin/gunicorn \
    app.main:app \
    -w 4 \
    -k uvicorn.workers.UvicornWorker \
    --bind 0.0.0.0:8000 \
    --access-logfile - \
    --error-logfile - \
    --timeout 60

Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Enable and start:
```bash
sudo systemctl daemon-reload
sudo systemctl enable flaner-api
sudo systemctl start flaner-api
```

#### Nginx Configuration

Create `/etc/nginx/sites-available/flaner-api`:

```nginx
upstream flaner_api {
    server 127.0.0.1:8000;
}

server {
    listen 80;
    server_name api.flaner.com;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name api.flaner.com;

    # SSL Certificates (use Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/api.flaner.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.flaner.com/privkey.pem;

    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Logging
    access_log /var/log/nginx/flaner-api-access.log;
    error_log /var/log/nginx/flaner-api-error.log;

    # Proxy
    location / {
        proxy_pass http://flaner_api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 90;
    }

    # Static files (if any)
    location /static/ {
        alias /var/www/flaner-backend/static/;
        expires 7d;
    }
}
```

Enable:
```bash
sudo ln -s /etc/nginx/sites-available/flaner-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Option 3: Cloud Platforms

#### AWS Elastic Beanstalk

1. **Install EB CLI**
   ```bash
   pip install awsebcli
   ```

2. **Initialize**
   ```bash
   eb init -p python-3.11 flaner-api
   ```

3. **Create Environment**
   ```bash
   eb create production \
     --instance-type t3.micro \
     --envvars DATABASE_URL=postgresql://...,SECRET_KEY=...,ENV=production
   ```

4. **Deploy**
   ```bash
   eb deploy
   ```

#### Heroku

1. **Login**
   ```bash
   heroku login
   ```

2. **Create App**
   ```bash
   heroku create flaner-api
   ```

3. **Add PostgreSQL**
   ```bash
   heroku addons:create heroku-postgresql:hobby-dev
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set SECRET_KEY=your-production-secret-key
   heroku config:set CORS_ORIGINS=https://flaner.com
   heroku config:set ENV=production
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

#### Google Cloud Run

1. **Build Image**
   ```bash
   gcloud builds submit --tag gcr.io/PROJECT/flaner-api
   ```

2. **Deploy**
   ```bash
   gcloud run deploy flaner-api \
     --image gcr.io/PROJECT/flaner-api \
     --platform managed \
     --set-env-vars DATABASE_URL=postgresql://...,SECRET_KEY=...
   ```

## 🔒 Security Checklist

Before going to production:

### Environment & Secrets
- [ ] Change `SECRET_KEY` to a strong random value
- [ ] Use environment variables for all secrets
- [ ] Never commit `.env` to version control
- [ ] Use secrets management (AWS Secrets Manager, Vault, etc.)
- [ ] Rotate secrets regularly

### Database
- [ ] Use strong database passwords
- [ ] Enable SSL connections for database
- [ ] Configure database firewall rules
- [ ] Enable automated backups
- [ ] Test backup restoration
- [ ] Use read replicas for redundancy

### HTTPS/TLS
- [ ] Enable HTTPS with valid certificates
- [ ] Use TLS 1.2 or higher
- [ ] Configure HSTS headers
- [ ] Enable automatic certificate renewal

### API Security
- [ ] Implement rate limiting (per IP and user)
- [ ] Add request size limits
- [ ] Validate all inputs
- [ ] Enable CORS properly (specific origins)
- [ ] Implement CSRF protection if needed
- [ ] Add API request logging

### Monitoring & Logging
- [ ] Setup error tracking (Sentry)
- [ ] Enable access logging
- [ ] Monitor application performance
- [ ] Setup alerts for errors/failures
- [ ] Enable database query logging (temporarily)
- [ ] Archive logs securely

### Infrastructure
- [ ] Run behind a firewall
- [ ] Use security groups (restrict ports)
- [ ] Enable WAF (Web Application Firewall)
- [ ] Setup DDoS protection
- [ ] Keep OS and dependencies updated
- [ ] Use strong SSH keys
- [ ] Disable password-based SSH login

## 📊 Performance Optimization

### Application
- Enable connection pooling
- Use database indexes
- Implement caching (Redis)
- Compress responses (gzip)
- Optimize queries
- Use CDN for static assets

### Database
- Tune PostgreSQL settings
- Monitor query performance
- Create indexes on frequently queried columns
- Use materialized views for complex queries
- Regular maintenance (VACUUM, ANALYZE)

### Infrastructure
- Use load balancing
- Auto-scaling based on load
- Use SSD storage
- Optimize network bandwidth
- Use caching layer (Redis)

## 🔄 Continuous Integration/Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Build Docker image
        run: docker build -t flaner-api:${{ github.sha }} .
      
      - name: Push to registry
        run: |
          docker tag flaner-api:${{ github.sha }} your-registry/flaner-api:latest
          docker push your-registry/flaner-api:latest
      
      - name: Deploy
        run: docker pull your-registry/flaner-api:latest && docker run ...
```

## 📈 Scaling Strategy

### Horizontal Scaling
1. Run multiple API instances behind a load balancer
2. Use managed database (AWS RDS, Google Cloud SQL)
3. Separate read-only database replicas
4. Use caching layer for frequently accessed data

### Vertical Scaling
1. Upgrade server resources (CPU, RAM)
2. Optimize application code
3. Tune database settings
4. Use connection pooling

## 🆘 Troubleshooting

### Database Connection Issues
```bash
# Test connection
psql postgresql://user:pass@host/db

# Check server logs
docker-compose logs postgres

# Verify DATABASE_URL format
echo $DATABASE_URL
```

### Application Not Starting
```bash
# Check logs
docker-compose logs api

# Verify dependencies
pip install -r requirements.txt

# Test import
python -c "from app.main import app"
```

### High Memory Usage
```bash
# Monitor
docker stats

# Check for memory leaks
# Optimize pool size in .env
# Reduce worker count in gunicorn
```

## 📞 Support & Monitoring

### Health Monitoring
```bash
# Ping health endpoint
curl https://api.flaner.com/health

# Setup monitoring service
# Add to crontab or use monitoring tool
```

### Error Tracking
Recommended services:
- Sentry
- Rollbar
- Datadog
- CloudWatch

### Performance Monitoring
Recommended tools:
- New Relic
- Datadog
- Prometheus + Grafana
- CloudWatch

---

**Last Updated**: 2024
**Version**: 1.0.0
