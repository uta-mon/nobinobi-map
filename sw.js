// A staged, uncommitted set is never consulted by fetch.
const version='4ccfa008cd557ca4',scope=self.registration.scope;
const absolute=s=>new URL(s,scope).href,root='teyvat-packs-'+version+'-',marker=absolute('offline-t1.ok');
let active;
async function saved(){
 if(active!==undefined)return active;
 for(const key of (await caches.keys()).reverse())if(key.startsWith(root)&&await caches.match(marker,{cacheName:key}))return active=key;
 return active=null
}
async function commit(){
 const res=await fetch(absolute('assets-'+version+'.json'),{integrity:'sha384-Y3uwbwMa6jg8fY+RjbZg3inL7YodCcJYMMYePN0vs+L29l5pUjno6AICFAYF7Jtb',cache:'no-store'});
 if(!res.ok)throw Error('no manifest');
 const spec=await res.json();if(spec.releaseId!==version)throw Error('release');
 const stage=root+Date.now(),store=await caches.open(stage);
 try{
  for(let i=0;i<spec.assets.length;i+=12){
   await store.addAll(spec.assets.slice(i,i+12).map(a=>new Request(absolute(a.path),{cache:'no-store',integrity:a.sri,referrerPolicy:'no-referrer'})))
  }
  if((await store.keys()).length!==spec.assets.length)throw Error('incomplete');
  await store.put(marker,new Response(version));active=stage
 }catch(e){await caches.delete(stage);throw e}
}
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
let serial=Promise.resolve();
self.addEventListener('message',e=>{
 const {releaseId,op}=e.data||{},port=e.ports[0];if(!port)return;
 serial=serial.then(async()=>{
  if(releaseId!==version)throw Error('wrong service worker');
  if(op==='save'&&!await saved())await commit();
  if(op==='delete'){
   active=null;
   for(const k of await caches.keys())if(k.startsWith(root))await caches.delete(k)
  }
  port.postMessage({stored:!!await saved(),bytes:59575161})
 }).catch(()=>port.postMessage({error:true}));e.waitUntil(serial)
});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||r.headers.has('range')||!r.url.startsWith(scope)||r.cache==='no-store')return;
 const path=r.url.slice(scope.length).split('?')[0],nav=r.mode==='navigate'&&(path===''||path==='index.html');
 if(!nav&&active===null&&navigator.onLine)return;
 if(!nav&&!/^(?:t\/[a-zA-Z0-9_-]{43}\.[a-z0-9]+|(?:desktop|mobile)-[a-f0-9]{16}\.js|airu\/[\w-]+\.webp|manifest\.webmanifest|(?:airu-\d+|apple-touch-icon)\.png)$/.test(path))return;
 e.respondWith((async()=>{
  if(nav){
   try{const res=await fetch(r,{cache:'no-cache'});if(res.ok)return res}catch{}
   for(const k of (await caches.keys()).reverse())if(k.startsWith('teyvat-packs-')&&await caches.match(marker,{cacheName:k})){
    const page=await caches.match(absolute('index.html'),{cacheName:k});if(page)return page
   }
   return Response.error()
  }
  const key=await saved();
  const hit=key&&await caches.match(r,{cacheName:key});
  if(hit)return hit;
  try{const res=await fetch(r);if(res.ok)return res}catch{}
  if(/^(?:t\/|desktop-|mobile-)/.test(path))for(const k of (await caches.keys()).reverse()){
   if(!k.startsWith('teyvat-packs-')||!await caches.match(marker,{cacheName:k}))continue;
   const old=await caches.match(r,{cacheName:k});if(old)return old
  }
  return Response.error()
 })())
});
