import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist',import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8'};

const contentType = file => file.endsWith(sep + 'feed.xml') ? 'application/rss+xml; charset=utf-8'
  : file.endsWith(sep + 'feed.json') ? 'application/feed+json; charset=utf-8'
    : types[extname(file)] || 'application/octet-stream';
const port = Number(process.env.PORT || '4179');

createServer(async (req,res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405,{Allow:'GET, HEAD'}).end();
    return;
  }
  let path;
  try { path = decodeURIComponent(new URL(req.url,'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  let file = resolve(root,'.' + path);
  if (file !== root && !file.startsWith(root + sep)) {
    res.writeHead(404).end();
    return;
  }
  let status = 200;
  try {
    const entry = await stat(file);
    if (entry.isDirectory()) {
      if (!path.endsWith('/')) {
        const search = new URL(req.url,'http://localhost').search;
        res.writeHead(308,{Location:encodeURI(path) + '/' + search}).end();
        return;
      }
      file = resolve(file,'index.html');
      await stat(file);
    }
  } catch {
    status = 404;
    file = resolve(root,path.startsWith('/zh/') ? 'zh/404.html' : '404.html');
  }
  res.writeHead(status,{'Content-Type':contentType(file),'X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store'});
  if (req.method === 'HEAD') res.end();
  else createReadStream(file).on('error',()=>res.end()).pipe(res);
}).listen(port,'127.0.0.1',()=>process.stdout.write('http://127.0.0.1:' + port + '/\n'));

