const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/build')));

// Store active rooms and their code
const rooms = new Map();

// Room structure: { id, code, language, users: Set, chat: [] }
function createRoom(roomId) {
  if (!rooms.has(roomId)) {
    rooms.set(roomId, {
      id: roomId,
      code: '// Welcome to CodeSync!\n// Start coding together...\n\nconsole.log("Hello, World!");',
      language: 'javascript',
      users: new Set(),
      chat: []
    });
  }
  return rooms.get(roomId);
}

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Join room
  socket.on('join-room', (roomId, username) => {
    const room = createRoom(roomId);
    socket.join(roomId);
    room.users.add({ id: socket.id, name: username || 'Anonymous' });
    
    // Send current state to new user
    socket.emit('room-state', {
      code: room.code,
      language: room.language,
      chat: room.chat,
      users: Array.from(room.users)
    });

    // Notify others
    socket.to(roomId).emit('user-joined', {
      id: socket.id,
      name: username || 'Anonymous'
    });

    console.log(`${username} joined room ${roomId}`);
  });

  // Code changes
  socket.on('code-change', (roomId, newCode) => {
    const room = rooms.get(roomId);
    if (room) {
      room.code = newCode;
      socket.to(roomId).emit('code-update', newCode);
    }
  });

  // Language change
  socket.on('language-change', (roomId, language) => {
    const room = rooms.get(roomId);
    if (room) {
      room.language = language;
      socket.to(roomId).emit('language-update', language);
    }
  });

  // Execute code
  socket.on('execute-code', (roomId, code, language) => {
    console.log(`Executing ${language} code in room ${roomId}`);
    
    const tempDir = `/tmp/codesync-${uuidv4()}`;
    fs.mkdirSync(tempDir, { recursive: true });
    
    let filename, command;
    
    switch(language) {
      case 'javascript':
        filename = 'code.js';
        command = `node ${path.join(tempDir, filename)}`;
        break;
      case 'python':
        filename = 'code.py';
        command = `python3 ${path.join(tempDir, filename)}`;
        break;
      case 'java':
        filename = 'Main.java';
        const javaCode = code.includes('class Main') ? code : `public class Main {\n  public static void main(String[] args) {\n${code}\n  }\n}`;
        code = javaCode;
        command = `cd ${tempDir} && javac Main.java && java Main`;
        break;
      case 'cpp':
        filename = 'code.cpp';
        command = `g++ ${path.join(tempDir, filename)} -o ${path.join(tempDir, 'code')} && ${path.join(tempDir, 'code')}`;
        break;
      default:
        socket.emit('execution-result', { error: 'Unsupported language' });
        return;
    }
    
    fs.writeFileSync(path.join(tempDir, filename), code);
    
    exec(command, { timeout: 5000, maxBuffer: 1024 * 1024 }, (error, stdout, stderr) => {
      // Cleanup
      fs.rmSync(tempDir, { recursive: true, force: true });
      
      if (error) {
        socket.emit('execution-result', {
          output: stderr || error.message,
          error: true
        });
      } else {
        socket.emit('execution-result', {
          output: stdout || 'Execution completed (no output)',
          error: false
        });
      }
    });
  });

  // Chat message
  socket.on('chat-message', (roomId, message, username) => {
    const room = rooms.get(roomId);
    if (room) {
      const chatMessage = {
        id: uuidv4(),
        user: username || 'Anonymous',
        text: message,
        timestamp: Date.now()
      };
      room.chat.push(chatMessage);
      io.to(roomId).emit('new-message', chatMessage);
    }
  });

  // Disconnect
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    
    // Remove from all rooms
    rooms.forEach((room, roomId) => {
      const user = Array.from(room.users).find(u => u.id === socket.id);
      if (user) {
        room.users.delete(user);
        io.to(roomId).emit('user-left', socket.id);
      }
    });
  });
});

// API endpoint to create/check room
app.get('/api/room/:roomId', (req, res) => {
  const room = createRoom(req.params.roomId);
  res.json({ exists: true, roomId: room.id });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 CodeSync server running on port ${PORT}`);
});
