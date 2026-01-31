const Gun = require('gun');
const http = require('http');

const server = http.createServer();
const port = process.env.PORT || 8765;

Gun({ web: server, peers: [] });

server.listen(port, () => {
  console.log(`GunDB relay running on port ${port}`);
});
