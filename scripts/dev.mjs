import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root,'dist');
function build() {
  const result = spawnSync(process.execPath,['scripts/build.mjs'],{cwd:root,stdio:'inherit'});
  return result.status === 0;
}
if (!build()) process.exit(1);
let timer;
const rebuild = () => { clearTimeout(timer); timer=setTimeout(build,200); };
fs.watch(path.join(root,'content'),{recursive:true},rebuild);
fs.watch(path.join(root,'assets'),{recursive:true},rebuild);
for (const name of ['scripts','style.css','projects.css','writing.css','typography.css','content.css','script.js','projects.js','writing.js']) fs.watch(path.join(root,name),{recursive:name==='scripts'},rebuild);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.pdf':'application/pdf'};
const server=http.createServer((req,res)=>{
  let url;
  try {url=decodeURIComponent(new URL(req.url,'http://localhost').pathname);} catch {res.writeHead(400).end();return;}
  const file=path.resolve(out,'.'+(url==='/'?'/index.html':url));
  if (!file.startsWith(out+path.sep)){res.writeHead(403).end();return;}
  fs.readFile(file,(error,data)=>{
    if(error){res.writeHead(404).end('Page not found');return;}
    res.writeHead(200,{'Content-Type':mime[path.extname(file)] || 'application/octet-stream','Cache-Control':'no-store'});res.end(data);
  });
});
server.listen(Number(process.env.PORT || 3000),'127.0.0.1',()=>console.log(`Local preview: http://localhost:${server.address().port}. Content edits rebuild automatically; refresh your browser.`));
