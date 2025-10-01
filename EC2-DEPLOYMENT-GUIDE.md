# InfluenceTie Frontend - EC2 Deployment Guide

This guide will help you deploy the InfluenceTie frontend application on an AWS EC2 instance.

## Prerequisites

- AWS EC2 instance (Ubuntu 20.04 or later recommended)
- SSH access to the EC2 instance
- Domain name (optional, for custom domain setup)

## Step 1: Launch EC2 Instance

1. **Launch an EC2 instance:**
   - Choose Ubuntu Server 20.04 LTS or later
   - Instance type: t3.small or larger (minimum 2GB RAM)
   - Configure security group to allow:
     - SSH (port 22) from your IP
     - HTTP (port 80) from anywhere (0.0.0.0/0)
     - HTTPS (port 443) from anywhere (0.0.0.0/0) - if using SSL

2. **Connect to your instance:**
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-public-ip
   ```

## Step 2: Setup EC2 Instance

1. **Run the setup script:**
   ```bash
   # Download and run the setup script
   curl -fsSL https://raw.githubusercontent.com/your-repo/lendingWebapp/main/setup-ec2.sh -o setup-ec2.sh
   chmod +x setup-ec2.sh
   ./setup-ec2.sh
   ```

2. **Log out and log back in** (required for Docker group changes):
   ```bash
   exit
   ssh -i your-key.pem ubuntu@your-ec2-public-ip
   ```

## Step 3: Deploy the Application

1. **Clone the repository:**
   ```bash
   cd /opt/influencetie
   git clone https://github.com/your-username/lendingWebapp.git .
   ```

2. **Configure environment variables (if needed):**
   ```bash
   # Edit docker-compose.yml if you need to change API URLs or other settings
   nano docker-compose.yml
   ```

3. **Deploy the application:**
   ```bash
   ./deploy.sh
   ```

4. **Verify deployment:**
   ```bash
   # Check if the application is running
   curl http://localhost/health
   
   # View logs
   docker-compose logs -f
   ```

## Step 4: Access Your Application

Your application should now be accessible at:
- **HTTP:** `http://your-ec2-public-ip`
- **Health Check:** `http://your-ec2-public-ip/health`

## Step 5: Domain Setup (Optional)

If you want to use a custom domain:

1. **Point your domain to the EC2 instance:**
   - Create an A record pointing to your EC2 public IP

2. **Setup SSL with Let's Encrypt:**
   ```bash
   # Install Certbot
   sudo apt install certbot python3-certbot-nginx -y
   
   # Get SSL certificate
   sudo certbot --nginx -d yourdomain.com
   ```

3. **Update Nginx configuration for your domain:**
   ```bash
   sudo nano /etc/nginx/sites-available/influencetie
   ```

## Management Commands

### Useful Docker Commands
```bash
# View running containers
docker-compose ps

# View logs
docker-compose logs -f

# Restart the application
docker-compose restart

# Stop the application
docker-compose down

# Update the application
git pull origin main
./deploy.sh
```

### System Management
```bash
# Enable auto-start on boot
sudo systemctl enable influencetie-frontend

# Start/Stop/Restart the service
sudo systemctl start influencetie-frontend
sudo systemctl stop influencetie-frontend
sudo systemctl restart influencetie-frontend

# Check service status
sudo systemctl status influencetie-frontend
```

## Monitoring and Maintenance

### Health Checks
```bash
# Check application health
curl http://localhost/health

# Check Docker container status
docker-compose ps

# Check system resources
htop
df -h
```

### Log Management
```bash
# View application logs
docker-compose logs -f

# View Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# View system logs
sudo journalctl -u influencetie-frontend -f
```

### Backup and Updates

1. **Regular Updates:**
   ```bash
   cd /opt/influencetie
   git pull origin main
   ./deploy.sh
   ```

2. **Backup Configuration:**
   ```bash
   # Backup your configuration files
   tar -czf influencetie-backup-$(date +%Y%m%d).tar.gz \
     docker-compose.yml nginx.conf
   ```

## Troubleshooting

### Common Issues

1. **Port 80 already in use:**
   ```bash
   sudo systemctl stop nginx
   sudo systemctl disable nginx
   ```

2. **Docker permission denied:**
   ```bash
   sudo usermod -aG docker $USER
   # Log out and log back in
   ```

3. **Application not accessible:**
   - Check security group settings
   - Verify firewall rules: `sudo ufw status`
   - Check if container is running: `docker-compose ps`

4. **Build failures:**
   - Check available disk space: `df -h`
   - Check available memory: `free -h`
   - Clear Docker cache: `docker system prune -a`

### Getting Help

- Check application logs: `docker-compose logs`
- Check container status: `docker-compose ps`
- Check system resources: `htop` or `top`
- Verify network connectivity: `curl http://localhost/health`

## Security Recommendations

1. **Keep system updated:**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **Configure firewall properly:**
   ```bash
   sudo ufw allow ssh
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   sudo ufw enable
   ```

3. **Use SSL certificates for production**
4. **Regularly backup your configuration**
5. **Monitor system resources and logs**
6. **Keep Docker and Docker Compose updated**

## Performance Optimization

1. **Enable Nginx caching** (already configured in nginx.conf)
2. **Use a CDN** for static assets
3. **Monitor resource usage** and scale instance if needed
4. **Set up log rotation** to prevent disk space issues

---

For additional support or questions, please refer to the project documentation or contact the development team.
