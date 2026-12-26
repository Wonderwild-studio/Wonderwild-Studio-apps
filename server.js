const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, 'public');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/api/positions' && req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (!process.env.DATABASE_URL) return res.end(JSON.stringify({ mode: 'preview' }));
    const { listPositions } = require('./backend/recruitment');
    return listPositions().then(positions => {
      const publicPositions = positions.map(({ slug, name, department, kind, description, responsibilities, questions, availability }) => ({
        slug, name, department, kind, description, responsibilities, questions, availability
      }));
      res.end(JSON.stringify({ mode: 'database', positions: publicPositions }));
    }).catch(() => {
      res.writeHead(503);
      res.end(JSON.stringify({ error: 'Recruitment information is temporarily unavailable' }));
    });
  }
  const file = path.join(root, pathname === '/' ? 'index.html' : pathname);
  const target = path.resolve(file);
  if (!target.startsWith(root + path.sep)) { res.writeHead(404); return res.end(); }
  const servedFile = path.extname(pathname) ? target : path.join(root, 'index.html');
  fs.readFile(servedFile, (error, data) => {
    if (error) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(servedFile)] || 'application/octet-stream' });
    res.end(data);
  });
});
server.listen(process.env.PORT || 3000, () => console.log('Wonderwild Studio is running on http://localhost:' + (process.env.PORT || 3000)));
