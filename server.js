const { createServer } = require('http');
const { Server } = require('socket.io');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => {
    handle(req, res);
  });

  const io = new Server(server, {
    cors: {
      origin: ["http://localhost:3000", "http://localhost:3002", "https://*.ngrok-free.app", "https://*.ngrok.io"],
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      credentials: true
    }
  });

  // Store room data
  const rooms = new Map();

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Join room
    socket.on('join-room', (roomId, userData) => {
      console.log('Join room request:', { roomId, userData, socketId: socket.id });
      
      // Validate userData first before joining room
      if (!userData || !userData.id || !userData.name) {
        console.error('Invalid user data:', userData);
        socket.emit('error', 'Invalid user data');
        return;
      }
      
      socket.join(roomId);
      
      // Initialize room if it doesn't exist
      if (!rooms.has(roomId)) {
        rooms.set(roomId, {
          users: new Map(),
          show: null,
          scores: new Map()
        });
      }

      const room = rooms.get(roomId);

      // Set user data with default role if not provided
      const userInfo = {
        id: userData.id,
        name: userData.name,
        role: userData.role || 'participant',
        socketId: socket.id
      };

      room.users.set(socket.id, userInfo);

      // Notify others that user joined
      socket.to(roomId).emit('user-joined', {
        id: userInfo.id,
        name: userInfo.name,
        role: userInfo.role
      });

      // Send current room users to the new user
      const users = Array.from(room.users.values()).map(u => ({
        id: u.id,
        name: u.name,
        role: u.role
      }));
      socket.emit('room-users', users);

      console.log(`User ${userInfo.name} joined room ${roomId}`);
    });

    // Leave room
    socket.on('leave-room', (roomId) => {
      const room = rooms.get(roomId);
      if (room) {
        const user = room.users.get(socket.id);
        if (user) {
          socket.to(roomId).emit('user-left', user.id);
          room.users.delete(socket.id);
          
          // Clean up room if empty
          if (room.users.size === 0) {
            rooms.delete(roomId);
          }
        }
      }
      socket.leave(roomId);
    });

    // Show events
    socket.on('show-started', (showData) => {
      const roomId = Array.from(socket.rooms)[1]; // Get room ID
      const room = rooms.get(roomId);
      if (room) {
        room.show = showData;
        socket.to(roomId).emit('show-started', showData);
      }
    });

    socket.on('show-status-changed', (status) => {
      const roomId = Array.from(socket.rooms)[1];
      const room = rooms.get(roomId);
      if (room && room.show) {
        room.show.status = status;
        socket.to(roomId).emit('show-status-changed', status);
      }
    });

    socket.on('round-started', (round) => {
      const roomId = Array.from(socket.rooms)[1];
      socket.to(roomId).emit('round-started', round);
    });

    socket.on('show-finished', () => {
      const roomId = Array.from(socket.rooms)[1];
      socket.to(roomId).emit('show-finished');
    });

    // Scoring events
    socket.on('score-updated', (scoreData) => {
      const roomId = Array.from(socket.rooms)[1];
      const room = rooms.get(roomId);
      if (room) {
        room.scores.set(scoreData.contestantId, scoreData);
        socket.to(roomId).emit('score-updated', scoreData);
      }
    });

    socket.on('scores-submitted', (scores) => {
      const roomId = Array.from(socket.rooms)[1];
      socket.to(roomId).emit('scores-submitted', scores);
    });

    socket.on('bulk-scoring-started', () => {
      const roomId = Array.from(socket.rooms)[1];
      socket.to(roomId).emit('bulk-scoring-started');
    });

    socket.on('bulk-scoring-completed', () => {
      const roomId = Array.from(socket.rooms)[1];
      socket.to(roomId).emit('bulk-scoring-completed');
    });

    // Chat events
    socket.on('chat-message', (message) => {
      const roomId = Array.from(socket.rooms)[1];
      socket.to(roomId).emit('chat-message', message);
    });

    socket.on('typing', (userId) => {
      const roomId = Array.from(socket.rooms)[1];
      socket.to(roomId).emit('typing', userId);
    });

    socket.on('stop-typing', (userId) => {
      const roomId = Array.from(socket.rooms)[1];
      socket.to(roomId).emit('stop-typing', userId);
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
      
      // Remove user from all rooms
      rooms.forEach((room, roomId) => {
        const user = room.users.get(socket.id);
        if (user) {
          socket.to(roomId).emit('user-left', user.id);
          room.users.delete(socket.id);
          
          // Clean up room if empty
          if (room.users.size === 0) {
            rooms.delete(roomId);
          }
        }
      });
    });
  });

  const PORT = process.env.PORT || 3001;
  server.listen(PORT, () => {
    console.log(`> Ready on http://localhost:${PORT}`);
  });
});
