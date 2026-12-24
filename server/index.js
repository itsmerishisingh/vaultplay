// Local backend (no dependencies): serves public/ + /api/*
const http=require('http'),fs=require('fs'),path=require('path'),s=require('../lib/store');
const pub=path.join(__dirname,'..','public');
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png'};
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://x');const send=(c,o)=>{res.writeHead(c,{'Content-Type':'application/json'});res.end(JSON.stringify(o))};
 if(u.pathname.startsWith('/api/')){
  let body='';req.on('data',d=>body+=d);req.on('end',()=>{try{const b=body?JSON.parse(body):{};
   if(u.pathname==='/api/health')return send(200,s.health());
   if(u.pathname==='/api/videos'&&req.method==='GET')return send(200,{videos:s.listVideos()});
   if(u.pathname==='/api/videos'&&req.method==='POST')return send(201,{video:s.addVideo(b)});
   if(u.pathname==='/api/videos'&&req.method==='DELETE')return send(200,{deleted:s.deleteVideo(u.searchParams.get('id'))});
   if(u.pathname==='/api/playlists'&&req.method==='GET')return send(200,{playlists:s.listPlaylists()});
   if(u.pathname==='/api/playlists'&&req.method==='POST')return send(201,{playlist:s.addPlaylist(b.name)});
   send(404,{error:'not found'})}catch(e){send(400,{error:e.message})}});return}
 let f=path.join(pub,u.pathname==='/'?'index.html':u.pathname);
 if(!f.startsWith(pub)||!fs.existsSync(f)){res.writeHead(404);return res.end('Not found')}
 res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)});
if(require.main===module)server.listen(process.env.PORT||3000,()=>console.log('VaultPlay on http://localhost:'+(process.env.PORT||3000)));
module.exports=server;