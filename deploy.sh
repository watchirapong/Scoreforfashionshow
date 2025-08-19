#!/bin/bash

# สคริปต์สำหรับ deployment Fashion Show Scoring System

echo "🚀 Deploying Fashion Show Scoring System..."

# ตรวจสอบว่า Docker ติดตั้งแล้วหรือไม่
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# หยุด services ที่กำลังทำงานอยู่
echo "🛑 Stopping existing services..."
docker-compose down

# Build และ start services
echo "🔨 Building and starting services..."
docker-compose up --build -d

# รอให้ services พร้อมใช้งาน
echo "⏳ Waiting for services to be ready..."
sleep 10

# ตรวจสอบสถานะ services
echo "📊 Checking service status..."
docker-compose ps

# ตรวจสอบ logs
echo "📋 Recent logs:"
docker-compose logs --tail=20

# แสดง URL สำหรับเข้าถึง
echo ""
echo "✅ Deployment completed!"
echo "🌐 Access your application at:"
echo "   - Local: http://localhost"
echo "   - Direct: http://localhost:3000"
echo ""
echo "📱 For mobile access, use your server's IP address:"
echo "   - http://YOUR_SERVER_IP"
echo "   - http://YOUR_SERVER_IP:3000"
echo ""
echo "🔧 Useful commands:"
echo "   - View logs: docker-compose logs -f"
echo "   - Stop services: docker-compose down"
echo "   - Restart services: docker-compose restart"
echo "   - Update: git pull && ./deploy.sh"
