// Radar concurrents Taloche : petit serveur Node sans dépendance, protégé par identifiant / mot de passe.
// Identifiants lus dans les variables d'environnement AUTH_USER et AUTH_PASS (à renseigner sur Render).
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const USER = process.env.AUTH_USER || '';
const PASS = process.env.AUTH_PASS || '';
const FILES = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/robots.txt': ['robots.txt', 'text/plain; charset=utf-8'],
};

function same(a, b) {
  const x = crypto.createHash('sha256').update(a).digest();
  const y = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(x, y);
}

function authorized(req) {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Basic ')) return false;
  const [u, ...rest] = Buffer.from(h.slice(6), 'base64').toString('utf8').split(':');
  const p = rest.join(':');
  return same(u, USER) && same(p, PASS);
}

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  if (url === '/healthz') { res.writeHead(200); return res.end('ok'); }
  if (!USER || !PASS) { res.writeHead(500); return res.end('AUTH_USER et AUTH_PASS ne sont pas configurés.'); }
  if (!authorized(req)) {
    res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Radar Taloche", charset="UTF-8"', 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Accès réservé aux équipes Taloche.');
  }
  const f = FILES[url];
  if (!f) { res.writeHead(404); return res.end('Introuvable'); }
  fs.readFile(path.join(__dirname, f[0]), (err, data) => {
    if (err) { res.writeHead(500); return res.end('Erreur'); }
    res.writeHead(200, { 'Content-Type': f[1], 'Cache-Control': 'no-store' });
    res.end(data);
  });
}).listen(PORT, () => console.log('Radar Taloche sur le port ' + PORT));
