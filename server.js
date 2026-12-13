const http=require('http');const fs=require('fs');const path=require('path');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.css':'text/css'};
const server=http.createServer((req,res)=>{
  let urlPath=decodeURIComponent(req.url.split('?')[0]);
  if(urlPath==='/') urlPath='/index.html';
  let file=path.join(__dirname, urlPath);
  if(!file.startsWith(__dirname)) {res.writeHead(403);res.end();return;}
  fs.readFile(file,(e,data)=>{
    if(e){res.writeHead(404,{'Content-Type':'text/html'});res.end('<h1>404 - Arquivo nao encontrado</h1>');return;}
    let ext=path.extname(file);
    res.writeHead(200,{'Content-Type':types[ext]||'application/octet-stream','Cache-Control':'no-cache'});
    res.end(data);
  });
});
const PORT=process.env.PORT||3000;
server.listen(PORT,()=>console.log('Top Sorvetes rodando na porta '+PORT));
