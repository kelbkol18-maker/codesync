import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import Editor from '@monaco-editor/react';
import './App.css';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

function App() {
  const [socket, setSocket] = useState(null);
  const [roomId, setRoomId] = useState('');
  const [username, setUsername] = useState('');
  const [joined, setJoined] = useState(false);
  const [code, setCode] = useState('// Welcome to CodeSync!\n');
  const [language, setLanguage] = useState('javascript');
  const [output, setOutput] = useState('');
  const [chat, setChat] = useState([]);
  const [message, setMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('room-state', (state) => {
      setCode(state.code);
      setLanguage(state.language);
      setChat(state.chat);
      setUsers(state.users);
    });

    socket.on('code-update', (newCode) => {
      setCode(newCode);
    });

    socket.on('language-update', (newLang) => {
      setLanguage(newLang);
    });

    socket.on('user-joined', (user) => {
      setUsers(prev => [...prev, user]);
      setChat(prev => [...prev, {
        id: Date.now(),
        user: 'System',
        text: `${user.name} joined the room`,
        timestamp: Date.now(),
        system: true
      }]);
    });

    socket.on('user-left', (userId) => {
      setUsers(prev => prev.filter(u => u.id !== userId));
    });

    socket.on('new-message', (msg) => {
      setChat(prev => [...prev, msg]);
    });

    socket.on('execution-result', (result) => {
      setIsExecuting(false);
      if (result.error) {
        setOutput(`❌ Error:\n${result.output}`);
      } else {
        setOutput(`✅ Output:\n${result.output}`);
      }
    });

    return () => {
      socket.off('room-state');
      socket.off('code-update');
      socket.off('language-update');
      socket.off('user-joined');
      socket.off('user-left');
      socket.off('new-message');
      socket.off('execution-result');
    };
  }, [socket]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat]);

  const joinRoom = () => {
    if (!roomId.trim() || !username.trim()) {
      alert('Please enter both room ID and username');
      return;
    }
    socket.emit('join-room', roomId, username);
    setJoined(true);
  };

  const handleCodeChange = (newCode) => {
    setCode(newCode);
    socket.emit('code-change', roomId, newCode);
  };

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    socket.emit('language-change', roomId, newLang);
  };

  const executeCode = () => {
    setIsExecuting(true);
    setOutput('⏳ Executing...');
    socket.emit('execute-code', roomId, code, language);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    socket.emit('chat-message', roomId, message, username);
    setMessage('');
  };

  if (!joined) {
    return (
      <div className="join-screen">
        <div className="join-box">
          <h1>🚀 CodeSync</h1>
          <p>Real-time collaborative coding</p>
          <input
            type="text"
            placeholder="Enter Room ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && joinRoom()}
          />
          <input
            type="text"
            placeholder="Your Name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && joinRoom()}
          />
          <button onClick={joinRoom}>Join Room</button>
          <div className="tip">
            💡 Tip: Share the same Room ID with your team to collaborate
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <h1>🚀 CodeSync</h1>
          <span className="room-id">Room: {roomId}</span>
        </div>
        <div className="header-center">
          <select value={language} onChange={handleLanguageChange}>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
          </select>
          <button 
            onClick={executeCode} 
            disabled={isExecuting}
            className="run-btn"
          >
            ▶️ Run
          </button>
        </div>
        <div className="users">
          👥 {users.length} user{users.length !== 1 ? 's' : ''}
        </div>
      </header>

      <div className="main-content">
        <div className="editor-section">
          <Editor
            height="60vh"
            language={language}
            value={code}
            onChange={handleCodeChange}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
          <div className="output-section">
            <div className="output-header">📤 Output</div>
            <pre className="output">{output || 'Run your code to see output...'}</pre>
          </div>
        </div>

        <div className="chat-section">
          <div className="chat-header">💬 Chat</div>
          <div className="chat-messages">
            {chat.map((msg) => (
              <div 
                key={msg.id} 
                className={`chat-message ${msg.system ? 'system-message' : ''}`}
              >
                <strong>{msg.user}:</strong> {msg.text}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <form onSubmit={sendMessage} className="chat-input-form">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="chat-input"
            />
            <button type="submit" className="chat-send">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
