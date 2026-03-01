# 🚀 CodeSync - Real-time Collaborative Code Editor

A powerful, real-time collaborative coding platform that allows multiple developers to code together in the same room, with live code execution and built-in chat.

![CodeSync](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?logo=node.js)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Socket.io](https://img.shields.io/badge/Socket.io-Real--time-010101?logo=socket.io)

## ✨ Features

- 🔄 **Real-time Collaboration** - Multiple users can edit code simultaneously
- ▶️ **Live Code Execution** - Run JavaScript, Python, Java, and C++ directly in the browser
- 💬 **Integrated Chat** - Communicate with your team while coding
- 🎨 **Monaco Editor** - VSCode-like editing experience
- 🌐 **Room-based** - Create or join rooms with unique IDs
- 👥 **User Presence** - See who's currently in your coding session
- 🎯 **Multi-language Support** - JavaScript, Python, Java, C++

## 📸 Screenshots

### Join Screen
Beautiful gradient login screen with room ID and username input.

### Editor Interface
- Left: Monaco code editor with syntax highlighting
- Right: Live chat panel
- Bottom: Code execution output
- Top: Language selector and run button

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **Monaco Editor** - Code editor (powers VSCode)
- **Socket.io Client** - Real-time communication
- **CSS3** - Custom styling with glassmorphism effects

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Socket.io** - WebSocket server
- **Child Process** - Code execution engine

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Python 3 (for Python code execution)
- Java JDK (for Java code execution)
- g++ compiler (for C++ code execution)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/kelbkol18-maker/codesync.git
cd codesync
```

2. **Install dependencies**
```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

3. **Start the application**

**Option A: Development Mode (separate terminals)**
```bash
# Terminal 1 - Start server
npm run server

# Terminal 2 - Start client
npm run client
```

**Option B: Concurrent Mode (single terminal)**
```bash
npm run dev
```

4. **Open your browser**
- Navigate to `http://localhost:3000`
- Enter a room ID (e.g., "my-coding-room")
- Choose a username
- Start coding!

## 📦 Production Deployment

### Build for Production
```bash
# Build the React app
cd client
npm run build
cd ..

# Start the production server
NODE_ENV=production node server/index.js
```

The server will serve the built React app and handle WebSocket connections on port 5000.

### Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000
NODE_ENV=production
```

### Deploy to Cloud Platforms

#### Heroku
```bash
heroku create codesync-app
git push heroku main
```

#### Vercel (Frontend) + Railway (Backend)
- Deploy client to Vercel
- Deploy server to Railway
- Set `REACT_APP_SOCKET_URL` in Vercel to your Railway backend URL

#### Docker
```bash
docker build -t codesync .
docker run -p 5000:5000 codesync
```

## 🎮 How to Use

1. **Create a Room**
   - Enter any room ID (e.g., "project-alpha")
   - Share this ID with your team

2. **Write Code**
   - Choose your language from the dropdown
   - Start coding in the Monaco editor
   - Changes sync automatically to all users

3. **Execute Code**
   - Click the "▶️ Run" button
   - View output in the bottom panel
   - Errors are displayed with line numbers

4. **Collaborate**
   - Use the chat to discuss
   - See who's online in the top-right corner
   - All actions are real-time

## 🔧 Configuration

### Supported Languages
| Language   | Extension | Compiler/Interpreter |
|------------|-----------|---------------------|
| JavaScript | .js       | Node.js             |
| Python     | .py       | python3             |
| Java       | .java     | javac + java        |
| C++        | .cpp      | g++                 |

### Security Features
- Code execution timeout (5 seconds)
- Memory limits on child processes
- Isolated temporary directories for each execution
- Automatic cleanup after execution

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Project Structure

```
codesync/
├── server/
│   └── index.js          # Express + Socket.io server
├── client/
│   ├── public/
│   │   └── index.html    # HTML template
│   └── src/
│       ├── App.js        # Main React component
│       ├── App.css       # Styles
│       └── index.js      # React entry point
├── package.json          # Server dependencies
└── README.md             # This file
```

## 🐛 Known Issues & Roadmap

### Current Limitations
- No code persistence (rooms reset when empty)
- No user authentication
- Limited to 5-second execution timeout

### Future Enhancements
- [ ] Code persistence with database
- [ ] User authentication & authorization
- [ ] File upload/download support
- [ ] Terminal access
- [ ] Video/audio calls
- [ ] Code version history
- [ ] Syntax error highlighting
- [ ] Autocomplete suggestions
- [ ] More language support (Go, Rust, PHP, etc.)
- [ ] Private rooms with passwords
- [ ] Screen sharing

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**kelbkol18-maker**
- GitHub: [@kelbkol18-maker](https://github.com/kelbkol18-maker)

## 🙏 Acknowledgments

- Monaco Editor by Microsoft
- Socket.io for real-time magic
- React team for the awesome framework
- All open-source contributors

## 📞 Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/kelbkol18-maker/codesync/issues) page
2. Create a new issue with details
3. Star ⭐ the repo if you find it useful!

---

**Built with ❤️ by developers, for developers**

*Happy Collaborative Coding! 🚀*
