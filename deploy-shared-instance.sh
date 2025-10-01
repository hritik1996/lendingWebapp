#!/bin/bash

# InfluenceTie Frontend Deployment Script for Shared EC2 Instance
# This script deploys frontend on the same instance as backend

set -e  # Exit on any error

echo "🚀 Starting InfluenceTie Frontend Deployment on Shared Instance..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="influencetie-frontend"
DOCKER_IMAGE="$APP_NAME:latest"
CONTAINER_NAME="$APP_NAME"
NETWORK_NAME="influencetie-network"

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    print_error "Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create network if it doesn't exist (for backend communication)
print_status "Creating Docker network if it doesn't exist..."
docker network create $NETWORK_NAME 2>/dev/null || true

# Stop and remove existing frontend container if it exists
print_status "Stopping existing frontend container..."
docker-compose down || true

# Remove old frontend image
print_status "Removing old frontend Docker image..."
docker rmi $DOCKER_IMAGE 2>/dev/null || true

# Build new frontend image
print_status "Building new frontend Docker image..."
docker-compose build --no-cache

# Start the frontend application
print_status "Starting the frontend application..."
docker-compose up -d

# Wait for the application to be ready
print_status "Waiting for frontend application to be ready..."
sleep 15

# Health check for frontend
print_status "Performing frontend health check..."
if curl -f http://localhost:3000/health > /dev/null 2>&1; then
    print_status "✅ Frontend is running successfully on port 3000!"
else
    print_error "❌ Frontend health check failed. Please check the logs."
    docker-compose logs
    exit 1
fi

# Setup Nginx configuration
print_status "Setting up Nginx configuration..."
if [ -f "nginx-http-only.conf" ]; then
    print_status "Setting up HTTP-only configuration first..."
    sudo cp nginx-http-only.conf /etc/nginx/sites-available/influencetie
    
    # Enable the site
    sudo ln -sf /etc/nginx/sites-available/influencetie /etc/nginx/sites-enabled/
    
    # Remove default Nginx site if it exists
    sudo rm -f /etc/nginx/sites-enabled/default
    
    # Test Nginx configuration
    if sudo nginx -t; then
        print_status "Reloading Nginx configuration..."
        sudo systemctl reload nginx
    else
        print_error "Nginx configuration test failed. Please check the configuration."
        exit 1
    fi
else
    print_warning "nginx-shared-instance.conf not found. Please configure Nginx manually."
fi

# Final health check through Nginx (if configured)
print_status "Performing final health check..."
sleep 5
if curl -f http://localhost/health > /dev/null 2>&1; then
    print_status "✅ Application is accessible through Nginx!"
    print_status "🌐 Frontend is available at: https://www.influencetie.com"
    print_status "🔗 API endpoints available at: https://www.influencetie.com/api/"
    print_status "📡 Direct API: https://api.influencetie.com"
else
    print_warning "⚠️  Direct Nginx access failed, but frontend container is running on port 3000"
    print_status "🌐 Frontend direct access: http://$(curl -s ifconfig.me):3000"
fi

# Show running containers
print_status "Running containers:"
docker-compose ps

print_status "🎉 Frontend deployment completed successfully!"
print_status "📋 Useful commands:"
echo "  - View frontend logs: docker-compose logs -f"
echo "  - Stop frontend: docker-compose down"
echo "  - Restart frontend: docker-compose restart"
echo "  - Update frontend: ./deploy-shared-instance.sh"
echo "  - Check Nginx status: sudo systemctl status nginx"
echo "  - Reload Nginx: sudo systemctl reload nginx"
