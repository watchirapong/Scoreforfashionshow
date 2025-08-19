#!/bin/bash

# สคริปต์สำหรับตั้งค่า multiplayer mode

echo "🎭 Setting up Fashion Show Scoring System for Multiplayer..."

# ตรวจสอบว่า ngrok ติดตั้งแล้วหรือไม่
if ! command -v ngrok &> /dev/null; then
    echo "❌ ngrok is not installed. Please install ngrok first:"
    echo "   https://ngrok.com/download"
    exit 1
fi

# ตรวจสอบว่า ngrok authtoken ตั้งค่าแล้วหรือไม่
if [ ! -f ~/.ngrok2/ngrok.yml ]; then
    echo "⚠️  ngrok authtoken not configured."
    echo "   Please run: ngrok authtoken YOUR_TOKEN"
    echo "   Get your token from: https://dashboard.ngrok.com/get-started/your-authtoken"
fi

echo "✅ ngrok is ready"

# ให้สิทธิ์การรันสคริปต์
chmod +x start-ngrok.sh

echo ""
echo "🚀 To start multiplayer mode, run:"
echo "   ./start-ngrok.sh"
echo ""
echo "📱 Or use the npm script:"
echo "   npm run dev:ngrok"
echo ""
echo "🌐 This will create public URLs that others can use to join your room!"
