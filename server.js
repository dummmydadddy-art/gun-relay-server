const http = require('http');
const Gun = require('gun');

const PORT = process.env.PORT || 8765;

// ── HTTP server with CORS + health check ──
const server = http.createServer((req, res) => {
  // CORS – allow any origin so the dApp can connect from anywhere
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Health-check endpoint (Railway uses this to verify the service is alive)
  if (req.url === '/' || req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      gun: true,
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    }));
    return;
  }
});

// ── Attach GunDB to the HTTP server ──
// `file` persists data to disk so it survives restarts (Railway volumes keep it)
const gun = Gun({
  web: server,
  file: 'radata',   // on-disk storage directory
  radisk: true,      // enable radix-based disk storage
  multicast: false   // not useful inside a container
});

// ── Start listening ──
server.listen(PORT, '0.0.0.0', () => {
  console.log(`[GunDB Relay] Listening on 0.0.0.0:${PORT}`);
  console.log(`[GunDB Relay] WebSocket path: /gun`);
  console.log(`[GunDB Relay] Health check:   /health`);
});

// ── Graceful shutdown ──
process.on('SIGTERM', () => {
  console.log('[GunDB Relay] SIGTERM received – shutting down');
  server.close(() => process.exit(0));
});
process.on('SIGINT', () => {
  console.log('[GunDB Relay] SIGINT received – shutting down');
  server.close(() => process.exit(0));
});
