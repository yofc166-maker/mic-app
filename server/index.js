const http = require('http');
const WebSocket = require('ws');

const server = http.createServer((_, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true, service: 'mic-karaoke-signaling' }));
});

const wss = new WebSocket.Server({ server });

wss.on('connection', (socket) => {
  socket.send(JSON.stringify({ type: 'welcome', message: 'connected to signaling server' }));

  socket.on('message', (message) => {
    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN && client !== socket) {
        client.send(message.toString());
      }
    }
  });
});

const port = process.env.PORT || 8080;
server.listen(port, () => {
  console.log(`signaling server listening on :${port}`);
});
