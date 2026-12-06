import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const port = Number(process.env.PORT || 8787);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.json': 'application/json; charset=utf-8',
};

const server = http.createServer((req, res) => {
  const host = req.headers.host || '';
  const url = new URL(req.url || '/', `http://${host}`);
  let site = 'ai1';
  const hm = host.match(/^ai(\d+)(\.|$)/i);
  if (hm) site = `ai${hm[1]}`;
  else if (url.searchParams.get('site')) site = url.searchParams.get('site');
  let reqPath = decodeURIComponent(url.pathname);
  if (reqPath === '/') reqPath = '/index.html';

  const filePath = reqPath.startsWith('/images/')
    ? path.join(dist, reqPath)
    : path.join(dist, site, reqPath);

  const allowedRoot = reqPath.startsWith('/images/') ? path.join(dist, 'images') : path.join(dist, site);
  if (!filePath.startsWith(allowedRoot) && !filePath.startsWith(path.join(dist, 'images'))) {
    res.writeHead(403); res.end('forbidden'); return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(`Not found: ${reqPath}`);
      return;
    }
    res.writeHead(200, { 'content-type': mime[path.extname(filePath)] || 'application/octet-stream' });
    res.end(data);
  });
});
server.listen(port, () => console.log(`preview http://127.0.0.1:${port}/?site=ai1`));
