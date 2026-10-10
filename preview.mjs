import { createServer } from 'node:http';
import { readFile, realpath, lstat } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Development server, bound to loopback. Never serves the repository itself.
const root = await realpath(join(dirname(fileURLToPath(import.meta.url)), '.preview', 'site'));
const port = Number(process.argv[2] || 8088);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Invalid local port');
const allowed = new Set(['index.html', 'styles.css', 'script.js', 'site.config.js', 'impressum.html', 'datenschutz.html', '404.html', 'assets/favicon.svg', 'assets/inter-latin.woff2', 'assets/jan-fonseka.webp', 'assets/cisco-netzwerkplan.png', 'assets/lebenslauf-jan-fonseka.pdf']);
const types = {html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',svg:'image/svg+xml',woff2:'font/woff2',webp:'image/webp',png:'image/png',pdf:'application/pdf'};
const serverConfig = await readFile(join(root, '.htaccess'), 'utf8');
const parseHeaders = source => Object.fromEntries([...source.matchAll(/^\s*Header always set ([\w-]+) "([^"]*)"/gm)].map((match) => [match[1], match[2]]));
const headers = parseHeaders(serverConfig.split(/\r?\n<Files /)[0]);
const pdfHeaders = parseHeaders(serverConfig.match(/<Files "lebenslauf-jan-fonseka\.pdf">([\s\S]*?)<\/Files>/)?.[1] || '');
if (!headers['Content-Security-Policy']) throw new Error('Missing local CSP test policy');
async function verifyPublicFile(target) {
  const stats = await lstat(target);
  if (!target.startsWith(root + sep) || !stats.isFile() || stats.isSymbolicLink() || await realpath(target) !== target) {
    throw new Error('Not a regular public file');
  }
}

createServer(async (request, response) => {
  const responseHeaders = { ...headers, 'Cache-Control': 'no-store' };
  try {
    const url = new URL(request.url, 'http://localhost');
    // Local-only no-script test. Does not modify the production policy.
    if (url.searchParams.get('nojs') === '1') responseHeaders['Content-Security-Policy'] = responseHeaders['Content-Security-Policy'].replace(/script-src[^;]+/, "script-src 'none'");
    if (!['GET','HEAD'].includes(request.method)) {
      response.writeHead(405, {...responseHeaders, Allow:'GET, HEAD'}); response.end(); return;
    }
    const file = decodeURIComponent(url.pathname).replace(/^\//, '') || 'index.html';
    let status = allowed.has(file) ? 200 : 404;
    let target = resolve(root, status === 200 ? file : '404.html');
    if (!target.startsWith(root + sep)) throw new Error('Path outside public directory');
    try {
      await verifyPublicFile(target);
    } catch { status = 404; target = join(root, '404.html'); await verifyPublicFile(target); }
    const body = await readFile(target);
    if (status === 200 && file === 'assets/lebenslauf-jan-fonseka.pdf') Object.assign(responseHeaders, pdfHeaders);
    response.writeHead(status, {...responseHeaders,'Content-Type':types[target.split('.').pop()] || 'application/octet-stream'});
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response.writeHead(400, {...responseHeaders,'Content-Type':'text/plain; charset=utf-8'});
    response.end('Ungültige Anfrage.');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Local preview: http://127.0.0.1:${port}/index.html`);
  console.log('Header behavior mirrored for browser testing; this does not validate STRATO Apache support.');
});
