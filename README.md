# Web Terminal

A lightweight web-based terminal emulator powered by Node.js, Express, WebSockets, and node-pty.  
The frontend uses [xterm.js](https://xtermjs.org/) to provide a fully interactive shell experience in the browser.

## 🚀 Features
- Interactive terminal accessible via web browser
- Real-time communication using WebSockets
- Backend shell spawned with `node-pty`
- Dockerized for easy deployment
- Minimal setup with Alpine Linux base image

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/qaderizadeh/web-terminal.git
cd web-terminal
```

Build and run with Docker:

```bash
docker build -t web-terminal .
docker run -p 3000:3000 web-terminal
```

Open your browser at [http://localhost:3000](http://localhost:3000).

## 🛠️ Tech Stack
- **Node.js** (Express server)
- **WebSockets** (`ws`)
- **node-pty** (pseudo-terminal backend)
- **xterm.js** (frontend terminal emulator)
- **Docker** (containerization)

## 📂 Project Structure
```
.
├── Dockerfile
├── index.html
├── index.js
```

- `Dockerfile` → Defines container environment  
- `index.html` → Frontend terminal UI using xterm.js  
- `index.js` → Backend server with Express, WebSocket, and PTY integration  

## ⚡ Usage
Once running, the app spawns a shell (`/bin/sh`) inside the container.  
You can interact with it directly from your browser terminal window.

## 🧑‍💻 Development
Install dependencies locally:

```bash
npm install
node index.js
```

Then open [http://localhost:3000](http://localhost:3000).

## 📜 License
MIT License
