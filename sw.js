/* Offline support: the page, images and the last chart data are kept on the visitor's device. */
const V='v2',SHELL='shell-'+V,RT='rt-'+V;
const PRE=['/','/assets/avatar.webp','/assets/signature.webp','/assets/projects.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==RT).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(name,req,res)=>{if(res&&(res.ok||res.type==='opaque'))caches.open(name).then(c=>c.put(req,res.clone()));return res};
async function marked(res){const h=new Headers(res.headers);h.set('x-sw-cache','1');return new Response(await res.blob(),{status:res.status,headers:h})}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    if(r.mode==='navigate'){
      const key=u.pathname==='/'||u.pathname==='/index.html'?'/':r;
      e.respondWith(fetch(r).then(res=>{if(res.ok)caches.open(SHELL).then(c=>c.put(key,res.clone()));return res}).catch(async()=>(await caches.match(key))||(await caches.match('/'))||Response.error()));return}
    if(u.pathname.startsWith('/api/')){
      e.respondWith(fetch(r).then(res=>put(RT,r,res)).catch(async()=>{const c=await caches.match(r,{ignoreSearch:true});return c?marked(c):Response.error()}));return}
    if(u.pathname.startsWith('/assets/')){
      e.respondWith(caches.match(r).then(c=>{const n=fetch(r).then(res=>put(SHELL,r,res)).catch(()=>c);return c||n}));return}
    return
  }
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.match(r).then(c=>{const n=fetch(r).then(res=>put(RT,r,res)).catch(()=>c);return c||n}))}
});
