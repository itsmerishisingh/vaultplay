// Server-only Supabase access. Service-role key comes from backend env only,
// never shipped to the frontend. Returns null when not configured (demo mode).
function client(){
  const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!key) return null;
  return {url:url.replace(/\/$/,''),key};
}
async function rest(path,opts={}){
  const c=client(); if(!c) return null;
  const r=await fetch(c.url+'/rest/v1/'+path,{...opts,headers:{apikey:c.key,Authorization:'Bearer '+c.key,'Content-Type':'application/json',...(opts.headers||{})}});
  if(!r.ok) throw new Error('Supabase '+r.status);
  return r.status===204?null:r.json();
}
module.exports={client,rest,configured:()=>!!client()};
