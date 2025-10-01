#!/bin/bash

# SSL Setup Script for InfluenceTie (www.influencetie.com)
# Run this after initial deployment to enable HTTPS

set -e

echo "🔒 Setting up SSL for InfluenceTie (www.influencetie.com)..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if running as root
if [ "$EUID" -eq 0 ]; then
    print_error "Please don't run this script as root. Use sudo when needed."
    exit 1
fi

# Check if domain is pointing to this server
print_status "Checking if domain is pointing to this server..."
SERVER_IP=$(curl -s ifconfig.me)
DOMAIN_IP=$(dig +short www.influencetie.com)

if [ "$SERVER_IP" != "$DOMAIN_IP" ]; then
    print_warning "Domain www.influencetie.com is not pointing to this server ($SERVER_IP)"
    print_warning "Current domain IP: $DOMAIN_IP"
    print_warning "Please update your DNS records before continuing."
    read -p "Do you want to continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Install Certbot if not already installed
if ! command -v certbot &> /dev/null; then
    print_status "Installing Certbot..."
    sudo apt update
    sudo apt install -y certbot python3-certbot-nginx
fi

# Stop Nginx temporarily
print_status "Stopping Nginx temporarily for certificate generation..."
sudo systemctl stop nginx

# Get SSL certificate
print_status "Obtaining SSL certificate for www.influencetie.com..."
sudo certbot certonly --standalone \
    -d www.influencetie.com \
    -d influencetie.com \
    --email admin@influencetie.com \
    --agree-tos \
    --no-eff-email \
    --non-interactive

# Check if certificate was obtained successfully
if [ ! -f "/etc/letsencrypt/live/www.influencetie.com/fullchain.pem" ]; then
    print_error "Failed to obtain SSL certificate"
    sudo systemctl start nginx
    exit 1
fi

print_status "SSL certificate obtained successfully!"

# Update Nginx configuration to use SSL
print_status "Updating Nginx configuration for SSL..."
if [ -f "nginx-shared-instance.conf" ]; then
    sudo cp nginx-shared-instance.conf /etc/nginx/sites-available/influencetie
    print_status "SSL-enabled Nginx configuration installed"
else
    print_error "nginx-shared-instance.conf not found!"
    exit 1
fi

# Test Nginx configuration
print_status "Testing Nginx configuration..."
if sudo nginx -t; then
    print_status "Nginx configuration is valid"
else
    print_error "Nginx configuration test failed"
    exit 1
fi

# Start Nginx
print_status "Starting Nginx with SSL configuration..."
sudo systemctl start nginx

# Test SSL certificate
print_status "Testing SSL certificate..."
sleep 5
if curl -f https://www.influencetie.com/health > /dev/null 2>&1; then
    print_status "✅ SSL is working correctly!"
    print_status "🔒 HTTPS site: https://www.influencetie.com"
else
    print_warning "⚠️  SSL test failed, but certificate is installed"
fi

# Setup auto-renewal
print_status "Setting up SSL certificate auto-renewal..."
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer

# Test auto-renewal
print_status "Testing auto-renewal..."
sudo certbot renew --dry-run

print_status "🎉 SSL setup completed successfully!"
print_status "📋 SSL Information:"
echo "  - Certificate location: /etc/letsencrypt/live/www.influencetie.com/"
echo "  - Auto-renewal: Enabled (certbot.timer)"
echo "  - Certificate expires: $(sudo certbot certificates | grep 'Expiry Date' | head -1)"
echo ""
print_status "🌐 Your site is now available at:"
echo "  - https://www.influencetie.com (Frontend)"
echo "  - https://www.influencetie.com/api/ (API Proxy)"
echo "  - https://api.influencetie.com (Direct API)"
echo ""
print_status "🔧 Useful SSL commands:"
echo "  - Check certificates: sudo certbot certificates"
echo "  - Renew certificates: sudo certbot renew"
echo "  - Test renewal: sudo certbot renew --dry-run"
