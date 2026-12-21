const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const zlib=require('node:zlib');
const root=__dirname;
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8'};
const cache=new Map();
http.createServer((req,res)=>{
  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{'Allow':'GET, HEAD'}).end();return}
  let name;
  try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400).end();return}
  if(name==='/')name='/index.html';
  const file=path.resolve(root,'.'+name);
  if(!file.startsWith(root+path.sep)||!types[path.extname(file)]){res.writeHead(404).end();return}
  fs.stat(file,(err,stat)=>{
    if(err||!stat.isFile()){res.writeHead(404).end('Страница не найдена');return}
    const etag='"'+stat.size+'-'+stat.mtimeMs+'"';
    const headers={'Content-Type':types[path.extname(file)],'ETag':etag,'Vary':'Accept-Encoding','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'};
    if(req.headers['if-none-match']===etag){res.writeHead(304,headers).end();return}
    function send(entry){
      const encodings=(req.headers['accept-encoding']||'').split(',').map(value=>value.trim().toLowerCase());
      const compressed=encodings.some(value=>/^gzip(?:\s*;|$)/.test(value)&&!/^gzip\s*;\s*q=0(?:\.0*)?(?:\s*;|$)/.test(value));
      const data=compressed?entry.gzip:entry.data;
      if(compressed)headers['Content-Encoding']='gzip';
      headers['Content-Length']=data.length;
      res.writeHead(200,headers);res.end(req.method==='HEAD'?undefined:data);
    }
    const entry=cache.get(file);
    if(entry?.etag===etag){send(entry);return}
    fs.readFile(file,(readError,data)=>{
      if(readError){res.writeHead(500).end('Ошибка чтения файла');return}
      const fresh={etag,data,gzip:zlib.gzipSync(data)};
      cache.set(file,fresh);send(fresh);
    });
  });
}).listen(Number(process.env.PORT??8080),process.env.HOST??'127.0.0.1',function(){
  const host=process.env.HOST??'127.0.0.1';
  console.log('http://'+host+':'+this.address().port);
  if(host==='0.0.0.0')console.log('Для другого устройства используйте IPv4 этого компьютера из ipconfig.');
});
