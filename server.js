const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 2027;
const INDEX_PATH = path.join(__dirname, 'index.html');
const CONFIG_PATH = path.join(__dirname, 'config.json');
const DEFAULT_NAMES = ['Priya', 'Anshu', 'Baju', 'Vara'];

function loadConfig() {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
      if (Array.isArray(parsed.names) && parsed.names.length > 0) {
        return { names: parsed.names.map((n) => String(n).trim()).filter(Boolean) };
      }
    }
  } catch (_) {}
  return { names: DEFAULT_NAMES.slice() };
}

function saveConfig(names) {
  const clean = names.map((n) => String(n).trim()).filter(Boolean);
  const cfg = { names: clean.length > 0 ? clean : DEFAULT_NAMES.slice() };
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2), 'utf8');
  return cfg;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';

  if (pathname === '/api/time') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(JSON.stringify({ now: Date.now() }));
    return;
  }

  if (pathname === '/api/config' && req.method === 'GET') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(JSON.stringify(loadConfig()));
    return;
  }

  if (pathname === '/api/config' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 16384) req.destroy();
    });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const names = Array.isArray(parsed.names) ? parsed.names : DEFAULT_NAMES;
        const saved = saveConfig(names);
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store'
        });
        res.end(JSON.stringify({ ok: true, ...saved }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'Invalid JSON' }));
      }
    });
    return;
  }

  if (pathname === '/' || pathname === '/test' || pathname === '/config') {
    fs.readFile(INDEX_PATH, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Error loading index.html');
        return;
      }
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache'
      });
      res.end(data);
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found. Visit /, /test, or /config');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`New Year Counter running:`);
  console.log(`  Live EST:  http://localhost:${PORT}/`);
  console.log(`  30s Test:  http://localhost:${PORT}/test`);
  console.log(`  Config:    http://localhost:${PORT}/config`);
});
