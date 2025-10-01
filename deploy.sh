#!/bin/bash

# InfluenceTie Frontend Deployment Script for EC2
# This script automates the deployment process

set -e  # Exit on any error

echo "🚀 Starting InfluenceTie Frontend Deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="influencetie-frontend"
DOCKER_IMAGE="$APP_NAME:latest"
CONTAINER_NAME="$APP_NAME"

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

# Stop and remove existing container if it exists
print_status "Stopping existing container..."
docker-compose down || true

# Remove old image
print_status "Removing old Docker image..."
docker rmi $DOCKER_IMAGE || true

# Build new image
print_status "Building new Docker image..."
docker-compose build --no-cache

# Start the application
print_status "Starting the application..."
docker-compose up -d

# Wait for the application to be ready
print_status "Waiting for application to be ready..."
sleep 10

# Health check
print_status "Performing health check..."
if curl -f http://localhost/health > /dev/null 2>&1; then
    print_status "✅ Application is running successfully!"
    print_status "🌐 Frontend is available at: http://$(curl -s ifconfig.me)"
else
    print_error "❌ Health check failed. Please check the logs."
    docker-compose logs
    exit 1
fi

# Show running containers
print_status "Running containers:"
docker-compose ps

print_status "🎉 Deployment completed successfully!"
print_status "📋 Useful commands:"
echo "  - View logs: docker-compose logs -f"
echo "  - Stop app: docker-compose down"
echo "  - Restart app: docker-compose restart"
echo "  - Update app: ./deploy.sh"
