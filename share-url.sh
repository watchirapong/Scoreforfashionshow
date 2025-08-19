#!/bin/bash

# สคริปต์สำหรับแชร์ URL แบบง่าย

echo "🌐 Fashion Show Scoring System - URL Sharing"
echo "=============================================="

# ตรวจสอบว่า ngrok ทำงานอยู่หรือไม่
if ! pgrep -f "ngrok" > /dev/null; then
    echo "❌ ngrok is not running. Please start it first:"
    echo "   ./start-ngrok.sh"
    exit 1
fi

# ดึง ngrok URL จาก API
echo "📡 Getting ngrok URL..."

# รอสักครู่ให้ ngrok พร้อม
sleep 2

# ดึง URL จาก ngrok API
NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | grep -o '"public_url":"[^"]*"' | head -1 | cut -d'"' -f4)

if [ -z "$NGROK_URL" ]; then
    echo "❌ Could not get ngrok URL. Please check if ngrok is running properly."
    exit 1
fi

echo ""
echo "🎉 Your Fashion Show Scoring System is ready!"
echo ""
echo "📱 Share this URL with participants:"
echo "   $NGROK_URL"
echo ""
echo "📋 Instructions for participants:"
echo "   1. Open the URL in their browser"
echo "   2. Enter their name"
echo "   3. Join the room created by the host"
echo "   4. Start scoring!"
echo ""
echo "🔗 Direct link: $NGROK_URL"
echo ""
echo "💡 Tip: You can copy and paste this URL to share with others"
