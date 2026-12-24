const $=s=>document.querySelector(s);
function db(){return new Promise((res,rej)=>{const r=indexedDB.open('vaultplay',1);r.onupgradeneeded=()=>r.result.createObjectStore('videos',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function tx(mode,fn){const d=await db();return new Promise((res,rej)=>{const t=d.transaction('videos',mode);const q=fn(t.objectStore('videos'));q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
const Vault={add:v=>tx('readwrite',s=>s.put(v)),all:()=>tx('readonly',s=>s.getAll()),get:id=>tx('readonly',s=>s.get(id)),del:id=>tx('readwrite',s=>s.delete(id))};
function esc(s){return String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
async function api(path,opts){const r=await fetch(path,opts);if(!r.ok)throw new Error(await r.text());return r.json()}