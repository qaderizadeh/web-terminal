const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const pty = require('node-pty');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

wss.on('connection', (ws) => {
  // Spawn a shell with PTY
  const shell = pty.spawn('/bin/sh', [], {
    name: 'xterm-color',
    cols: 80,
    rows: 30,
    cwd: process.env.HOME,
    env: process.env
  });

  shell.on('data', (data) => ws.send(data));

  ws.on('message', (msg) => shell.write(msg));
  ws.on('close', () => shell.kill());
});

server.listen(3000, () => console.log('Listening on http://localhost:3000'));