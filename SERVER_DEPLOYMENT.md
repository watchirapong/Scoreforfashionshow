# 🚀 Fashion Show Scoring System - Server Deployment

คู่มือการ deploy แอปพลิเคชันระบบลงคะแนนแฟชั่นโชว์บน production server

## 📋 Prerequisites

### Server Requirements:
- **OS**: Ubuntu 20.04+ / CentOS 8+ / Debian 11+
- **RAM**: 2GB+ (แนะนำ 4GB+)
- **Storage**: 10GB+ free space
- **Network**: Public IP หรือ Domain name

### Software Requirements:
- **Docker**: 20.10+
- **Docker Compose**: 2.0+
- **Git**: สำหรับ clone repository

## 🚀 การติดตั้ง

### 1. ติดตั้ง Docker และ Docker Compose

```bash
# Ubuntu/Debian
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# ติดตั้ง Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 2. Clone Repository

```bash
git clone https://github.com/your-username/score-for-fashion-show.git
cd score-for-fashion-show
```

### 3. Deploy แอปพลิเคชัน

```bash
# ใช้สคริปต์อัตโนมัติ (แนะนำ)
./deploy.sh

# หรือใช้ Docker Compose โดยตรง
docker-compose up --build -d
```

## 🌐 การเข้าถึง

### Local Access:
- **http://localhost** (ผ่าน Nginx)
- **http://localhost:3000** (ตรงไปที่ Next.js)

### Remote Access:
- **http://YOUR_SERVER_IP** (ผ่าน Nginx)
- **http://YOUR_SERVER_IP:3000** (ตรงไปที่ Next.js)

### Domain Access (ถ้ามี):
- **http://your-domain.com** (ต้องตั้งค่า DNS)

## 🔧 การตั้งค่าเพิ่มเติม

### 1. Environment Variables

สร้างไฟล์ `.env`:
```bash
NODE_ENV=production
PORT=3000
CUSTOM_KEY=your-secret-key
```

### 2. SSL/HTTPS (แนะนำ)

ใช้ Let's Encrypt:
```bash
# ติดตั้ง Certbot
sudo apt install certbot python3-certbot-nginx

# สร้าง SSL certificate
sudo certbot --nginx -d your-domain.com
```

### 3. Firewall Configuration

```bash
# เปิด port ที่จำเป็น
sudo ufw allow 80
sudo ufw allow 443
sudo ufw allow 3000
sudo ufw enable
```

## 📊 การจัดการ

### ดูสถานะ Services:
```bash
docker-compose ps
```

### ดู Logs:
```bash
# ดู logs ทั้งหมด
docker-compose logs

# ดู logs แบบ real-time
docker-compose logs -f

# ดู logs ของ service เฉพาะ
docker-compose logs fashion-show-app
```

### Restart Services:
```bash
# Restart ทั้งหมด
docker-compose restart

# Restart เฉพาะ service
docker-compose restart fashion-show-app
```

### Update แอปพลิเคชัน:
```bash
# Pull code ใหม่
git pull

# Deploy ใหม่
./deploy.sh
```

## 🔒 ความปลอดภัย

### 1. Firewall Rules
```bash
# เปิดเฉพาะ port ที่จำเป็น
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443
sudo ufw deny 3000  # ปิด port 3000 ถ้าใช้ Nginx
```

### 2. Environment Variables
- เก็บ secrets ใน `.env` file
- ไม่ commit `.env` file ขึ้น Git
- ใช้ strong passwords

### 3. Regular Updates
```bash
# Update Docker images
docker-compose pull
docker-compose up -d

# Update system packages
sudo apt update && sudo apt upgrade
```

## 🛠️ การแก้ไขปัญหา

### 1. แอปพลิเคชันไม่ทำงาน
```bash
# ตรวจสอบ logs
docker-compose logs fashion-show-app

# Restart service
docker-compose restart fashion-show-app

# Rebuild image
docker-compose up --build -d
```

### 2. Port ถูกใช้งาน
```bash
# ตรวจสอบ port ที่ใช้งาน
sudo netstat -tulpn | grep :3000

# Kill process ที่ใช้ port
sudo kill -9 <PID>
```

### 3. Memory Issues
```bash
# ตรวจสอบ memory usage
docker stats

# Clean up unused resources
docker system prune -a
```

## 📱 การใช้งานบนมือถือ

### 1. เข้าถึงผ่าน IP Address:
- เปิดเบราว์เซอร์บนมือถือ
- เข้า `http://YOUR_SERVER_IP`
- ใช้งานได้เหมือนบนคอมพิวเตอร์

### 2. เข้าถึงผ่าน Domain:
- เปิดเบราว์เซอร์บนมือถือ
- เข้า `http://your-domain.com`
- ใช้งานได้เหมือนบนคอมพิวเตอร์

## 🎯 Performance Optimization

### 1. Nginx Caching
```nginx
# เพิ่มใน nginx.conf
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 2. Docker Resource Limits
```yaml
# เพิ่มใน docker-compose.yml
services:
  fashion-show-app:
    deploy:
      resources:
        limits:
          memory: 1G
          cpus: '0.5'
```

## 📈 Monitoring

### 1. Health Check
```bash
# ตรวจสอบ health status
curl http://localhost/health
```

### 2. Resource Monitoring
```bash
# ดู resource usage
docker stats

# ดู disk usage
df -h
```

## 🔄 Backup และ Recovery

### 1. Backup Data
```bash
# Backup Docker volumes
docker run --rm -v fashion-show-app_data:/data -v $(pwd):/backup alpine tar czf /backup/backup.tar.gz -C /data .
```

### 2. Restore Data
```bash
# Restore from backup
docker run --rm -v fashion-show-app_data:/data -v $(pwd):/backup alpine tar xzf /backup/backup.tar.gz -C /data
```

---

**พัฒนาโดย**: Wcpheal  
**เวอร์ชัน**: 1.0.0  
**อัปเดตล่าสุด**: 2024
