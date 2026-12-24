// 100 concurrent users simulation against local server
const server=require('../server/index');
server.listen(0,async()=>{const port=server.address().port;const N=100;const t0=Date.now();let ok=0,fail=0;
 await Promise.all(Array.from({length:N},async(_,i)=>{try{
  const r1=await fetch(`http://127.0.0.1:${port}/api/health`);if(r1.ok)ok++;else fail++;
  const r2=await fetch(`http://127.0.0.1:${port}/api/videos`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:'Load '+i})});if(r2.ok)ok++;else fail++;
  const r3=await fetch(`http://127.0.0.1:${port}/index.html`);if(r3.ok)ok++;else fail++;
 }catch(e){fail+=3}}));
 console.log(JSON.stringify({users:N,requests:ok+fail,ok,fail,ms:Date.now()-t0}));
 server.close();process.exit(fail?1:0)});