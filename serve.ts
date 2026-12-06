// Serves game/ at http://localhost:8080 for local play-testing.
// Usage: node serve.ts  (then open http://localhost:8080 in desktop Chrome)

import { createReadStream } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stat } from 'node:fs/promises';

const here = fileURLToPath(new URL('.', import.meta.url));
const root = join(here, 'game');
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

const server = createServer(async (req, res) => {
  const rawPath = decodeURIComponent(req.url.split('?')[0]);
  const path = rawPath === '/' ? '/index.html' : rawPath;
  const file = join(root, path);
  if (!file.startsWith(root)) {
    res.writeHead(403);
    res.end();
    return;
  }
  try {
    const info = await stat(file);
    if (!info.isFile()) {
      res.writeHead(404);
      res.end('not found');
      return;
    }
  } catch {
    res.writeHead(404);
    res.end('not found');
    return;
  }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).on('error', () => res.destroy()).pipe(res);
});

server.listen(8080, () => console.log('Serving game/ at http://localhost:8080'));
