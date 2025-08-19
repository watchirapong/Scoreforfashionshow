#!/bin/bash

# สคริปต์สำหรับรัน Next.js app กับ ngrok สำหรับ multiplayer

echo "🚀 Starting Fashion Show Scoring System with ngrok for multiplayer..."

# ตรวจสอบว่า port 3000 และ 3001 ว่างหรือไม่
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Port 3000 is already in use. Stopping existing process..."
    pkill -f "next dev"
    sleep 2
fi

if lsof -Pi :3001 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Port 3001 is already in use. Stopping existing process..."
    pkill -f "node server.js"
    sleep 2
fi

# เริ่ม Socket.io server
echo "🔌 Starting Socket.io server..."
node server.js &
SOCKET_PID=$!

# รอให้ Socket.io server เริ่มต้น
echo "⏳ Waiting for Socket.io server to start..."
sleep 3

# เริ่ม Next.js development server
echo "📦 Starting Next.js development server..."
npm run dev &
NEXT_PID=$!

# รอให้ Next.js เริ่มต้น
echo "⏳ Waiting for Next.js to start..."
sleep 5

# ตรวจสอบว่า Next.js ทำงานแล้ว
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Next.js is running on http://localhost:3000"
    echo "✅ Socket.io server is running on http://localhost:3001"
    
    # เริ่ม ngrok สำหรับ Next.js
    echo "🌐 Starting ngrok tunnel for Next.js..."
    ngrok http 3000 --log=stdout &
    NGROK_PID=$!
    
    # รอสักครู่แล้วเริ่ม ngrok สำหรับ Socket.io
    sleep 2
    echo "🌐 Starting ngrok tunnel for Socket.io..."
    ngrok http 3001 --log=stdout &
    NGROK_SOCKET_PID=$!
    
    echo ""
    echo "🎉 Fashion Show Scoring System is ready for multiplayer!"
    echo "📱 Share the ngrok URL with participants to join the room"
    echo "🔌 Socket.io server is also available via ngrok"
    echo ""
    echo "Press Ctrl+C to stop all services"
    
    # รอให้ผู้ใช้กด Ctrl+C
    wait
    
    # เมื่อหยุด ให้หยุดทุก service
    echo "🛑 Stopping all services..."
    kill $NEXT_PID $SOCKET_PID $NGROK_PID $NGROK_SOCKET_PID 2>/dev/null
else
    echo "❌ Failed to start Next.js"
    kill $NEXT_PID $SOCKET_PID
    exit 1
fi
