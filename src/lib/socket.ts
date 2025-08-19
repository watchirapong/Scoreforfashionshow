import { io, Socket } from 'socket.io-client';

// สร้าง socket instance
let socket: Socket | null = null;

export const initSocket = (roomId?: string) => {
  if (!socket) {
    // ตรวจสอบว่ากำลังใช้ ngrok URL หรือไม่
    const isNgrok = window.location.hostname.includes('ngrok');
    const socketUrl = isNgrok 
      ? window.location.origin.replace('3000', '3001') // เปลี่ยน port จาก 3000 เป็น 3001
      : (process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001');
    
    console.log('Connecting to socket server:', socketUrl);
    
    socket = io(socketUrl, {
      transports: ['websocket', 'polling'],
    });

    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
    });
  }

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Socket event types
export interface SocketEvents {
  // Room events
  'join-room': (roomId: string) => void;
  'leave-room': (roomId: string) => void;
  'user-joined': (user: { id: string; name: string; role: string }) => void;
  'user-left': (userId: string) => void;
  'room-users': (users: Array<{ id: string; name: string; role: string }>) => void;

  // Show events
  'show-started': (showData: any) => void;
  'show-status-changed': (status: string) => void;
  'round-started': (round: string) => void;
  'show-finished': () => void;

  // Scoring events
  'score-updated': (scoreData: any) => void;
  'scores-submitted': (scores: any) => void;
  'bulk-scoring-started': () => void;
  'bulk-scoring-completed': () => void;

  // Chat events
  'chat-message': (message: { id: string; userId: string; userName: string; text: string; timestamp: Date }) => void;
  'typing': (userId: string) => void;
  'stop-typing': (userId: string) => void;
}
