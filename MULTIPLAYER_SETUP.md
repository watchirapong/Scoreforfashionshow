# 🚀 Fashion Show Scoring System - Multiplayer Setup

คู่มือการตั้งค่าและใช้งานระบบ Multiplayer สำหรับแอปพลิเคชันระบบลงคะแนนแฟชั่นโชว์

## 📋 Prerequisites

### Requirements:
- **Node.js** - เวอร์ชัน 18+
- **npm** - สำหรับจัดการ dependencies
- **Socket.IO** - ติดตั้งแล้ว (`socket.io` และ `socket.io-client`)

## 🚀 การติดตั้ง

### 1. ติดตั้ง Dependencies

```bash
# ติดตั้ง Socket.IO
npm install socket.io socket.io-client
```

### 2. เริ่มต้น Multiplayer Server

```bash
# Development mode
npm run dev:multiplayer

# Production mode
npm run start:multiplayer
```

### 3. เริ่มต้น Next.js App

```bash
# Terminal 1: เริ่ม multiplayer server
npm run dev:multiplayer

# Terminal 2: เริ่ม Next.js app
npm run dev
```

## 🌐 การเข้าถึง

### URLs:
- **Next.js App**: `http://localhost:3000`
- **Socket.IO Server**: `http://localhost:3001`
- **ngrok URL**: `https://your-ngrok-url.ngrok.app`

## 🎯 ฟีเจอร์ Multiplayer

### ✅ **Real-time Communication:**
- **WebSocket Connection** - เชื่อมต่อแบบ real-time
- **Room-based System** - แยกห้องตามโชว์
- **User Management** - จัดการผู้ใช้ในห้อง

### ✅ **Live Features:**
- **User Presence** - แสดงผู้ใช้ที่ออนไลน์
- **Real-time Scoring** - อัปเดตคะแนนแบบเรียลไทม์
- **Live Chat** - แชทระหว่างผู้ใช้
- **Status Sync** - ซิงค์สถานะโชว์

### ✅ **UI Components:**
- **MultiplayerStatus** - แสดงสถานะการเชื่อมต่อและผู้ใช้
- **Chat** - ระบบแชทแบบ real-time
- **Connection Indicator** - แสดงสถานะการเชื่อมต่อ

## 🔧 การตั้งค่า

### 1. Environment Variables

สร้างไฟล์ `.env.local`:
```bash
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

### 2. Socket Configuration

ใน `src/lib/socket.ts`:
```typescript
export const initSocket = (roomId?: string) => {
  if (!socket) {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001', {
      transports: ['websocket', 'polling'],
    });
  }
  return socket;
};
```

### 3. Context Integration

ใน `src/context/ShowContext.tsx`:
```typescript
// Socket connection management
useEffect(() => {
  if (state.currentShow && state.currentUser) {
    const roomId = state.currentShow.id;
    const socket = initSocket(roomId);
    
    // Join room and handle events
    socket.emit('join-room', roomId, {
      id: state.currentUser.id,
      name: state.currentUser.name,
      role: state.currentUser.role,
    });
  }
}, [state.currentShow?.id, state.currentUser?.id]);
```

## 📱 การใช้งาน

### 1. **Host:**
1. สร้าง Host และเริ่มโชว์
2. ระบบจะสร้างห้องและเชื่อมต่อ WebSocket
3. ผู้เข้าร่วมสามารถเข้าร่วมห้องได้
4. แชทและอัปเดตสถานะแบบ real-time

### 2. **Participants:**
1. เข้าร่วมเป็น Participant
2. ระบบจะเชื่อมต่อกับห้องของ Host
3. สามารถแชทและดูสถานะแบบ real-time
4. อัปเดตคะแนนแบบเรียลไทม์

### 3. **Real-time Features:**
- **User Join/Leave** - แจ้งเตือนเมื่อมีผู้ใช้เข้าร่วม/ออก
- **Chat** - แชทระหว่างผู้ใช้ในห้อง
- **Score Updates** - อัปเดตคะแนนแบบ real-time
- **Status Changes** - อัปเดตสถานะโชว์แบบ real-time

## 🎮 Socket Events

### Room Events:
```typescript
// Join/Leave room
socket.emit('join-room', roomId, userData);
socket.emit('leave-room', roomId);

// User events
socket.on('user-joined', (user) => {});
socket.on('user-left', (userId) => {});
socket.on('room-users', (users) => {});
```

### Show Events:
```typescript
// Show management
socket.emit('show-started', showData);
socket.emit('show-status-changed', status);
socket.emit('round-started', round);
socket.emit('show-finished');

// Listen for updates
socket.on('show-started', (showData) => {});
socket.on('show-status-changed', (status) => {});
```

### Scoring Events:
```typescript
// Score updates
socket.emit('score-updated', scoreData);
socket.emit('scores-submitted', scores);
socket.emit('bulk-scoring-started');
socket.emit('bulk-scoring-completed');

// Listen for score updates
socket.on('score-updated', (scoreData) => {});
socket.on('scores-submitted', (scores) => {});
```

### Chat Events:
```typescript
// Chat messages
socket.emit('chat-message', message);
socket.emit('typing', userId);
socket.emit('stop-typing', userId);

// Listen for chat
socket.on('chat-message', (message) => {});
socket.on('typing', (userId) => {});
socket.on('stop-typing', (userId) => {});
```

## 🔒 ความปลอดภัย

### Socket.IO Security:
- **CORS Configuration** - ตั้งค่า CORS สำหรับ production
- **Room Validation** - ตรวจสอบสิทธิ์การเข้าห้อง
- **User Authentication** - ตรวจสอบผู้ใช้

### Best Practices:
```javascript
// Server-side validation
socket.on('join-room', (roomId, userData) => {
  // Validate user data
  if (!userData.id || !userData.name) {
    socket.emit('error', 'Invalid user data');
    return;
  }
  
  // Check room access
  if (!hasAccessToRoom(userData.id, roomId)) {
    socket.emit('error', 'Access denied');
    return;
  }
  
  socket.join(roomId);
});
```

## 🛠️ การแก้ไขปัญหา

### 1. Connection Issues
```bash
# ตรวจสอบ server
curl http://localhost:3001

# ตรวจสอบ logs
npm run dev:multiplayer
```

### 2. Socket Errors
```javascript
// Client-side error handling
socket.on('connect_error', (error) => {
  console.error('Connection error:', error);
});

socket.on('error', (error) => {
  console.error('Socket error:', error);
});
```

### 3. Room Issues
```javascript
// Check room status
socket.emit('get-room-status', roomId);
socket.on('room-status', (status) => {
  console.log('Room status:', status);
});
```

## 📊 Monitoring

### Server Monitoring:
```javascript
// Log connections
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});
```

### Client Monitoring:
```javascript
// Connection status
socket.on('connect', () => {
  console.log('Connected to server');
});

socket.on('disconnect', () => {
  console.log('Disconnected from server');
});
```

## 🚀 Deployment

### 1. Production Server
```bash
# Build and start
npm run build
npm run start:multiplayer
```

### 2. Environment Variables
```bash
# Production
NEXT_PUBLIC_SOCKET_URL=https://your-domain.com
NODE_ENV=production
PORT=3001
```

### 3. Reverse Proxy (Nginx)
```nginx
# Socket.IO proxy
location /socket.io/ {
    proxy_pass http://localhost:3001;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
}
```

## 🎯 Tips

1. **Use WebSocket Transport** - สำหรับ real-time performance
2. **Handle Reconnections** - จัดการการเชื่อมต่อใหม่
3. **Validate Data** - ตรวจสอบข้อมูลก่อนส่ง
4. **Monitor Performance** - ตรวจสอบการใช้ bandwidth
5. **Test with Multiple Users** - ทดสอบกับผู้ใช้หลายคน

---

**พัฒนาโดย**: Wcpheal  
**เวอร์ชัน**: 1.0.0  
**อัปเดตล่าสุด**: 2024
