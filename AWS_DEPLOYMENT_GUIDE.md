# AWS EC2 Deployment Guide - React Portfolio

This guide provides step-by-step instructions to deploy your React portfolio on AWS EC2.

## Prerequisites

- AWS Account
- Basic knowledge of terminal/command line
- Your portfolio project files

---

## Step 1: Launch an EC2 Instance

### 1.1 Sign in to AWS Console
- Go to [AWS Console](https://console.aws.amazon.com/)
- Navigate to **EC2 Dashboard**

### 1.2 Launch Instance
1. Click **"Launch Instance"**
2. **Name**: `portfolio-server` (or any name you prefer)
3. **Application and OS Images (AMI)**:
   - Select **Ubuntu Server 22.04 LTS** (Free tier eligible)
4. **Instance Type**:
   - Select **t2.micro** (Free tier eligible)
5. **Key Pair**:
   - Create new key pair or use existing
   - **Name**: `portfolio-key`
   - **Type**: RSA
   - **Format**: `.pem` (for Mac/Linux) or `.ppk` (for Windows with PuTTY)
   - **Download and save** the key file securely
6. **Network Settings**:
   - Create security group or use existing
   - Allow the following inbound rules:
     - **SSH** (Port 22) - Source: Your IP or 0.0.0.0/0
     - **HTTP** (Port 80) - Source: 0.0.0.0/0
     - **HTTPS** (Port 443) - Source: 0.0.0.0/0
7. **Configure Storage**:
   - 8 GB (default) is sufficient
8. Click **"Launch Instance"**

### 1.3 Wait for Instance to Start
- Wait until **Instance State** shows "Running"
- Note down the **Public IPv4 address**

---

## Step 2: Connect to Your EC2 Instance

### For Mac/Linux:

```bash
# Set proper permissions for your key file
chmod 400 /path/to/portfolio-key.pem

# Connect to EC2
ssh -i /path/to/portfolio-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

### For Windows (using PowerShell):

```powershell
# Connect to EC2
ssh -i C:\path\to\portfolio-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

### For Windows (using PuTTY):
1. Open PuTTY
2. Host Name: `ubuntu@YOUR_EC2_PUBLIC_IP`
3. Connection > SSH > Auth > Browse for your `.ppk` file
4. Click "Open"

---

## Step 3: Transfer Project Files to EC2

### Option A: Using Git (Recommended)

```bash
# On EC2 instance
cd ~
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

### Option B: Using SCP (from your local machine)

```bash
# From your local machine (Mac/Linux)
scp -i /path/to/portfolio-key.pem -r /path/to/your/portfolio ubuntu@YOUR_EC2_PUBLIC_IP:~/

# For Windows (PowerShell)
scp -i C:\path\to\portfolio-key.pem -r C:\path\to\your\portfolio ubuntu@YOUR_EC2_PUBLIC_IP:~/
```

---

## Step 4: Run the Deployment Script

```bash
# Navigate to your project directory
cd ~/portfolio  # or your project folder name

# Make the deployment script executable
chmod +x deploy.sh

# Run the deployment script
./deploy.sh
```

The script will automatically:
- Update system packages
- Install Node.js and npm
- Install Nginx
- Install project dependencies
- Build the project
- Configure Nginx
- Start the web server

---

## Step 5: Verify Deployment

1. Open your browser
2. Navigate to: `http://YOUR_EC2_PUBLIC_IP`
3. Your portfolio should be live! 🎉

---

## Step 6: Configure Domain Name (Optional)

### 6.1 Point Domain to EC2
1. Go to your domain registrar (GoDaddy, Namecheap, etc.)
2. Add an **A Record**:
   - **Host**: `@` (for root domain) or `www`
   - **Value**: Your EC2 Public IP
   - **TTL**: 3600 (or default)

### 6.2 Update Nginx Configuration
```bash
# Edit Nginx config
sudo nano /etc/nginx/sites-available/portfolio

# Change the server_name line:
server_name your-domain.com www.your-domain.com;

# Save and exit (Ctrl+X, then Y, then Enter)

# Test and restart Nginx
sudo nginx -t
sudo systemctl restart nginx
```

---

## Step 7: Set Up SSL Certificate (HTTPS) - Optional but Recommended

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Obtain SSL certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Follow the prompts:
# - Enter your email
# - Agree to terms
# - Choose whether to redirect HTTP to HTTPS (recommended: Yes)

# Certbot will automatically configure Nginx for HTTPS
```

Your site will now be accessible via `https://your-domain.com`

---

## Maintenance Commands

### View Nginx Status
```bash
sudo systemctl status nginx
```

### Restart Nginx
```bash
sudo systemctl restart nginx
```

### View Nginx Error Logs
```bash
sudo tail -f /var/log/nginx/portfolio-error.log
```

### View Nginx Access Logs
```bash
sudo tail -f /var/log/nginx/portfolio-access.log
```

### Update Your Portfolio
```bash
# Pull latest changes (if using Git)
cd ~/portfolio
git pull

# Rebuild and redeploy
npm install
npm run build
sudo rm -rf /var/www/portfolio/*
sudo cp -r dist/* /var/www/portfolio/
sudo systemctl restart nginx
```

---

## Troubleshooting

### Issue: Cannot connect to EC2
**Solution**: Check security group rules allow SSH (port 22) from your IP

### Issue: Website not loading
**Solution**: 
- Check if Nginx is running: `sudo systemctl status nginx`
- Check security group allows HTTP (port 80)
- Check Nginx error logs: `sudo tail -f /var/log/nginx/portfolio-error.log`

### Issue: Build fails
**Solution**: 
- Check Node.js version: `node --version` (should be v18+)
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

### Issue: Permission denied
**Solution**: 
- Ensure proper ownership: `sudo chown -R www-data:www-data /var/www/portfolio`
- Ensure proper permissions: `sudo chmod -R 755 /var/www/portfolio`

---

## Cost Optimization

### Free Tier Limits
- **EC2 t2.micro**: 750 hours/month (free for 12 months)
- **Data Transfer**: 15 GB/month outbound

### To Stop Instance (to save costs)
```bash
# From AWS Console:
EC2 Dashboard > Instances > Select your instance > Instance State > Stop
```

**Note**: Stopping the instance will change its public IP. Consider using an Elastic IP (free when instance is running) for a static IP.

---

## Security Best Practices

1. **Keep system updated**:
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **Configure firewall**:
   ```bash
   sudo ufw allow OpenSSH
   sudo ufw allow 'Nginx Full'
   sudo ufw enable
   ```

3. **Change SSH port** (optional but recommended):
   ```bash
   sudo nano /etc/ssh/sshd_config
   # Change Port 22 to another port (e.g., 2222)
   sudo systemctl restart sshd
   # Update security group to allow new port
   ```

4. **Disable root login**:
   ```bash
   sudo nano /etc/ssh/sshd_config
   # Set: PermitRootLogin no
   sudo systemctl restart sshd
   ```

5. **Use SSL/HTTPS** (see Step 7)

---

## Additional Resources

- [AWS EC2 Documentation](https://docs.aws.amazon.com/ec2/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [Let's Encrypt Documentation](https://letsencrypt.org/docs/)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)

---

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review Nginx error logs
3. Verify all security group rules
4. Ensure all services are running

---

**Congratulations! Your portfolio is now live on AWS EC2! 🚀**
