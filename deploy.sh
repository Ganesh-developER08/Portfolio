#!/bin/bash

# AWS EC2 Deployment Script for React Portfolio
# This script automates the deployment process on EC2

set -e  # Exit on any error

echo "🚀 Starting deployment process..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Update system packages
echo -e "${BLUE}📦 Updating system packages...${NC}"
sudo apt update && sudo apt upgrade -y

# Install Node.js and npm (if not already installed)
echo -e "${BLUE}📦 Installing Node.js and npm...${NC}"
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt install -y nodejs
fi

echo -e "${GREEN}✓ Node.js version: $(node --version)${NC}"
echo -e "${GREEN}✓ npm version: $(npm --version)${NC}"

# Install Nginx (if not already installed)
echo -e "${BLUE}📦 Installing Nginx...${NC}"
if ! command -v nginx &> /dev/null; then
    sudo apt install -y nginx
fi

# Install project dependencies
echo -e "${BLUE}📦 Installing project dependencies...${NC}"
npm install

# Build the project
echo -e "${BLUE}🔨 Building the project...${NC}"
npm run build

# Create deployment directory
echo -e "${BLUE}📁 Setting up deployment directory...${NC}"
sudo mkdir -p /var/www/portfolio
sudo chown -R $USER:$USER /var/www/portfolio

# Copy build files to Nginx directory
echo -e "${BLUE}📋 Copying build files...${NC}"
sudo rm -rf /var/www/portfolio/*
sudo cp -r dist/* /var/www/portfolio/

# Set proper permissions
sudo chown -R www-data:www-data /var/www/portfolio
sudo chmod -R 755 /var/www/portfolio

# Copy Nginx configuration
echo -e "${BLUE}⚙️  Configuring Nginx...${NC}"
if [ -f "nginx.conf" ]; then
    sudo cp nginx.conf /etc/nginx/sites-available/portfolio
    sudo ln -sf /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
    sudo rm -f /etc/nginx/sites-enabled/default
else
    echo -e "${BLUE}⚠️  nginx.conf not found. Please configure Nginx manually.${NC}"
fi

# Test Nginx configuration
echo -e "${BLUE}🧪 Testing Nginx configuration...${NC}"
sudo nginx -t

# Restart Nginx
echo -e "${BLUE}🔄 Restarting Nginx...${NC}"
sudo systemctl restart nginx
sudo systemctl enable nginx

# Configure firewall (if UFW is installed)
if command -v ufw &> /dev/null; then
    echo -e "${BLUE}🔥 Configuring firewall...${NC}"
    sudo ufw allow 'Nginx Full'
    sudo ufw allow OpenSSH
    sudo ufw --force enable
fi

echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
echo -e "${GREEN}🌐 Your portfolio is now live!${NC}"
echo -e "${BLUE}Access it at: http://$(curl -s ifconfig.me)${NC}"
