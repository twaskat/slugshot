const http = require('node:http');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const game = readFileSync(join(__dirname, 'dist', 'index.html'));
const port = Number(process.env.PORT || 3000);

http.createServer((req, res) => {
  const path = req.url.split('?')[0];
  if (path !== '/' && path !== '/index.html') {
    res.writeHead(404).end();
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': game.length,
    'Cache-Control': 'no-cache'
  });
  res.end(req.method === 'HEAD' ? undefined : game);
}).listen(port, '0.0.0.0', () => console.log('Slugshot listening on port', port));
