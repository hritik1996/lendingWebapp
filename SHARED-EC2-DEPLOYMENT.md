# InfluenceTie Frontend - Shared EC2 Instance Deployment

This guide will help you deploy the InfluenceTie frontend on the same EC2 instance where your backend is already running.

## Prerequisites

- EC2 instance with backend already running
- SSH access to the EC2 instance
- Docker and Docker Compose installed
- Nginx installed and configured

## Architecture Overview

```
Internet → Nginx (Port 80/443) → Frontend (Port 3000) + API Proxy
                                ↓                        ↓
                         Docker Network            api.influencetie.com
                                ↓
                        influencetie-network
```

**Domain Setup:**
- **Frontend:** https://www.influencetie.com → Frontend Container (Port 3000)
- **API Proxy:** https://www.influencetie.com/api/ → https://api.influencetie.com
- **Direct API:** https://api.influencetie.com (Your existing backend)

## Step 1: Prepare Your EC2 Instance

### 1.1 Connect to Your Instance
```bash
ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

### 1.2 Create Application Directory
```bash
sudo mkdir -p /opt/influencetie-frontend
sudo chown $USER:$USER /opt/influencetie-frontend
cd /opt/influencetie-frontend
```

### 1.3 Clone Frontend Repository
```bash
git clone <your-frontend-repo-url> .
```

## Step 2: Configure Environment

### 2.1 Verify Configuration
The configuration is already set for your domain:
```bash
# Check docker-compose.yml - should show:
cat docker-compose.yml | grep -A 5 environment
```

Should show:
```yaml
environment:
  - APP_ENV=production
  - API_URL=https://api.influencetie.com  # Your existing API
  - APP_NAME=InfluenceTie
  - DOMAIN=www.influencetie.com
```

### 2.2 Create Docker Network (if not exists)
```bash
# Create shared network for frontend-backend communication
docker network create influencetie-network
```

### 2.3 Connect Existing Backend to Network
If your backend is not already on this network:
```bash
# Find your backend container name
docker ps

# Connect backend to the network
docker network connect influencetie-network <your-backend-container-name>
```

## Step 3: Deploy Frontend

### 3.1 Run Deployment Script
```bash
./deploy-shared-instance.sh
```

### 3.2 Manual Deployment (Alternative)
If you prefer manual steps:
```bash
# Build and start frontend
docker-compose up -d

# Check if running
docker-compose ps
curl http://localhost:3000/health
```

## Step 4: Configure Nginx

### 4.1 Update Nginx Configuration
```bash
# Copy the shared instance Nginx config
sudo cp nginx-shared-instance.conf /etc/nginx/sites-available/influencetie

# Update backend port in the config if needed
sudo nano /etc/nginx/sites-available/influencetie
# Change 'server localhost:8000;' to your backend port

# Enable the site
sudo ln -sf /etc/nginx/sites-available/influencetie /etc/nginx/sites-enabled/

# Remove default site
sudo rm -f /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

### 4.2 Update Domain Name
Edit the Nginx config to use your domain:
```bash
sudo nano /etc/nginx/sites-available/influencetie
```
Change:
```nginx
server_name your-domain.com www.your-domain.com;
```

## Step 5: Setup SSL (Production)

### 5.1 Run SSL Setup Script
```bash
# Make sure your domain is pointing to this server first
./setup-ssl.sh
```

### 5.2 Manual SSL Setup (Alternative)
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate
sudo certbot --standalone -d www.influencetie.com -d influencetie.com

# Update Nginx to use SSL config
sudo cp nginx-shared-instance.conf /etc/nginx/sites-available/influencetie
sudo nginx -t && sudo systemctl reload nginx
```

## Step 6: Verify Deployment

### 6.1 Health Checks
```bash
# Check frontend container
curl http://localhost:3000/health

# Check through Nginx (HTTP)
curl http://localhost/health

# Check through Nginx (HTTPS)
curl https://www.influencetie.com/health

# Check API proxy
curl https://www.influencetie.com/api/health
```

### 6.2 Test Full Application
- **Frontend:** https://www.influencetie.com
- **API Proxy:** https://www.influencetie.com/api/
- **Direct API:** https://api.influencetie.com

## Port Configuration

| Service  | Internal Port | External Access |
|----------|---------------|-----------------|
| Frontend | 3000          | via Nginx :80   |
| Backend  | 8000          | via Nginx :80/api |
| Nginx    | 80            | Direct          |

## Management Commands

### Frontend Management
```bash
# View frontend logs
docker-compose logs -f

# Restart frontend
docker-compose restart

# Stop frontend
docker-compose down

# Update frontend
git pull origin main
./deploy-shared-instance.sh
```

### Nginx Management
```bash
# Check Nginx status
sudo systemctl status nginx

# Reload Nginx (after config changes)
sudo systemctl reload nginx

# Restart Nginx
sudo systemctl restart nginx

# Test Nginx config
sudo nginx -t
```

### Network Management
```bash
# View Docker networks
docker network ls

# Inspect network
docker network inspect influencetie-network

# View containers in network
docker network inspect influencetie-network | grep -A 5 "Containers"
```

## Troubleshooting

### Common Issues

1. **Frontend not accessible**
   ```bash
   # Check if container is running
   docker-compose ps
   
   # Check container logs
   docker-compose logs
   
   # Check if port 3000 is accessible
   curl http://localhost:3000/health
   ```

2. **API calls failing**
   ```bash
   # Check backend container
   docker ps | grep backend
   
   # Check if backend is on the same network
   docker network inspect influencetie-network
   
   # Test API directly
   curl http://localhost:8000/health  # Adjust port
   ```

3. **Nginx errors**
   ```bash
   # Check Nginx logs
   sudo tail -f /var/log/nginx/error.log
   
   # Check Nginx config
   sudo nginx -t
   
   # Check if ports are in use
   sudo netstat -tulpn | grep :80
   ```

4. **Network connectivity issues**
   ```bash
   # Recreate network
   docker network rm influencetie-network
   docker network create influencetie-network
   
   # Reconnect containers
   docker network connect influencetie-network <frontend-container>
   docker network connect influencetie-network <backend-container>
   ```

### Logs and Monitoring

```bash
# Frontend logs
docker-compose logs -f

# Nginx access logs
sudo tail -f /var/log/nginx/access.log

# Nginx error logs
sudo tail -f /var/log/nginx/error.log

# System resources
htop
df -h
```

## Security Considerations

1. **Firewall Configuration**
   ```bash
   # Only allow necessary ports
   sudo ufw allow ssh
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   sudo ufw enable
   ```

2. **SSL Certificate (Production)**
   ```bash
   # Install Certbot
   sudo apt install certbot python3-certbot-nginx -y
   
   # Get SSL certificate
   sudo certbot --nginx -d yourdomain.com
   ```

## Performance Optimization

1. **Enable Nginx caching** (already configured)
2. **Use CDN** for static assets
3. **Monitor resource usage**
4. **Set up log rotation**

## Backup and Updates

### Regular Updates
```bash
cd /opt/influencetie-frontend
git pull origin main
./deploy-shared-instance.sh
```

### Configuration Backup
```bash
# Backup Nginx config
sudo cp /etc/nginx/sites-available/influencetie ~/nginx-backup-$(date +%Y%m%d).conf

# Backup Docker Compose config
cp docker-compose.yml ~/docker-compose-backup-$(date +%Y%m%d).yml
```

---

## Quick Reference

### Deployment Commands
```bash
# Initial setup
git clone <repo> /opt/influencetie-frontend
cd /opt/influencetie-frontend
./deploy-shared-instance.sh

# Updates
cd /opt/influencetie-frontend
git pull
./deploy-shared-instance.sh

# Check status
docker-compose ps
curl http://localhost/health
```

### Important Files
- `/opt/influencetie-frontend/docker-compose.yml` - Frontend container config
- `/etc/nginx/sites-available/influencetie` - Nginx configuration
- `/opt/influencetie-frontend/deploy-shared-instance.sh` - Deployment script

For additional support, check the logs and ensure both frontend and backend containers are on the same Docker network.
