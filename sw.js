// This worker handles only the navigation app. Only store public files when offline access has been enabled.
const base=self.registration.scope,cacheName='teyvat-navi-081-offline';
const url=f=>new URL(f,base).href;
const allowed=new Set(['apple-touch-icon.png','airu-192.png','airu-512.png','manifest.webmanifest','nav-065b-335fb23993f0.bin','teyvat-083.js','teyvat-084.js','teyvat-086.js','teyvat-087.js','teyvat-088.js','teyvat-089.js','teyvat-090.js' ,'teyvat-091.js','teyvat-091.js?v=2','teyvat-091.js?v=3','teyvat-091.js?v=4','teyvat-091.js?v=5','teyvat-091.js?v=6','teyvat-091.js?v=7','teyvat-091.js?v=8','teyvat-091.js?v=9','teyvat-091.js?v=10','teyvat-091.js?v=11','teyvat-091.js?v=12','teyvat-091.js?v=13','teyvat-091.js?v=14','teyvat-091.js?v=15','teyvat-091.js?v=16','teyvat-091.js?v=17','teyvat-091.js?v=18','teyvat-091.js?v=19','teyvat-091.js?v=20','teyvat-091.js?v=21','teyvat-091.js?v=22','teyvat-091.js?v=23','map98.webmanifest','airu98-180.png','airu98-192.png','airu98-512.png',"map93.webmanifest", "airu93-192.png", "airu93-512.png", "airu93-180.png"].map(url));
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||req.headers.has('range')||!u.href.startsWith(base))return;
 u.hash='';
 if(req.mode==='navigate'&&[base,url('index.html')].includes(u.origin+u.pathname)){
  e.respondWith((async()=>{
   try{
    const res=await fetch(req,{cache:'no-cache'});
    if(res.ok||res.status<500)return res;
   }catch{}
   const saved=await caches.match(base,{cacheName});
   return saved||new Response('<!doctype html><html lang="ja"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>テイワットナビ</title><body style="background:#102f39;color:white;font:16px system-ui;padding:12vw"><h2>接続を確認してください</h2><p>この端末には地図が保存されていません。オンラインで開き、設定から地図を保存できます。</p><button style="font:inherit;padding:10px" onclick="location.reload()">再読み込み</button></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
  })());
 }else if(allowed.has(u.href)){
  e.respondWith(caches.match(u.href,{cacheName}).then(r=>r||fetch(req)))
 }
});
