#!/bin/bash

# สคริปต์สำหรับการเริ่มต้นแบบง่าย

echo "🎭 Fashion Show Scoring System - Quick Start"
echo "============================================"

# ตรวจสอบ dependencies
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    exit 1
fi

if ! command -v ngrok &> /dev/null; then
    echo "❌ ngrok is not installed. Please install it first:"
    echo "   https://ngrok.com/download"
    exit 1
fi

echo "✅ Dependencies check passed"

# ติดตั้ง dependencies ถ้ายังไม่ได้ติดตั้ง
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

echo ""
echo "🚀 Starting Fashion Show Scoring System in multiplayer mode..."
echo ""

# รัน multiplayer mode
./start-ngrok.sh
