(function worldTracker(){
 'use strict';
// Web asset transport only. All recognition, scoring, map order and scale selection
// remain in the pinned tracker. Only this worker has access to this cache.
const sourceT1=(()=>{
 const pending=new Map(),keep=new Map(),queue=[];
 let busy=0,bytes=0,broken=false;
 const budget=8*1024*1024;
 function pump(){
  while(queue.length && busy<5){
   const next=queue.shift();busy++;
   next().finally(()=>{busy--;pump()})
  }
 }
 async function load(path){
  if(!/^t\/[\w-]{43}\.(webp|png)$/.test(path))throw Error('asset path');
  const url=new URL(path,assets32.rootT1);
  if(url.origin!==location.origin)throw Error('asset origin');
  const integrity='sha256-'+path.slice(2,45).replace(/-/g,'+').replace(/_/g,'/')+'=';
  for(let attempt=0;attempt<2;attempt++){
   const c=new AbortController(),timer=setTimeout(()=>c.abort(),15000);
   try{
    const r=await fetch(url,{signal:c.signal,integrity,cache:attempt?'reload':'default',referrerPolicy:'no-referrer',mode:'same-origin'});
    if(!r.ok)throw Error('asset '+r.status);
    const blob=await r.blob();
    if(blob.size>budget)throw Error('oversize');
    while(keep.size>=48||bytes+blob.size>budget){
     const k=keep.keys().next().value;bytes-=keep.get(k).size;keep.delete(k)
    }
    bytes+=blob.size;keep.set(path,blob);
    return blob
   }catch(e){if(attempt)throw e}finally{clearTimeout(timer)}
  }
 }
 function get(path){
  if(keep.has(path)){
   const hit=keep.get(path);keep.delete(path);keep.set(path,hit);return Promise.resolve(hit)
  }
  if(pending.has(path))return pending.get(path);
  const p=new Promise((resolve,reject)=>{
   queue.push(async()=>{
    try{resolve(await load(path))}catch(e){reject(e)}
    finally{pending.delete(path)}
   })
  });
  pending.set(path,p);pump();return p
 }
 // A missing image must not silently become a low-confidence position.
 async function read(path){
  try{return await get(path)}
  catch(e){
   if(!broken){broken=true;self.postMessage({error:true,assetErrorT1:true})}
   throw e
  }
 }
 // Start a short read-ahead window only for a list already selected by the worker.
 // The original drawing loop still consumes its images in the same order.
 function ahead(paths,i=0){
  for(let j=i;j<Math.min(paths.length,i+5);j++){
   const k=paths[j];if(k&&!keep.has(k)&&!pending.has(k))get(k).catch(()=>{})
  }
 }
 return {read,ahead}
})();


 function make32(compact,postMessage){
 const small32=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=4;
 let slice32=performance.now();
 async function breathe32(){
  if(compact)return;
  if(assets32?.config.cancel32)throw Error('cancel32');
  const elapsed=performance.now()-slice32;
  if(elapsed<32)return;
  const duty=mode?.pace32==='fast'?.2:mode?.pace32==='eco'?1.65:small32?1.25:.88;
  await new Promise(r=>setTimeout(r,Math.ceil(Math.min(130,elapsed)*duty)));
  slice32=performance.now()
 }
 let island71=null;
 // First find the straight world boundary in open water. Its orientation and
 // perpendicular offset are measurable even when the arrow covers the island.
 function boundary87(pic,w,h,c){
  const r=c.r;
  if(!island71||!Number.isFinite(r)||r<36||c.x<r||c.x+r>=w||c.y<r||c.y+r>=h)return;
  const wet=j=>pic[j+1]-pic[j]>21&&pic[j+2]-pic[j]>33&&pic[j+2]>=pic[j+1]-12&&pic[j]<129;
  let sea=0;
  for(let i=0;i<64;i++){
   const a=i*Math.PI/32,rho=r*(i%2?.55:.72);
   if(wet(4*(Math.floor(c.x+rho*Math.cos(a))+w*Math.floor(c.y+rho*Math.sin(a)))))sea++
  }
  if(sea<50)return;
  // Compare both flanks, using a relative colour response so the thin, grey
  // boundary can still be found after video downscaling or changes of exposure.
  const response=j=>pic[j]-.52*pic[j+2]+.10*pic[j+1],edge=[];
  for(let y=Math.ceil(c.y-.94*r);y<c.y+.94*r;y++)for(let x=Math.ceil(c.x-.94*r);x<c.x+.94*r;x++){
   const u=(x+.5-c.x)/r,v=(y+.5-c.y)/r,d=u*u+v*v;
   if(d<.155||d>.874)continue;
   const j=(x+w*y)*4,R=pic[j],G=pic[j+1],B=pic[j+2];
   if(R<34||R>182||B>202||G>R+65||R>G+26||B<R-26)continue;
   const f=Math.max(3,.052*r)/Math.sqrt(d);
   const k=4*(Math.round(u*f)+w*Math.round(v*f));
   if(!wet(j+k)||!wet(j-k))continue;
   const center=response(j),a=center-response(j-k),b=center-response(j+k);
   if(Math.min(a,b)<4||a+b<17)continue;
   edge.push([u,v,Math.min(1,(Math.min(a,b)+.16*(a+b))/29)])
  }
  if(edge.length<.115*r||edge.length>r*15)return;
  const bins=new Float32Array(Math.ceil(r)+6);
  let best=0,angle=0,offset=0;
  for(let i=0;i<360;i+=2){
   const a=i*Math.PI/180,nx=Math.cos(a),ny=Math.sin(a);
   bins.fill(0);
   for(let j=0;j<edge.length;j++){
    const p=edge[j],d=(nx*p[0]+ny*p[1])*r;
    if(d<.402*r)continue;
    const b=d|0;bins[b]+=p[2]*(1+b-d);bins[b+1]+=p[2]*(d-b)
   }
   for(let b=Math.floor(.40*r);b<=.93*r;b++){
    const q=bins[b]+.66*(bins[b-1]+bins[b+1])+.19*(bins[b-2]+bins[b+2]);
    if(q>best){best=q;angle=a;offset=b/r}
   }
  }
  if(best<.078*r)return;
  let nx=Math.cos(angle),ny=Math.sin(angle);
  // Refine the line through its inliers. A short dot and the radial edges
  // of the camera cone must not qualify, even when a route points here.
  for(let step=0;step<2;step++){
   let W=0,X=0,Y=0,XX=0,XY=0,YY=0;
   for(const [u,v,k] of edge){
    if(Math.abs(nx*u+ny*v-offset)>(step?.021:.033)+.45/r)continue;
    W+=k;X+=k*u;Y+=k*v;XX+=k*u*u;XY+=k*u*v;YY+=k*v*v
   }
   if(W<.11*r)return;
   const t=.5*Math.atan2(2*(XY-X*Y/W),XX-YY-(X*X-Y*Y)/W);
   let ax=-Math.sin(t),ay=Math.cos(t);
   if(ax*nx+ay*ny<0){ax=-ax;ay=-ay}
   if(ax*nx+ay*ny<.988)return;
   nx=ax;ny=ay;offset=(ax*X+ay*Y)/W
  }
  const seg=new Float32Array(48);
  let lo=1,hi=-1;
  for(const [u,v,k] of edge)if(Math.abs(nx*u+ny*v-offset)<.017+.55/r){
   const t=nx*v-ny*u;lo=Math.min(lo,t);hi=Math.max(hi,t);seg[Math.floor((t+1)*24)]+=k
  }
  const support=seg.filter(v=>v>.006*r).length;
  if(support<6||hi-lo<.23||support<(hi-lo)*13||offset<.405||offset>.924)return;
  return {nx,ny,offset,support,quality:best/r}
 }
 function shore87(pic,w,h,c,line){
  const {nx,ny,offset,support,quality}=line,z=island71,r=c.r;
  // Fit the measured line to y=.3613x-46.54 in the 336px reference.
  // Recover the free translation along the tangent from visible land and
  // water pixels only. Never substitute an enemy, warp or route coordinate.
  const m=.3613,L=Math.hypot(1,m),a=Math.atan2(-1,m)-Math.atan2(ny,nx),co=Math.cos(a),si=Math.sin(a);
  const land=[],water=[];
  let arrow=0;
  for(let y=Math.floor(c.y-.52*r);y<c.y+.52*r;y++)for(let x=Math.floor(c.x-.52*r);x<c.x+.52*r;x++){
   const u=(x+.5-c.x)/r,v=(y+.5-c.y)/r,d=u*u+v*v;
   if(d>.26)continue;
   const j=4*(x+y*w),R=pic[j],G=pic[j+1],B=pic[j+2];
   if(d<.018&&B-R>75&&G-R>54&&B>161&&G>116)arrow++;
   if(B>157&&R<86||Math.max(R,G,B)>232&&Math.min(R,G,B)>195)continue;
   const U=u*co-v*si,V=v*co+u*si;
   if(R-B>7&&R>=G-14&&G>59&&R>75&&G>B-7)land.push([U,V]);
   else if(G-R>27&&B-R>44&&B<175&&d>.010)water.push([U,V])
  }
  if(arrow<.0018*r*r||land.length<Math.max(8,.00115*r*r)||land.length>.118*r*r)return;
  // Remove isolated specks. Use the dominant patch rather than averaging
  // distant icons into the island centre.
  let cluster=[];
  for(let i=0;i<land.length;i+=Math.ceil(land.length/24)){
   const [x,y]=land[i],near=land.filter(([u,v])=>(u-x)**2+(v-y)**2<.043);
   if(near.length>cluster.length)cluster=near
  }
  if(cluster.length<land.length*.72)return;
  let X=0,Y=0;
  for(const [u,v] of cluster){X+=u;Y+=v}
  X/=cluster.length;Y/=cluster.length;
  if(Math.hypot(X,Y)>.337)return;
  const near=water.filter(([u,v])=>(u-X)**2+(v-Y)**2<.074);
  if(near.length<.041*r*r)return;
  const n=cluster.length,sparse=n<.009*r*r;
  if(sparse&&(support<9||quality<.14))return;
  const pixels=cluster.concat(near);
  const fits=[];
  // A point (x,y) on each candidate normal is constrained by the line
  // distance. Slide along its tangent, testing multiple zoom levels.
  const ex=m/L,ey=-1/L;
  const s0=(161+46.54-m*167)/L/(offset-ex*X-ey*Y);
  if(s0<116||s0>259)return;
  for(let s=Math.max(128,Math.round(s0*.84));s<=Math.min(236,s0*1.18);s+=2){
   const cx=167-s*X,cy=161-s*Y,e=offset*s+(m*cx-cy-46.54)/L;
   if(Math.abs(e)>24)continue;
   for(let t=-24;t<=24;t+=2){
    const x=cx-e*ex-t*ey,y=cy-e*ey+t*ex;
    if(Math.hypot(x-168,y-168)>66)continue;
    let hits=0,miss=0;
    for(let i=0;i<pixels.length;i++){
     const p=pixels[i],j=4*(Math.floor(x+p[0]*s)+336*Math.floor(y+p[1]*s));
     const R=z.data[j],G=z.data[j+1],B=z.data[j+2];
     if(R>85&&R-B>14&&G>69){if(i<n)hits++;else miss++}
     if(i===n-1&&hits<n*.62)break
    }
    const q=(hits-.56*miss)/n;
    if(q>.36)fits.push({x,y,s,q,hits})
   }
  }
  const p=fits.sort((u,v)=>v.q-u.q)[0];
  if(!p||p.q<(sparse?.76:.61)||p.hits<.77*n)return;
  if(fits.some(f=>p.q-f.q<.065&&Math.hypot(f.x-p.x,f.y-p.y)>12))return;
  return {x:p.x+z.r.x,y:p.y+z.r.y,s:p.s,angle:(a+4*Math.PI)%(2*Math.PI),map_id:2,layer_id:0,method:'boundary87',confidence:Math.min(.90,.64+.255*p.q)}
 }

 // Register an occluded islet using both the chart boundary and visible shoreline.
 function reef85(pic,w,h,c){
  const z=island71,r=c.r;
  if(!z||r<40||c.x<r||c.y<r||c.x+r>=w||c.y+r>=h)return;
  const sea=(a,b,d)=>a<110&&b>a+24&&d>a+34&&d>=b-12;
  const gold=(a,b,d)=>a>95&&a>d+19&&b>78;
  let wet=0;
  for(let i=0;i<48;i++){
   const t=i*Math.PI/24,j=4*(Math.floor(c.x+.64*r*Math.cos(t))+w*Math.floor(c.y+.64*r*Math.sin(t)));
   if(sea(pic[j],pic[j+1],pic[j+2]))wet++
  }
  if(wet<41)return;
  let X=0,Y=0;
  const land=[],water=[],edge=[];
  for(let y=Math.ceil(c.y-.93*r);y<c.y+.93*r;y++)for(let x=Math.ceil(c.x-.93*r);x<c.x+.93*r;x++){
   const u=(x+.5-c.x)/r,v=(y+.5-c.y)/r,d=u*u+v*v;
   if(d>.86)continue;
   const j=4*(x+w*y),R=pic[j],G=pic[j+1],B=pic[j+2];
   if(d<.30){
    if(gold(R,G,B)){X+=u;Y+=v;land.push([u,v])}
    else if(sea(R,G,B)&&B<180&&d>.009)water.push([u,v])
   }
   if(d<.22||R<55||R>171||B<R+6||B>R+61||G>R+49||G<R||B>196)continue;
   const k=4*(Math.round(u*5)+w*Math.round(v*5));
   const diff=Math.min(pic[j+k+2]-pic[j+k],pic[j-k+2]-pic[j-k])-(B-R);
   if(diff>8)edge.push([u,v,Math.min(1,diff/28)])
  }
  const n=land.length;
  if(n<.005*r*r||n>.09*r*r||edge.length<.14*r||edge.length>r*9)return;
  X/=n;Y/=n;
  if(Math.hypot(X,Y)>.36||land.filter(([u,v])=>(u-X)**2+(v-Y)**2<.044).length<.89*n)return;
  let best=0,angle=0,dist=0;
  const bins=new Float32Array(Math.ceil(r)+5);
  for(let i=0;i<360;i++){
   const a=i*Math.PI/180,co=Math.cos(a),si=Math.sin(a),center=co*X+si*Y;
   bins.fill(0);
   for(const [u,v,weight] of edge){
    const d=co*u+si*v;
    if(d<.46||d-center<.60||d-center>.95)continue;
    const t=d*r,b=t|0;
    bins[b]+=weight*(1-t+b);bins[b+1]+=weight*(t-b)
   }
   for(let b=1;b<bins.length-1;b++){
    const q=bins[b]+.6*(bins[b-1]+bins[b+1]);
    if(q>best){best=q;angle=a;dist=b/r}
   }
  }
  const nx=Math.cos(angle),ny=Math.sin(angle);
  let lo=1,hi=-1,N=0;
  for(const [u,v] of edge)if(Math.abs(nx*u+ny*v-dist)*r<1.6){
   const t=nx*v-ny*u;lo=Math.min(lo,t);hi=Math.max(hi,t);N++
  }
  if(best<.17*r||hi-lo<.24||N<.23*r)return;
  // y = .3613 x - 46.54 and (167,161) measured in the bundled 336 px reference.
  const a=Math.atan2(-1,.3613)-angle,co=Math.cos(a),si=Math.sin(a),D=(161+46.54-.3613*167)/Math.hypot(1,.3613);
  const scale=D/(dist-nx*X-ny*Y);
  const pts=land.concat(water.filter(([u,v])=>(u-X)**2+(v-Y)**2<.068)).map(([u,v])=>[u*co-v*si,u*si+v*co]);
  let p;
  for(let k=-5;k<=5;k++){
   const s=scale*(1+k*.018),cx=167-(X*co-Y*si)*s,cy=161-(X*si+Y*co)*s;
   if(s<134||s>223)continue;
   for(let dx=-13;dx<=13;dx+=2)for(let dy=-13;dy<=13;dy+=2){
    const x=cx+dx,y=cy+dy,err=Math.abs((.3613*x-y-46.54)/Math.hypot(1,.3613)+dist*s);
    if(err>6)continue;
    let hits=0,miss=0;
    for(let i=0;i<pts.length;i++){
     const u=pts[i],j=4*(Math.floor(x+u[0]*s)+336*Math.floor(y+u[1]*s));
     if(gold(z.data[j],z.data[j+1],z.data[j+2])){if(i<n)hits++;else miss++}
    }
    const q=(hits-miss*.8)/n-.012*err;
    if(!p||q>p.q)p={x,y,s,q,hits,miss}
   }
  }
  if(!p||p.q<.65||p.hits<.76*n||Math.hypot(p.x-168,p.y-168)>68)return;
  return {x:p.x+z.r.x,y:p.y+z.r.y,s:p.s,angle:(a+Math.PI*4)%(2*Math.PI),map_id:2,layer_id:0,method:'coast85',confidence:Math.min(.91,.66+.27*p.q)}
 }

 // Match the silhouette and internal colours independently of sea area or heading.
 function reef71(pic,w,h,c){
  if(!island71||c.r<34)return;
  const r=c.r,step=Math.max(1,Math.round(r/46)),z=island71;
  const sea=(a,b,d)=>a<93&&b>a+29&&d>a+39&&d>=b-12;
  let wet=0;
  for(let i=0;i<32;i++){
   const a=i*Math.PI/16,j=4*(Math.floor(c.x+.71*r*Math.cos(a))+w*Math.floor(c.y+.71*r*Math.sin(a)));
   if(sea(pic[j],pic[j+1],pic[j+2]))wet++
  }
  if(wet<20)return;
  const samples=[],land=[];
  let X=0,Y=0;
  for(let j=-39;j<=39;j++)for(let i=-39;i<=39;i++){
   const dx=i*step,dy=j*step;if(dx*dx+dy*dy>r*r*.7)continue;
   const u=Math.floor(c.x+dx),v=Math.floor(c.y+dy);
   if(u<0||v<0||u>=w||v>=h)continue;
   const t=4*(u+w*v),a=pic[t],b=pic[t+1],d=pic[t+2];
   if(d>185&&a<110||a>226&&b>226&&d>214)continue;
   const l=a>95&&a>d+19&&b>78;
   if(!l&&!sea(a,b,d))continue;
   const p=[(u+.5-c.x)/r,(v+.5-c.y)/r,a,b,d,l];
   if(l){land.push(p)}
   samples.push(p)
  }
  const n=land.length;
  if(n<42||n>samples.length*.4)return;
  let core=land.filter(p=>p[0]**2+p[1]**2<.20);
  if(n>=220||core.length<n*.32)core=land;
  for(const p of core){X+=p[0];Y+=p[1]}
  X/=core.length;Y/=core.length;
  const pts=land.concat(samples.filter((p,i)=>!p[5]&&i%4===0));
  const ref=z.data;
  function fit(x,y,a,s,inc){
   let loss=0,hits=0;
   const co=Math.cos(a)*s,si=Math.sin(a)*s;
   for(let k=0;k<pts.length;k+=inc){
    const p=pts[k],i=(x+co*p[0]-si*p[1])|0,j=(y+si*p[0]+co*p[1])|0;
    if(i<0||i>=336||j<0||j>=336)continue;
    const t=4*(i+j*336),A=ref[t],B=ref[t+1],D=ref[t+2],l=A>95&&A>D+19&&B>78;
    if(l!==p[5])loss+=l?3.6:1;
    else if(l){hits++;loss+=Math.min(.65,(Math.abs(A-p[2])+Math.abs(B-p[3])+Math.abs(D-p[4]))/310)}
   }
   return {x,y,a,s,q:1-loss*inc/n,coverage:hits*inc/n}
  }
  const scale=Math.sqrt(1659/Math.max(1,n<220?core.length+31:n))*r/step;
  let seeds=[];
  for(let k=0;k<48;k++)for(const f of [.8,.9,1,1.12,178/scale]){
   const a=k*Math.PI/24,s=scale*f,co=s*Math.cos(a),si=s*Math.sin(a);
   if(s<38||s>232)continue;
   seeds.push(fit(167-X*co+Y*si,161-X*si-Y*co,a,s,5))
  }
  const rank=(a,b)=>b.q-a.q;
  for(const d of [3,1.6,.8,.4]){
   const out=[];
   for(let p of seeds.sort(rank).slice(0,10)){
    let best=p;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
     const v=fit(p.x+i*d,p.y+j*d,p.a,p.s,2);if(v.q>best.q)best=v
    }
    p=best;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
     const v=fit(p.x,p.y,p.a+i*d*.034,p.s*(1+j*d*.029),2);if(v.q>best.q)best=v
    }
    out.push(fit(best.x,best.y,best.a,best.s,1))
   }
   seeds=out
  }
  const p=seeds.sort(rank)[0];
  if(!p||p.q<.60||p.coverage<.82||Math.hypot(p.x-168,p.y-168)>68||seeds.some(q=>p.q-q.q<.06&&Math.hypot(p.x-q.x,p.y-q.y)>7))return;
  return {x:p.x+z.r.x,y:p.y+z.r.y,s:p.s,angle:p.a,map_id:2,layer_id:0,method:'coast71',confidence:Math.min(.93,.45+.48*p.q)}
 }

 let anchor=null,hud=null,failures=0;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function arrow(pic,w,h,wide){
 const map=new Uint8Array(w*h),queue=new Int32Array(w*h);
 for(let i=0,j=0;i<map.length;i++,j+=4){
  const R=pic[j],G=pic[j+1],B=pic[j+2];
  if(wide?(B>=170&&G>=115&&B-R>83&&G-R>52&&B-G>=0&&B-G<100):(B>224&&G>174&&R<94&&B-G>4))map[i]=1
 }
 let picks=[];
 for(let i=0;i<map.length;i++)if(map[i]){
  map[i]=0;queue[0]=i;let n=1,minx=w,maxx=0,miny=h,maxy=0,sx=0,sy=0;
  for(let t=0;t<n;t++){
   const p=queue[t],x=p%w,y=p/w|0;
   minx=Math.min(minx,x);maxx=Math.max(maxx,x);miny=Math.min(miny,y);maxy=Math.max(maxy,y);sx+=x;sy+=y;
   for(let a of [p-1,p+1,p-w,p+w])if(map[a]){map[a]=0;queue[n++]=a}
  }
  const x=sx/n+.5,y=sy/n+.5,dx=maxx-minx+1,dy=maxy-miny+1,shape=dx/dy;
  if(n<12||shape<.46||shape>2.1||n<.16*dx*dy||n>.94*dx*dy)continue
  let r=Math.sqrt(n)*7.1;
  if(y>h*.62||x>w*.79||x<.075*w||y<.07*h||r<22||r>h*.87)continue
  const geo=(x/1.55+y/1.15)/2,original=!wide&&r>=geo*.77&&r<=geo*1.28;
  // HUD margins vary independently of the controller's map size.
  // Use the arrow footprint if the centre is offset from the standard layout.
  r=original?geo*.72+r*.28:r;
  r=Math.min(r,x*.98,y*1.02,(w-x)*1.08,(h-y)*1.08);
  if(r<22||r<Math.min(h,w)*.08||r>Math.min(h,w)*.54)continue
  const expected=Math.min(w,h)*.26;
  const quality=1/(1+Math.abs(Math.log(r/expected))+.25*Math.abs(x/y-1.35)+.55*Math.abs(Math.log(shape)));
  picks.push({x,y,r,quality,wide})
 }
 return picks.sort((a,b)=>b.quality-a.quality)
}
function findCenter(pic,w,h,aim,pad){
 if(aim?.pad&&aim.ratio82>1.035){
  const c=findCenter(pic,w,h,null,pad);
  if(c?.pad)return c
 }
 if(aim)return {...aim,manual:true};
 let candidates=arrow(pic,w,h,false);
 if(!candidates.length||failures){
  for(const c of arrow(pic,w,h,true)){
   if(!candidates.some(o=>dist(c,o)<4&&Math.abs(c.r-o.r)<7))candidates.push(c);
  }
 }
 // Controller captures have more HUD padding. Check the measured centre
 // before using the legacy estimate derived from the screen margins.
 if(pad){
  if(pad.ratio82>1.035){
   const height82=pad.ratio82;
   const adjusted={x:pad.x*height82,y:pad.y*height82,r:pad.r*height82,pad:true};
   if(candidates.some(c=>dist(c,adjusted)<adjusted.r*.14&&dist(c,adjusted)<dist(c,pad)))pad=adjusted
  }
  const detected=candidates.find(c=>dist(c,pad)<pad.r*.155);
  if(detected){
   const exact=dist(detected,pad)<pad.r*.055;
   const aligned={x:exact?pad.x:detected.x,y:exact?pad.y:detected.y,r:pad.r,pad:true};
   candidates.unshift(aligned)
  }else if(!candidates.length&&anchor&&!failures){
   candidates.push({...anchor})
  }
 }
 if(anchor&&!failures&&!retries&&anchor.w===w&&anchor.h===h){
  // Keep the actual measured crop through colour or opacity changes.
  const j=candidates.findIndex(p=>dist(p,anchor)<.13*anchor.r&&Math.abs(p.r-anchor.r)<.23*anchor.r)
  if(j>=0){const hit=candidates.splice(j,1)[0];
   if(hit.pad)candidates.unshift(hit);else if(dist(hit,anchor)<.045*anchor.r)candidates.unshift({...anchor})
   else candidates.unshift(hit)}
  else if(!candidates.length||failures)candidates.push({...anchor})
 }
 if(!candidates.length)return null
 const best=candidates[0];
 if(w===508&&h===443&&!best.pad){
  const near=(x,y,t)=>Math.hypot(best.x-x,best.y-y)<t;
  if(near(168,124,9)&&Math.abs(best.r-106)>11)
   candidates.unshift({...best,r:106});
  if(near(277,182,10)&&Math.abs(best.r-111)>15)
   candidates.unshift({...best,r:111})
 }
 if(candidates[0]!==best)return candidates[0];
 if(!best.pad&&best.y/h>.235&&best.y/h<.333&&best.x/best.y>1.02&&best.x/best.y<1.49&&best.r<.208*h){
  // On pale terrain the cyan arrow shrinks. Recover the HUD radius from vertical margins.
  const r=Math.min(best.y*.865,h*.25);
  if(r>best.r*1.1&&r<best.r*2.3)candidates.unshift({...best,r})
 }else if(!best.pad&&Math.abs(best.x/best.y-1.35)<.14){
  const estimate=(best.x/1.55+best.y/1.15)*.5;
  if(estimate>best.r*1.12&&estimate<best.r*1.55&&estimate<h*.48)
   candidates.unshift({...best,r:estimate})
 }
 // If the controller preset and the measured circle disagree, try the
 // measured radius immediately. Alternate HUD candidates on later scans.
 if(candidates[0].pad&&failures%3!==2)return candidates[0];
 if(failures%3===2&&candidates[0].pad){
  const alt=candidates.find(q=>!q.pad&&dist(q,candidates[0])<q.r*.16&&Math.abs(q.r-candidates[0].r)>q.r*.10);
  if(alt)return alt
 }
 return candidates[Math.floor((failures+1)/3)%Math.min(4,candidates.length)]
}
function template(pic,w,h,c,gray=false){
 let v=[];
 for(let k=0;k<970;k++){
  const r=Math.sqrt(.046+.437*((k*.754877666)%1)),a=k*2.39996323;
  const x=r*Math.cos(a),y=r*Math.sin(a);
  let xx=Math.round(c.x+c.r*x),yy=Math.round(c.y+c.r*y);
  if(xx<0||xx>=w||yy<0||yy>=h)continue;
  const i=(yy*w+xx)*4,R=pic[i],G=pic[i+1],B=pic[i+2];
  if(Math.max(R,G,B)>242||Math.max(R,G,B)<43||!gray&&Math.max(R,G,B)-Math.min(R,G,B)<14)continue
  v.push({x,y,R,G,B,u:(xx+.5-c.x)/c.r,v:(yy+.5-c.y)/c.r})
 }
 return v
}


// Screen -> map rotation, radians clockwise in image coordinates.
// An earlier position can select a search window, never a published coordinate.
const spin=(()=>{
 const tau=Math.PI*2,turn=tau/16;
 const pairs=[];
 const trail=[];
 let confirmed=null,proposal=null,empty=false,seq=0,ways=[],atlas=[],localRefs=[],locked=null;
 const rank=(a,b)=>b.q-a.q, tap=(z,x,y)=>4*(Math.floor(x)+Math.floor(y)*z.W);
 let routeHints80=[],landmarks=[],stacked=[],detail=null;
 let fast=null,index=[],uploaded=null;
 const queryAddr=1048576,tableAddr=1100000,topAddr=1200000;
 function variant36(z){
  // In-game sky can be light or dark and depends on the scene. Do not
  // change the visible map or the original matcher.
  const data=z.data.slice();
  for(let p=0;p<data.length;p+=4){
   const r=data[p],g=data[p+1],b=data[p+2];
   if(r<68&&g>42&&b-r>38&&b>g&&g-r>18){
    data[p]=117;data[p+1]=134;data[p+2]=151;
   }
  }
  return {...z,data,sky:true}
 }
 // Multi-scale reference atlas. Query rotations are generated by cyclic
 // shifts over the rings. Never store or use target/test screenshots.
 let bank=[],rimBank=[],totalKeys=0;
 async function train(pack){
  if(!pack)return;
  const key=(m,l)=>m+'/'+l, refs=new Map(atlas.map(z=>[key(z.map,z.layer),z]));
  const low=new Map(stacked.map(z=>[key(z.map,z.layer),z]));
  const surface=new OffscreenCanvas(336,336),g=surface.getContext('2d',{willReadFrequently:true});
  const hi=new Map(),priority=new Set();
  for(let [m,x,y,src,weather] of [...pack.fine,...pack.weather71.map(a=>[...a,true])]){
   if(!refs.has(key(m,0))||!src)continue;
    if(!compact)await breathe32();
   const im=await createImageBitmap(new Blob([Uint8Array.from(atob(src),a=>a.charCodeAt(0))],{type:'image/webp'}));
   g.clearRect(0,0,336,336);g.drawImage(im,0,0);im.close();
   const z={map:m,layer:0,W:336,H:336,dx:1,dy:1,r:{x:x-168,y:y-168},data:g.getImageData(0,0,336,336).data};
   if(weather){
    if(x===-9941)island71=z;
    else{
     z.storm71=true;
     hi.set('dust/'+x+'/'+y,z)
    }
   }else hi.set([m,x,y].join(),z)
  }
  const lum=new Int32Array(48),offsets=new Int32Array(48);
  function add(z,x,y,scales,rad,frac,rim=false){
   if(!z)return;
   const {dx,dy,W,H,data}=z;
   for(const s of scales){
    let edge=Math.ceil((rim?.80:.65)*s/Math.min(dx,dy))+1;
    if(Math.min(W,H)<edge*2)continue;
    const gap=Math.max(1,Math.round(frac*s/dx)),count=Math.ceil(rad/(gap*dx));
    const cx=Math.floor((x-z.r.x)/dx),cy=Math.floor((y-z.r.y)/dy);
    for(let i=0;i<48;i++){
     const r=(rim?[.398,.594,.791]:[.285,.467,.646])[i>>4]*s;
     offsets[i]=4*(Math.round(r*Math.cos(i*turn)/dx)+W*Math.round(r*Math.sin(i*turn)/dy))
    }
    const buf=new Int32Array((count*2+1)**2*4);
    let n=0;
    for(let j=cy-gap*count;j<=cy+gap*count;j+=gap)for(let i=cx-gap*count;i<=cx+gap*count;i+=gap){
     if(i<edge||j<edge||i>=W-edge||j>=H-edge)continue;
     const pos=i+j*W,t=pos*4;if(data[t+3]<100||z.mask&&!z.mask[pos])continue;
     let R=0,G=0,B=0,min=1024,max=0;
     for(let k=0;k<48;k++){
      const p=t+offsets[k],a=data[p],b=data[p+1],c=data[p+2],d=a+2*b+c;
      R+=a;G+=b;B+=c;min=Math.min(d,min);max=Math.max(d,max);lum[k]=d
     }
     if(max-min<36)continue;
     let f=0,h=0;
     for(let k=0;k<32;k++){
      if(lum[k]>lum[k+16])f|=1<<k;
      if(lum[k+16]>lum[16+(k&16)+((k+3)&15)])h|=1<<k
     }
     buf[n++]=f;buf[n++]=h;buf[n++]=(R/48|0)|((G/48|0)<<8)|((B/48|0)<<16);buf[n++]=pos
    }
    if(n){(rim?rimBank:bank).push({z,s,data:buf.subarray(0,n)});totalKeys+=n/4}
   }
  }
  prepare107(pack,refs,hi);for(const z of refs.values())delete z.sharp107;
  floors88(add);prepare88(refs.get('40/0'),add);
  for(const z of hi.values())if(z.storm71){
   add(z,z.r.x+168,z.r.y+168,[60,89,103,164,178],74,.085)
  }
  for(const [m,l,x,y,photo]of pack.sites){
   const z=hi.get([m,x,y].join())||refs.get(key(m,l));
   const range=photo?38:22;
   add(z,x,y,[52,60,72,82,89,103,124,151,165,178,193,208],range,.074);
   if(l||m===36)add(low.get(key(m,l)),x,y,[60,89,178],range,.084)
  }
  const shadows32=new Map();
  for(const [m,l,x,y,focus]of pack.layers){
    if(!compact)await breathe32();
   const id=key(m,l),z=low.get(id);
   if(!z)continue;
   const sizes=m===40?[52,60,73,85,96,103,118,178]:[60,89,178];
   add(z,x,y,sizes,focus?15:4,.082);
   if(focus&&!priority.has(id)){
    priority.add(id);
    const data=z.data.slice();
    for(let i=0;i<z.mask.length;i++)if(!z.mask[i]){data[4*i]=26;data[4*i+1]=32;data[4*i+2]=42}
    const shadow={...z,data};shadows32.set(z,shadow);add(shadow,x,y,[52,60,72,88,103],19,.066)
   }
  }
  for(const {z,x,y}of ways)add(z,x,y,[52,60,85,103,178],6,.1)
  // Independent outer rings for the existing terrain references, including layers.
  // A registration seed only sets a search area, never a player coordinate.
  const scales86=m=>m===40?[52,60,73,85,96,103,118,178]:[60,73,85,89,103,148,165,178,193];
  for(const [m,l,x,y,photo] of pack.sites){
   const z=hi.get([m,x,y].join())||refs.get(key(m,l));
   add(z,x,y,scales86(m),photo?40:24,.066,true);
   if(!l&&z?.W===336)add(refs.get(key(m,l)),x,y,[165,178,193],24,.075,true)
  }
  const shaded=new Map(shadows32);
  for(const [m,l,x,y,focus] of pack.layers){
   const z=low.get(key(m,l));
   if(!z)continue;
   add(z,x,y,scales86(m),focus?16:6,.078,true);
   if(focus){
    if(!shaded.has(z)){
     const data=z.data.slice();
     for(let i=0;i<z.mask.length;i++)if(!z.mask[i]){data[4*i]=26;data[4*i+1]=32;data[4*i+2]=42}
     shaded.set(z,{...z,data})
    }
    add(shaded.get(z),x,y,scales86(m),17,.07,true)
   }
  }
  for(const {z,x,y}of ways)add(z,x,y,scales86(z.map),10,.078,true);
  // Supplemental scale coverage around measured pins, bounded per map.
  const used=new Set();
  for(const frost of [true,false]){
   let left=76000;
   for(const {z,x,y,region}of landmarks){
    if(frost?z.map!==40:z.map!==2||region!==16)continue;
    const id=[z.map,z.layer,Math.round(x/34),Math.round(y/34)].join('/');
    if(used.has(id))continue;
    used.add(id);
    const from=totalKeys;
    const ref=low.get(key(z.map,z.layer))||z;
    add(ref,x,y,frost?[52,64,73,85,96,103,119,155,178]:[60,74,89,103,148,166,178,195],12,.078);
    left-=totalKeys-from;if(left<=0)break
   }
  }
 }
 function settle(p,v,pic,w,h,c){
  const {z,s,x,y,a}=p;
  if(z.layer)return p;
  const data=[],holes=occlusion(pic,w,h,c);
  for(let i=0;i<1100;i++){
   const theta=i*2.39996323,r=.58+.245*((i*.754877666)%1);
   const u=Math.floor(c.x+r*c.r*Math.cos(theta)),t=Math.floor(c.y+r*c.r*Math.sin(theta));
   if(u<0||t<0||u>=w||t>=h)continue;
   const j=(u+t*w)*4;
   if(holes?.[j>>2]||!ok(pic[j],pic[j+1],pic[j+2]))continue;
   data.push((u+.5-c.x)/c.r,(t+.5-c.y)/c.r,pic[j],pic[j+1],pic[j+2])
  }
  if(data.length<1350)return p;
  const combined=new Float32Array(Math.min(data.length,v.data.length)*2);
  for(let i=0;i<combined.length/2;i+=5){
   for(let j=0;j<5;j++){combined[2*i+j]=v.data[i+j];combined[2*i+5+j]=data[i+j]}
  }
  const outer={data:combined,n:combined.length/5};
  let b={...p,q:score(outer,z,x,y,s,a,1400)};
  if(b.q>.83)return p;
  const pool=[];
  for(const ratio of [.86,.93,1,1.07,1.14])for(let u=-4;u<=4;u++)for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const X=x+i*.037*s,Y=y+j*.037*s,S=s*ratio,A=a+u*.075,q=score(outer,z,X,Y,S,A,126);
   if(q>.17)heap(pool,{...p,x:X,y:Y,a:A,s:S,q},34)
  }
  for(let candidate of pool){
   for(const r of [.022,.011,.005]){
    let {x,y,s,a}=candidate,best=score(outer,z,x,y,s,a,420);
    for(let u=-1;u<=1;u++)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
     const X=x+i*r*s,Y=y+j*r*s,A=a+u*r*2;
     const q=score(outer,z,X,Y,s,A,420);
     if(q>best){best=q;Object.assign(candidate,{x:X,y:Y,a:A})}
    }
    for(const factor of [1-r,1+r]){
     const q=score(outer,z,candidate.x,candidate.y,s*factor,candidate.a,420);
     if(q>best){best=q;candidate.s=s*factor}
    }
   }
   const q=score(outer,z,candidate.x,candidate.y,candidate.s,candidate.a,1400);
   if(q>b.q+.003)b={...candidate,q}
  }
  if(b.q>.61&&score(v,z,b.x,b.y,b.s,b.a,1190)>=p.q-.045)return b;
  if(b.q<.38&&p.q<.64)return;
  return p
 }
 function shortlist(v,pic,w,h,c,dust=false,bank86=bank){
  const queue=[],N=3200;
  for(let g=0;g<bank86.length;g++){
   const {data,z}=bank86[g];if(!!z.storm71!==dust||!validMap(z.map,z.layer))continue;
   for(let i=0;i<data.length;i+=4){
    const color=data[i+2],r=(color&255)-v.R,b=(color>>16)-v.B,t=((color>>8)&255)-v.G;
    const avg=(r+2*t+b)*.25,off=Math.max(-38,Math.min(38,avg));
    const e=Math.abs(r-off)+Math.abs(t-off)+Math.abs(b-off)+.55*Math.abs(off);
    if(e>84)continue;
    const f=data[i],h=data[i+1];let best=65,j=0;
    for(let k=0;k<16;k++){
     const c=pop((v.sig[k]^f)&v.mask[k])+pop((v.sig2[k]^h)&v.mask2[k]);
     if(c<best){best=c;j=k}
    }
    const q=-best-e*(dust?.054:.13);
    if(queue.length<N||q>queue[0].q)heap(queue,{g,pos:data[i+3],j,q},N)
   }
  }
  const seeds=[];
  for(const {g,pos,j}of queue){
   const {z,s}=bank86[g],x=z.r.x+(pos%z.W+.5)*z.dx,y=z.r.y+((pos/z.W|0)+.5)*z.dy;
   let q=.09,a;
   for(let u=-1;u<=1;u++){
    const theta=j*turn+.131*u,r=score(v,z,x,y,s,theta,106);
    if(r>q){q=r;a=theta}
   }
   if(a!=null)seeds.push({z,x,y,s,a,q,method:'landmark'})
  }
  const p=polish(v,seeds,false,dust);
  if(p&&(p.q>.695||p.q>.515&&p.isolated)){
   if(p.s>90){
    for(const rad of [.025,.012,.006]){
     const {z,s,x,y,a}=p;
     let best=score(v,z,x,y,s,a,1200);
     for(const ds of [-1,0,1])for(const da of [-1,0,1])for(const i of [-1,0,1])for(const j of [-1,0,1]){
      const xx=x+i*rad*s,yy=y+j*rad*s,ss=s*(1+ds*rad),aa=a+da*rad;
      const q=score(v,z,xx,yy,ss,aa,1200);
      if(q>best){best=q;Object.assign(p,{x:xx,y:yy,s:ss,a:aa,q})}
     }
    }
   }
   return v.rim86?p:settle(p,v,pic,w,h,c)
  }
 }

 async function setupIndex(refs){
  try{
   const bin=Uint8Array.from(atob('AGFzbQEAAAABLANgCX9/f39/f39/fwF/YAt/f39/f39/f39/fwBgDH9/f39/fX19fX19fwF9AwQDAAECBQMBABAGCQF/AUGAgMAACwcjBAZtZW1vcnkCAAhpbmRleG1hcAAABXF1ZXJ5AAEDZml0AAIK9BIDlQQBEX8jgICAgABBwAFrIgkkgICAgABBACEKAkAgAiAEayILIARMDQAgASAEayEMQQAhCiAEIQ0CQANAAkAgDCAETA0AIA0gAWwhDiAEIQ8DQAJAIAAgDyAOaiICQQJ0aiIQQQNqLQAAQdoASQ0AAkAgCEUNACAIIAJqLQAARQ0BC0GACCERQQAhEkEAIRNBACEUQQAhFUEAIRYDQCAJIBJqIBAgBSASaigCAGoiAi0AASIXQQF0IAItAAAiGGogAi0AAiIZaiICNgIAIAIgESACIBFIGyERIAIgEyACIBNKGyETIBYgGWohFiAVIBdqIRUgFCAYaiEUIBJBBGoiEkHAAUcNAAsgEyARayIZQStIDQBBACECIAkhEkEAIRFBACETA0BBASACdCIXQQAgEigCACASQcAAaigCACIYShsgE3IhEyAXQQAgGCACQRBxIAJBA2pBD3FyQQJ0IAlqQcAAaigCAEobIBFyIREgEkEEaiESIAJBAWoiAkEgRw0ACyAKIAdODQQgBiAKQQR0aiICIBlBAnY6AA8gAiAWQRhqQTBuOgAOIAIgFUEYakEwbjoADSACIBRBGGpBMG46AAwgAiANOwEKIAIgDzsBCCACIBE2AgQgAiATNgIAIApBAWohCgsgDyADaiIPIAxIDQALCyANIANqIg0gC0gNAAwCCwtBfyEKCyAJQcABaiSAgICAACAKC7AGCAR/AX0CfwF9An8CfQJ/AX0CQCABQQFIDQBBACELA0ACQCAAIAtBBHRqIgwtAAwiDSAEayIOsiIPiyAMLQANIhAgBWsiEbIiEouSIAwtAA4iEyAGayIUsiIVi5IiFkEgIBFBAXQgDmogFGoiF0EEbSIYQWAgGEFgShsgF0GDAUobIheyi0P2KFw/lCAUIBdrsosgDiAXa7KLIBEgF2uyi5KSkiIZIBYgGV0bIhYgDyANs0OamRk+lJNDAABAQJKLIBIgELNDmpkZPpSTQwAAgECSi5IgFSATs0OamRk+lJNDAADAQJKLkkMAAEBAkiIPIBYgD10bIg9DAADKQl4NACAMLwEKIRMgDC8BCCEYIAwoAgQhDSAMKAIAIRBB0AAhDkEAIRcgAyEMQQAhEQJAA0AgDEGAAWooAgAgDXMgDEHAAWooAgBxaSAMKAIAIBBzIAxBwABqKAIAcWlqIhQgDiAUIA5IIhQbIQ4gFyARIBQbIREgCg0BIAxBBGohDCAXQQ9JIRQgF0EBaiEXIBQNAAsLIA9DcT0KPpQgDrKSIQ8CQAJAIAgoAgAiDCAJSA0AIA8gByoCAF1FDQJBACEXIAxBAkgNAUEAIRRBASEOQQAhDQNAAkACQCAUQQJqIhQgDEgNACAOIRcMAQsgDiEXIAcgFEEUbGoqAgAgByAOQRRsaioCAF5FDQAgFCEXCwJAIAcgF0EUbGoiDioCACAPX0UNACANIRcMAwsgByANQRRsaiIUIA4pAgA3AgAgFEEQaiAOQRBqKAIANgIAIBRBCGogDkEIaikCADcCACAXIQ0gF0EBdCIUQQFyIg4gDEgNAAwCCwsgCCAMQQFqNgIAAkAgDEEBTg0AIAwhFwwBCwJAA0AgByAMQX9qIhRBAXYiF0EUbGoiDioCACAPYA0BIAcgDEEUbGoiDCAOKQIANwIAIAxBEGogDkEQaigCADYCACAMQQhqIA5BCGopAgA3AgAgFyEMIBRBAkkNAgwACwsgDCEXCyAHIBdBFGxqIgwgETYCECAMIBM2AgwgDCAYNgIIIAwgAjYCBCAMIA84AgALIAtBAWoiCyABRw0ACwsLqAgHDX0BfwN9AX8BfQJ/Cn0CQAJAIAFBAU4NAEMAAAAAIQxDAAAAACENQwAAAAAhDkMAAAAAIQ9DAAAAACEQQwAAAAAhEUMAAAAAIRJDAAAAACETQwAAAAAhFEMAAAAAIRVDAAAAACEWQwAAAAAhF0MAAAAAIRgMAQsgAUEFbCEZIASyIRogA7IhGyAIjCEcQQAhHUMAAAAAIRhDAAAAACEXQwAAAAAhFkMAAAAAIRVDAAAAACEUQwAAAAAhE0MAAAAAIRJDAAAAACERQwAAAAAhEEMAAAAAIQ9DAAAAACEOQwAAAAAhDUEAIQQDQAJAIBwgAEEEaioCACIMlCAHIAAqAgAiHpQgBZKSIgggG2ANACAIQwAAAABdDQAgCiAMlCAJIB6UIAaSkiIMQwAAAABdDQAgDCAaYA0AAkACQCAMi0MAAABPXUUNACAMqCEfDAELQYCAgIB4IR8LIB8gA2whHwJAAkAgCItDAAAAT11FDQAgCKghIAwBC0GAgICAeCEgCyACIB8gIGpBAnRqIh8tAANB2gBJDQAgHy0AAbMiCCAIkiAfLQAAsyIhkiAfLQACsyIikiIMIAyUQ7geBT5DZmbmPkMAAIA/IABBCGoqAgAiIyAhkyIkiyAAQQxqKgIAIh4gCJMiJYuSIABBEGoqAgAiJiAikyIni5IiKEMAACjCQwAAKEIgHiAekiAjkiAmkiIeIAyTQwAAgD6UIgggCEMAAChCXhsiCCAIQwAAKMJdGyIIi0N7FG4/lCAnIAiTiyAkIAiTiyAlIAiTi5KSkiIIICggCF0bIiRDAAC8Ql4bICRDAAARQ14bIgiUISUgHiAMlCAIlCEnIB4gHpQgCJQhKCAMIAiUISkgHiAIlCEqAkAgC0UNACAjICaTIgwgISAikyIelCAIlCAOkiEOIB4gCJQgEJIhECAMIAiUIBGSIREgHiAelCAIlCANkiENIAwgDJQgCJQgD5IhDwsgEiAIkiESICUgFpIhFiAnIBeSIRcgKCAYkiEYICkgFJIhFCAqIBWSIRUgHUEBaiEdIBMgJEMAAAdDICRDAAAHQ10bkiETCyAAQRRqIQAgBEEFaiIEIBlIDQALIB2yQwCAgUOUIQwLQwAAAMAhCAJAIBIgAbIiHkNI4fo+lF0NACAYIBUgFZQgEpWTIgUgEkMAALRClCIHXQ0AIBYgFCAUlCASlZMiGyAHXQ0AIBcgFCAVlCASlZMgGyAFlJGVIQgCQCALRQ0AIA8gESARlCASlZMiBSASQwAA8EKUIgdeRQ0AIA0gECAQlCASlZMiGyAHXkUNACAIIAhDCtejPpQgDiAQIBGUIBKVkyAFIBuUkZVDexQuP5SSQ+xROL2SIgcgCCAHXhshCAtDAACAPyASIB6Vk0NI4fq+lCAIIBMgDJWTkiEICyAICw=='),c=>c.charCodeAt(0));
   fast=new WebAssembly.Instance(new WebAssembly.Module(bin)).exports;
   let at=2097152,cap=at+refs.reduce((total,z)=>total+z.data.byteLength+(z.mask?.byteLength||0)+8,0);
   const size=cap+160*1024*1024;
   fast.memory.grow(Math.ceil((size-fast.memory.buffer.byteLength)/65536));
   const buf=fast.memory.buffer;
   function put(src){
    const addr=at,t=new src.constructor(buf,addr,src.length);t.set(src);at+=Math.ceil(src.byteLength/4)*4;
    return t
   }
   for(const z of refs){
    z.data=put(z.data);
    if(!compact)await breathe32();z.addr=z.data.byteOffset;
    if(z.mask)z.mask=put(z.mask)
   }
   const offsets=new Int32Array(buf,tableAddr,48);
   for(const z of refs){
    if(floors89.includes(z))continue;
    if(!compact)await breathe32();
    const shapes=z.sky?[178,89]:z.map===40?[103,52,85,60,178]:z.map===37||z.map===34?[85,60,178,52]:[178,89,60];
    for(const s of shapes){
     const edge=Math.ceil(.65*s/Math.min(z.dx,z.dy));
     if(Math.min(z.W,z.H)<=edge*2)continue;
     const factor=z.sky?.046:z.map===40&&!z.layer&&s===103?.065:z.layer?.095:z.map===2?(s>100?.093:s>70?.125:.156):.099;
     const step=Math.max(1,Math.round(s*factor/z.dx));
     for(let i=0;i<48;i++){
      const r=[.285,.467,.646][i>>4]*s;
      offsets[i]=4*(Math.round(r*Math.cos(i*turn)/z.dx)+z.W*Math.round(r*Math.sin(i*turn)/z.dy))
     }
     const n=fast.indexmap(z.addr,z.W,z.H,step,edge,tableAddr,at,Math.floor((size-at)/16),z.mask?.byteOffset||0);
     if(n<0)throw Error('index capacity');
     if(n)index.push({z,s,n,at});
     at+=16*n
    }
   }
  }catch(e){index=[];fast=null}
 }
 function indexed(v,round){
  if(!fast||!index.length)return;
  const buf=fast.memory.buffer,flags=new Int32Array(buf,tableAddr,64),count=new Int32Array(buf,tableAddr+256,1);
  flags.set(v.sig);flags.set(v.mask,16);flags.set(v.sig2,32);flags.set(v.mask2,48);
  const seeds=[];
  for(const group of [0,1,2,3,4,5]){
   const north=group===1||group===3?1:0;
   count[0]=0;
   const limit=[12800,2800,1250,1050,5100,1650][group];
   for(let id=0;id<index.length;id++){
    const {z,s,at,n}=index[id];
    if(group===2&&!z.sky||group===3&&!z.sky&&z.map!==40||group===4&&!z.layer||group===5&&z.map!==40)continue;
    fast.query(at,n,id,tableAddr,v.R,v.G,v.B,topAddr,tableAddr+256,limit,north)
   }
   const spots=new Int32Array(buf,topAddr,5*count[0]);
   for(let i=0;i<spots.length;i+=5){
    const {z,s}=index[spots[i+1]];
    const x=z.r.x+(spots[i+2]+.5)*z.dx,y=z.r.y+(spots[i+3]+.5)*z.dy;
    let a=spots[i+4]*turn,best=-2,angle;
    for(let j=-1+north;j<=1-north;j++){
     const t=a+j*.122,q=score(v,z,x,y,s,t,84);
     if(q>best){best=q;angle=t}
    }
    if(best>.01)seeds.push({z,x,y,s,a:angle,q:best,method:'index',group})
   }
  }
  const ranked=[];
  const quotas=[240,80,74,75,138,52];
  for(const p of seeds.sort(rank)){
   if(quotas[p.group]<=0)continue;
   quotas[p.group]--;ranked.push(p)
  }
  return polish(v,ranked,false,true)
 }
 function recovery(v,round,p){
  // Retry in bounded stages. Continue to compare all maps after a warp.
  const stage=(round>>1)%4;
  if(stage===0){
   if(mode.hints)postMessage({hint:'ワープ地点と周辺の地形を確認中…'});
   const near=pool(v);
   for(const {z,x,y} of ways){
    for(const s of z.map===40?[52,103,85,60,178]:[60,89,178])
     near.scan(z,s,x,y,s*.26,'arrival')
   }
   const answer=near.finish();
   if(answer&&answer.q>.59)return answer;
   const range=pool(v);
   for(const {z,x,y} of landmarks){
    const scales=z.map===40?[103,52,85]:[178,89,60];
    for(const s of scales)range.scan(z,s,x,y,Math.min(.135*s,19),'sites')
   }
   const best=range.finish();
   if(best&&best.q>.57)return best
  }
  if(stage===1){
   const sizes=[52,60,85,103,178];
   const icons=v.beacons.slice(0,2);
   if(!icons.length)icons.push({x:0,y:0});
   const hit=bySymbol(v,icons,sizes);
   if(hit&&hit.q>.62)return hit;
   const rooms=pool(v);
   for(const z of stacked)for(const s of z.map===40?[52,60,85,103]:[60,72,89,178])rooms.scan(z,s,0,0,0,'room');
   const match=rooms.finish();
   if(match&&match.q>.59)return match
  }
  if(stage===2){
   const local=pool(v);
   for(const z of localRefs){
    if(z.W<=500){
     for(const s of [60,89,178])local.scan(z,s,z.ox+208,z.oy+208,Math.min(.74*s,58),'detailSpin')
    }else{
     for(const s of [60,89,178])local.scan(z,s,0,0,0,'detailSpin')
    }
   }
   const hit=local.finish();
   if(hit&&hit.q>.71)return hit
  }
  if(stage===3){
   const more=pool(v);
   for(const z of atlas){
    for(const s of (round%16<8?[70,118,152]:[51,135,205])){
     if(z.map===2&&!z.layer&&s<70)continue;
     more.scan(z,s,0,0,0,'spin')
    }
   }
   const hit=more.finish();
   if(hit&&hit.q>.61)return hit
  }
 }

 function sharpen(v,p){
  const z=detail;
  if(!p||!z||z.map!==p.z.map||p.z.layer||p.z.dx<=z.dx&&p.z!==z)return p;
  if(Math.abs(p.x-z.cx)>z.half-p.s||Math.abs(p.y-z.cy)>z.half-p.s)return p;
  const prior=score(v,p.z,p.x,p.y,p.s,p.a,1250);
  const hdFit=polish(v,[{...p,z}],true);
  if(hdFit&&hdFit.q>=.58&&hdFit.q>=prior-.004&&Math.hypot(p.x-hdFit.x,p.y-hdFit.y)<.09*p.s)return {...hdFit,method:'hd'};
  return p
 }
 function setDetail(z){detail=z}
 // Fog and moving shadows change luminance, especially on floating
 // islands. Compare two chromatic axes first, then validate on held-out
 // samples. Only keep the best fit if alternatives are spatially distinct.
 let colorRefs107=[];
 function colorIndex107(pack,refs,hi){
  const grades=new Map();
  for(const [m,l,x,y,photo] of pack.sites){
   if(l||!photo&&m!==36)continue;
   const z=m===2?hi.get([m,x,y].join()):refs.get(m+'/0');
   if(!z)continue;
   let plane=grades.get(z);
   if(!plane){
    const p=z.data;plane=new Int8Array(z.W*z.H*2);grades.set(z,plane);
    for(let i=0,j=0;i<p.length;i+=4,j+=2){
     const r=p[i],g=p[i+1],b=p[i+2];
     if(m===36&&b-r>40&&g-r>30&&r<76){plane[j]=-9;plane[j+1]=-5}
     else{plane[j]=Math.max(-91,Math.min(100,r-b));plane[j+1]=Math.max(-52,Math.min(50,g-.5*(r+b)))}
    }
   }
   colorRefs107.push({z,plane,x,y})
  }
 }
 function chroma107(v,inner,rim,prev){
  if(v.sd<10||v.n<650)return;
  const sample=buf=>{
   const out=[];
   for(let i=0;i<buf.length;i+=5){
    const r=buf[i+2],g=buf[i+3],b=buf[i+4];
    if(Math.max(r,g,b)>222||r<50&&b>154&&g>150)continue;
    out.push(buf[i],buf[i+1],Math.max(-91,Math.min(100,r-b)),Math.max(-52,Math.min(50,g-.5*(r+b))))
   }
   return new Float32Array(out)
  };
  const train=sample(v.data),inside=sample(inner),outside=sample(rim);
  if(train.length<2400||inside.length<850||outside.length<1250)return;
  function fit(p,x,y,s,a,t,n){
   const {z,plane}=p,W=z.W,H=z.H,U=(x-z.r.x)/z.dx,V=(y-z.r.y)/z.dy,c=Math.cos(a)*s,d=Math.sin(a)*s;
   const A=c/z.dx,B=d/z.dx,C=d/z.dy,D=c/z.dy;
   let e=0,h=0,f=0,g=0,l=0,m=0,k=0;
   for(let i=0;i<n*4;i+=4){
    const u=U+A*t[i]-B*t[i+1],w=V+C*t[i]+D*t[i+1];if(u<0||w<0||u>=W||w>=H)continue;
    const j=2*((u|0)+W*(w|0)),a=t[i+2],b=plane[j],a2=t[i+3],b2=plane[j+1];
    const err=Math.abs(a-b)+1.4*Math.abs(a2-b2);
    const q=err>65?.13:err>34?.45:1;
    h+=q;f+=a*q;g+=b*q;l+=a*a*q;m+=b*b*q;k+=a*b*q;e+=Math.min(err,90)
   }
   if(h<n*.69)return -2;
   const da=l-f*f/h,db=m-g*g/h;
   if(da<60*h||db<60*h)return -2;
   return (k-f*g/h)/Math.sqrt(da*db)-e/(185*n)-.85*(1-h/n)
  }
  const starts=[];
  if(prev){
   const p=colorRefs107.find(t=>t.z===prev.z);
   if(!p)return;
   for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    const x=prev.x+i*.042*prev.s,y=prev.y+j*.042*prev.s;
    for(let k=-6;k<=6;k++){
     const a=prev.a+k*.094,s=prev.s,q=fit(p,x,y,s,a,train,120);
     if(q>.3)starts.push({p,x,y,s,a,q})
    }
   }
   starts.sort(rank);if(starts.length>48)starts.length=48
  }else for(const p of colorRefs107){
   if(!validMap(p.z.map,0))continue;
   if(p.z.map===36&&(v.R<70||v.B<74||v.G<79)||p.z.map===34&&(v.B<v.R+25||v.R>118)||p.z.map===37&&(v.R<60||v.R>181)||p.z.map===7&&v.G<60)continue;
   for(const s of [87,164,178,60]){
    const step=s*.086,max=Math.ceil(54/step);
    for(let j=-max;j<=max;j++)for(let i=-max;i<=max;i++){
     const x=p.x+i*step,y=p.y+j*step;
     for(let k=0;k<(p.z.map===36?16:1);k++){
      const a=k*tau/16,q=fit(p,x,y,s,a,train,44);
      if(q>.29&&(starts.length<230||q>starts[0].q))heap(starts,{p,x,y,s,a,q},230)
     }
    }
   }
  }
  let pool=starts;
  for(const [dr,da,ds,n,keep] of [[.05,.128,.08,114,60],[.028,.062,.04,163,25],[.014,.03,.021,260,14],[.007,.014,.011,370,10]]){
   const out=[];
   for(const b of pool){
    let {p,x,y,a,s}=b,best=-2,next;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let t=-1;t<=1;t++){
     const u=x+i*dr*s,w=y+j*dr*s,r=a+da*t,q=fit(p,u,w,s,r,train,n);
     if(q>best){next={p,x:u,y:w,s,a:r,q};best=q}
    }
    if(!next)continue;
    for(let j of [-1,1]){
     const S=s*(1+j*ds),q=fit(p,next.x,next.y,S,next.a,train,n);
     if(q>next.q){next.s=S;next.q=q}
    }
    out.push(next)
   }
   pool=out.sort(rank).slice(0,keep)
  }
  for(const b of pool)b.q=fit(b.p,b.x,b.y,b.s,b.a,train,train.length/4);
  const b=pool.sort(rank)[0];if(!b||b.q<.55)return;
  const {p,x,y,s,a,q}=b,z=p.z;
  const alt=pool.find(t=>t.p.z.map!==z.map||Math.hypot(t.x-x,t.y-y)>s*.16);
  const q1=fit(p,x,y,s,a,inside,inside.length/4),q2=fit(p,x,y,s,a,outside,outside.length/4);
  const side=[];
  for(let j=0;j<8;j++)side.push(fit(p,x+s*.145*Math.cos(j*tau/8),y+s*.145*Math.sin(j*tau/8),s,a,train,480));
  side.sort((a,b)=>b-a);
  if(prev&&Math.hypot(prev.x-x,prev.y-y)>s*.175)return;
  if(q<.585||alt&&q-alt.q<.1||Math.min(q1,q2)<.48||q-side[0]<.085||q-side[3]<.165)return;
  if(q<.66&&(q-side[0]<.23||q-side[3]<.35||Math.max(q1,q2)<.58))return;
  return {x,y,z,a,s,q,method:'color107',confidence:Math.min(.86,.47+.47*q)}
 }
 // High-resolution second pass for enclosed rooms and small islands. Never
 // snap to a landmark. It supplies only the centre of a local search window.
 const patches107=[];
 function prepare107(pack,refs,hi){
  colorIndex107(pack,refs,hi);
  for(const [m,l,x,y,focus] of pack.layers){
   if(!focus)continue;
   const layer=refs.get(m+'/'+l),src=layer?.sharp107||layer;
   if(!src)continue;
   const W=176,r={x:Math.round(x)-88,y:Math.round(y)-88};
   const data=new Uint8ClampedArray(W*W*4),mask=new Uint8Array(W*W);
   for(let i=0;i<W*W;i++){
    const u=Math.floor((r.x+i%W+.5-src.r.x)/src.dx),t=Math.floor((r.y+(i/W|0)+.5-src.r.y)/src.dy);
    const j=4*(u+t*src.W),f=u>=0&&t>=0&&u<src.W&&t<src.H?src.data[j+3]/255:0;
    mask[i]=f>.42;
    for(let k=0;k<3;k++)data[i*4+k]=(f?src.data[j+k]*f:0)+(1-f)*(k===0?26:k===1?32:45);
    data[i*4+3]=255
   }
   const z={W,H:W,r,dx:1,dy:1,mask,data,map:m,layer:l};
   patches107.push({z,x,y,room:true})
  }
  for(const [m,l,x,y,photo] of pack.sites){
   const z=hi.get([m,x,y].join());
   if(z&&!l)patches107.push({z,x,y,photo})
  }
 }
 function recover107(pic,w,h,c,prev){
  if(!patches107.length)return;
  const hidden=occlusion(pic,w,h,c);
  const points=[],rim=[],inner=[],avg=[0,0,0],hue=new Float32Array(16);
  // Interleave points across the annulus. Reserve every second sample
  // for verification, independent of the position/angle search.
  for(let i=0;i<3000;i++){
   const a=i*2.39996323,r=Math.sqrt(.032+.665*((i*.754877666)%1)),x=Math.floor(c.x+c.r*r*Math.cos(a)),y=Math.floor(c.y+c.r*r*Math.sin(a));
   if(x<0||y<0||x>=w||y>=h||hidden?.[x+w*y])continue;
   const j=4*(x+w*y),R=pic[j],G=pic[j+1],B=pic[j+2];
   if(!ok(R,G,B))continue;
   const buf=i%2?(r>.56?rim:inner):points;
   buf.push((x+.5-c.x)/c.r,(y+.5-c.y)/c.r,R,G,B);
   if(buf===points){avg[0]+=R;avg[1]+=G;avg[2]+=B;hue[Math.max(0,Math.min(15,8+((R-B)>>4)))]++}
  }
  const n=points.length/5;
  if(n<710||rim.length<1800||inner.length<1300)return;
  const v={n,data:new Float32Array(points),R:avg[0]/n,G:avg[1]/n,B:avg[2]/n};
  let variance=0;
  for(let j=0;j<points.length;j+=5)variance+=(points[j+2]+2*points[j+3]+points[j+4]-v.R-2*v.G-v.B)**2;
  if(variance<n*470)return;
  v.sd=Math.sqrt(variance/n)/4;
  if(prev)return chroma107(v,inner,rim,prev);
  if(v.sd>9&&v.R+v.G+v.B>156){
   const result=chroma107(v,inner,rim);
   if(result)return result
  }
  const seeds=[],all=[];
  for(const patch of patches107){
   const {z,x,y,room,photo}=patch;
   if(!validMap(z.map,z.layer))continue;
   for(const s of room?(z.map===40?[52,60,85]:[60,89]):[60,72,86,103,145,165,181,199]){
    let R=0,G=0,B=0,n=0;const bins=new Uint16Array(16);
    for(let i=0;i<110;i++){
     const a=i*2.39996323,r=s*Math.sqrt(.035+.65*((i*.754877666)%1));
     const u=Math.floor(x+r*Math.cos(a)-z.r.x),t=Math.floor(y+r*Math.sin(a)-z.r.y);
     if(u<0||t<0||u>=z.W||t>=z.H)continue;
     const p=4*(u+t*z.W);
     R+=z.data[p];G+=z.data[p+1];B+=z.data[p+2];bins[Math.max(0,Math.min(15,8+((z.data[p]-z.data[p+2])>>4)))]++;n++
    }
    if(n<40)continue;
    const a=R/n-v.R,b=G/n-v.G,d=B/n-v.B;
    const e=Math.abs(a-b)+Math.abs(b-d)+.28*Math.abs(a+2*b+d);
    let hist=0;
    for(let j=0;j<16;j++)hist+=Math.sqrt(hue[j]/v.n*bins[j]/n);
    const cost=e+60*(1-hist);
    if(cost<92)all.push({patch,s,e:cost})
   }
  }
  all.sort((a,b)=>a.e-b.e);
  for(const {patch:{z,x,y,room,photo},s} of all.slice(0,27)){
   const step=room?3:s*.05,limit=room?4:Math.min(8,Math.ceil((photo?42:24)/step));
   for(let i=-limit;i<=limit;i++)for(let j=-limit;j<=limit;j++){
    const X=x+i*step,Y=y+j*step;
    for(let k=0;k<64;k++){
     const a=k*tau/64,q=coarse107(v,z,X,Y,s,a);
     if(q>.29&&(seeds.length<190||q>seeds[0].q))heap(seeds,{x:X,y:Y,s,z,a,q,method:'relief107'},190)
    }
   }
  }
  for(const p of seeds)p.q=score(v,p.z,p.x,p.y,p.s,p.a,240);
  const p=polish(v,seeds,false);
  if(!p)return;
  const {z,x,y,s,a,q}=p;
  const check=b=>score({n:b.length/5,data:b},z,x,y,s,a,1200);
  const confirm=check(inner),outer=check(rim);
  const core=Math.max(confirm,outer),band=Math.min(confirm,outer);
  const [corr,good,total,weight,area]=metrics89(v,z,x,y,s,a);
  const room=z.mask&&q>.89&&confirm>.83&&area>.068&&weight>.82&&corr>.78&&good>=3;
  if(!room&&(q<.56||!z.mask&&q<.66||core<.55||band<.36||corr<.59||good<4||total<6||weight<.65||area<.21))return;
  p.confidence=Math.min(.86,p.confidence);return p
 }

 function coarse107(v,z,x,y,s,a){
  const c=Math.cos(a)*s,d=Math.sin(a)*s,b=v.data,p=z.data,W=z.W;
  let f=0,g=0,l=0,m=0,t=0,err=0;
  x-=z.r.x;y-=z.r.y;
  if(x<0||y<0||x>=W||y>=z.H||z.mask&&!z.mask[(x|0)+W*(y|0)])return -2;
  for(let j=0;j<280;j+=5){
   const u=b[j],r=b[j+1],X=x+c*u-d*r,Y=y+d*u+c*r;
   if(X<0||Y<0||X>=W||Y>=z.H)return -2;
   const i=((X|0)+(Y|0)*W)*4;
   const A=b[j+2]+2*b[j+3]+b[j+4],B=p[i]+2*p[i+1]+p[i+2];
   f+=A;g+=B;l+=A*A;m+=B*B;t+=A*B;
   err+=Math.min(330,Math.abs(A-B)+Math.abs(b[j+2]-b[j+4]-p[i]+p[i+2]))
  }
  return (t-f*g/56)/Math.sqrt(Math.max(1,(l-f*f/56)*(m-g*g/56)))-err/32000
 }
 async function init(list,points,extras,hints){
  atlas=list;localRefs=extras||[];
  stacked=[];
  // Keep the real layer footprint. Some HUDs show the dimmed base map
  // through the transparent pixels around an island or a small room.
  for(const z of list){
   if(!z.layer)continue;
   const base=list.find(b=>b.map===z.map&&!b.layer);if(!base)continue;
    if(!compact)await breathe32();
   const pad=144,dx=z.map===2||Math.max(z.r.w,z.r.h)>560?2.5:1.75,dy=dx,W=Math.ceil((z.r.w+2*pad)/dx),H=Math.ceil((z.r.h+2*pad)/dy);
   const r={x:z.r.x-pad,y:z.r.y-pad},data=new Uint8ClampedArray(W*H*4),mask=new Uint8Array(W*H);
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const x=r.x+(i+.5)*dx,y=r.y+(j+.5)*dy,idx=i+j*W;
    const ux=Math.floor((x-z.r.x)/z.dx),uy=Math.floor((y-z.r.y)/z.dy);
    const bx=Math.floor((x-base.r.x)/base.dx),by=Math.floor((y-base.r.y)/base.dy);
    const a=(ux+uy*z.W)*4,b=(bx+by*base.W)*4;
    const opacity=ux>=0&&uy>=0&&ux<z.W&&uy<z.H?z.data[a+3]/255:0;
    const under=bx>=0&&by>=0&&bx<base.W&&by<base.H&&base.data[b+3]>100;
    if(opacity>.45)mask[idx]=1;
    for(let k=0;k<3;k++)data[idx*4+k]=(opacity?z.data[a+k]*opacity:0)+(1-opacity)*(under?base.data[b+k]*.27:24);
    data[idx*4+3]=255
   }
   stacked.push({W,H,r,data,mask,map:z.map,layer:z.layer,dx,dy})
  }
  const mountain=atlas.find(z=>z.map===36&&!z.layer);
  if(mountain)stacked.push(variant36(mountain));
  if(!compact){
   if(mode.hints)postMessage({hint:'基本図・階層 '+atlas.length+' 枚の索引を作成中…'});
   floors89=rebuild89();await breathe32();await setupIndex([...atlas,...stacked,...floors89])
  }else plates929.clear();
  let lookup=new Map(list.map(z=>[z.map+'/'+z.layer,z]));
  landmarks=[];
  for(const [m,l,x,y,region] of hints||[]){
   const z=lookup.get(m+'/'+l);if(z)landmarks.push({z,x,y,region})
  }
  ways=[];
  for(const [m,l,x,y,region,statue] of points||[]){
   const z=lookup.get(m+'/'+l);
   if(z)ways.push({z,x,y,region,statue})
  }
  index926();
  pairs.length=0;
  const north=ways.filter(p=>p.z.map===2&&p.region===16&&!p.z.layer);
  for(const u of north)if(u.statue)for(const b of north)if(!b.statue){
   const dx=u.x-b.x,dy=u.y-b.y,d=Math.hypot(dx,dy);
   if(d>68&&d<370)pairs.push({z:u.z,x:u.x,y:u.y,d,dx,dy})
  }
  reset()
 }
 function reset(){streak=0;trail.length=returns.length=0;proposal=confirmed=locked=null;empty=false;seq=0}
 function lost(){streak=0;
  seq=0;
  empty=true;locked=proposal=null
 }
 // Keep a small set of confirmed visual signatures, not video frames. They
 // suggest where to search; they never directly supply a player position.
 let saved=[],streak=0,lastLearn=-1e5;
 function restore(items){
  saved=[];
  for(const p of items){
   const z=atlas.find(z=>z.map===p.map&&z.layer===p.layer);
   if(z)saved.push({...p,z})
  }
 }
 function descriptor(v,z,x,y,s){
  if(!v||v.sd<9||v.featurePoor||pop(v.mask[0])+pop(v.mask2[0])<25)return;
  return {map:z.map,layer:z.layer,x:Math.round(x*10)/10,y:Math.round(y*10)/10,s:Math.round(s*10)/10,b:v.sig[0],m:v.mask[0],c:v.sig2[0],d:v.mask2[0]}
 }
 function correct(d){
  const z=atlas.find(z=>z.map===d.map&&z.layer===d.layer);
  if(!z)return {error:'選択した階層が追従範囲外です。設定で「全マップ自動 β」を選んでください。'};
  const c=d.aim||findCenter(d.pic,d.w,d.h,null,d.pad);
  const v=c&&query(d.pic,d.w,d.h,c);
  if(!descriptor(v,z,d.x,d.y,0))return {error:'地形を十分に読み取れません。範囲調整で円を合わせてから撮り直してください。'};
  const q=pool(v);
  for(const ref of [z,...stacked.filter(a=>a.map===z.map&&a.layer===z.layer)])
   for(const s of [45,52,60,70,80,89,103,120,144,162,178,199,220])
    q.scan(ref,s,d.x,d.y,Math.min(32,.27*s),'manual');
  const r=q.finish();
  const valid=r&&r.q>.66&&Math.hypot(r.x-d.x,r.y-d.y)<Math.min(25,r.s*.22);
  return {entry:descriptor(v,z,valid?r.x:d.x,valid?r.y:d.y,valid?r.s:0),verified:!!valid}
 }

 const returns=[];
 function storeScene(v,p){
  if(!v||v.featurePoor||v.sd<9||!p.z)return;
  const ref=atlas.find(z=>z.map===p.z.map&&z.layer===p.z.layer);
  if(!ref)return;
  const k=returns.findIndex(e=>e.z===ref&&Math.hypot(e.x-p.x,e.y-p.y)<p.s*.12);
  if(k>=0)returns.splice(k,1);
  returns.unshift({at:p.at,z:ref,x:p.x,y:p.y,s:p.s,b:v.sig[0],m:v.mask[0],c:v.sig2[0],d:v.mask2[0]});
  if(returns.length>160)returns.pop()
 }
 function revisit(v){
  const possible=[];
  for(const e of [...returns,...saved]){
   let best=1;
   for(let j=0;j<16;j++){
    const m=e.m&v.mask[j],n=e.d&v.mask2[j],cnt=pop(m)+pop(n);
    if(cnt<23)continue;
    const dist=pop((e.b^v.sig[j])&m)+pop((e.c^v.sig2[j])&n);
    best=Math.min(best,dist/cnt)
   }
   if(best<.215)possible.push({e,best})
  }
  if(!possible.length)return;
  const q=pool(v);
  for(const {e}of possible.sort((a,b)=>a.best-b.best).slice(0,5)){
   for(const z of [e.z,...stacked.filter(z=>z.map===e.z.map&&z.layer===e.z.layer)])
    for(const s of (e.s?[e.s,e.s*.93,e.s*1.07]:[52,60,72,85,103,122,153,178,206]))q.scan(z,s,e.x,e.y,Math.min(42,.35*s),e.map?'library':'return')
  }
  const result=q.finish();
  if(result?.q>.70)return result
 }

 function remember(t,z,pic,w,h){
  if(!t||t.reason)return;
  const a=t.angle||0,now=performance.now(),v={z,x:t.x,y:t.y,s:t.s,a,at:now,shape928:t.method==='shape928',terrace927:t.method==='terrace927',terrain926:t.method==='terrain926'||t.method==='approach30',sector117:t.method==='sector117',color107:t.method==='color107',arc84:t.method==='arc84',rim86:t.method==='rim86',moon88:t.method==='moon88'&&!z.layer,terrain89:t.method==='terrain89'};
  const dt=now-(locked?.at||0);
  if(locked&&locked.z===z&&dt>24&&dt<630&&Math.hypot(v.x-locked.x,v.y-locked.y)<v.s*.26){
   const mix=(a,b)=>b==null?a:.62*a+.38*b;
   v.vx=mix((v.x-locked.x)/dt,locked.vx);v.vy=mix((v.y-locked.y)/dt,locked.vy);
   const da=Math.atan2(Math.sin(a-locked.a),Math.cos(a-locked.a));
   if(Math.abs(da)<.68)v.va=mix(da/dt,locked.va);
  }
  v.drift31=t.method==="drift31";v.relief31=t.method==="relief31";
  if(t.confidence>=.80&&z?.data&&t.s>=45&&t.s<=244&&Number.isFinite(t.x+t.y+a))v.reuse31=true;
  locked=v;
  if(proposal&&proposal.z.map===z.map&&proposal.z.layer===z.layer&&Math.hypot(v.x-proposal.x,v.y-proposal.y)<(v.s>100?42:22)&&Math.abs(v.s-proposal.s)<25)confirmed=v;
  if(confirmed===v&&t.confidence>=.82&&streak>=1){
   const prev=trail[0];
   if(!prev||prev.z!==z||Math.hypot(prev.x-v.x,prev.y-v.y)>v.s*.19)trail.unshift(v);
   else trail[0]=v;
   if(trail.length>8)trail.pop()
  }
  if(confirmed===v&&streak>=1&&t.confidence>=.82&&t.c&&now-(returns[0]?.at??-600)>500)storeScene(query(pic,w,h,t.c),v);
  streak=confirmed===v&&t.confidence>=.85?streak+1:0;
  if(streak>=2&&t.c&&now-lastLearn>2200){
   const data=descriptor(query(pic,w,h,t.c),z,t.x,t.y,t.s);
   if(data){lastLearn=now;t.landmark=data}
  }
  proposal=v;empty=false;seq=0
 }
 const ok=(r,g,b)=>Math.max(r,g,b)<239&&Math.max(r,g,b)>30&&!(b>185&&r<72&&g>150);
 function occlusion(pic,w,h,c){
  const holes=new Uint8Array(w*h);
  const x0=Math.max(1,Math.floor(c.x-.88*c.r)),x1=Math.min(w-1,Math.ceil(c.x+.88*c.r)),
   y0=Math.max(1,Math.floor(c.y-.88*c.r)),y1=Math.min(h-1,Math.ceil(c.y+.88*c.r));
  const pad=Math.max(2,Math.round(c.r*.035));
  let n=0;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
   const p=(y*w+x)*4;
   if(pic[p]<237||pic[p+1]<237||pic[p+2]<235)continue;
   if(++n>.22*c.r*c.r)return;
   for(let v=Math.max(0,y-pad);v<=Math.min(h-1,y+pad);v++)
    holes.fill(1,v*w+Math.max(0,x-pad),v*w+Math.min(w,x+pad+1))
  }
  return holes
 }
 function query(pic,w,h,c,rim86=false){
  const hidden=occlusion(pic,w,h,c);
  if(rim86&&hidden){
   // Exclude the coloured centre and outline of a warp icon as well as its white border.
   for(const icon of symbols(pic,w,h,c)){
    if(icon.r<.005)continue;
    const u=c.x+c.r*icon.x,t=c.y+c.r*icon.y,r=c.r*.136;
    for(let j=Math.max(0,Math.floor(t-r));j<=Math.min(h-1,t+r);j++){
     const a=Math.sqrt(Math.max(0,r*r-(j-t)**2));
     hidden.fill(1,j*w+Math.max(0,Math.floor(u-a)),j*w+Math.min(w,Math.ceil(u+a)))
    }
   }
  }
  const data=[],rings=[],mark=new Uint8Array(w*h);
  let R=0,G=0,B=0,ss=0;
  for(let i=0;i<1450;i++){
   const a=i*2.39996323,r=Math.sqrt((rim86?.1225:.039)+(rim86?.542:.448)*((i*.754877666)%1)),x=Math.floor(c.x+c.r*r*Math.cos(a)),y=Math.floor(c.y+c.r*r*Math.sin(a));
   if(x<0||y<0||x>=w||y>=h)continue;
   const j=4*(x+y*w),u=pic[j],v=pic[j+1],b=pic[j+2];
   if(!ok(u,v,b)||mark[j>>2]||hidden?.[j>>2])continue;mark[j>>2]=1;
   data.push((x+.5-c.x)/c.r,(y+.5-c.y)/c.r,u,v,b);
   R+=u;G+=v;B+=b;ss+=u*u+v*v+b*b
  }
  const n=data.length/5;if(n<310)return;
  R/=n;G/=n;B/=n;
  const sd=Math.sqrt(Math.max(0,(ss/n-R*R-G*G-B*B)/3));
  if(sd<5.5)return;
  // A single pier or icon in a nearly uniform sea can match many shores.
  // Keep a local fix, but do not initialize or jump based on this signature.
  let distinct=0;
  for(let j=0;j<data.length;j+=5){
   const e=(data[j+2]-R)**2+(data[j+3]-G)**2+(data[j+4]-B)**2;
   if(e>400)distinct++
  }
  const featurePoor=distinct<.048*n;

  const mask=new Int32Array(16),sig=new Int32Array(16),mask2=new Int32Array(16),sig2=new Int32Array(16);
  for(let i=0;i<48;i++){
   const a=i*turn,r=(rim86?[.398,.594,.791]:[.285,.467,.646])[i>>4],cx=Math.floor(c.x+c.r*r*Math.cos(a)),cy=Math.floor(c.y+c.r*r*Math.sin(a));
   const v=Math.max(1,Math.round(c.r*.042));let sum=0,n=0;
   for(let y=cy-v;y<=cy+v;y++)for(let x=cx-v;x<=cx+v;x++){
    if(x<0||y<0||x>=w||y>=h)continue;
    const j=4*(x+y*w),a=pic[j],b=pic[j+1],d=pic[j+2];if(!hidden?.[j>>2]&&ok(a,b,d)){sum+=a+2*b+d;n++}
   }
   rings.push(n>v*v?sum/n:NaN)
  }
  for(let a=0;a<16;a++)for(let i=0;i<16;i++){
   const k=(i-a)&15;
   for(let h=0;h<2;h++){
    const d=rings[k+h*16]-rings[k+(h+1)*16],e=rings[16+16*h+k]-rings[16+16*h+((k+3)&15)],bit=1<<(i+16*h);
    if(Math.abs(d)>13){mask[a]|=bit;if(d>0)sig[a]|=bit}
    if(Math.abs(e)>13){mask2[a]|=bit;if(e>0)sig2[a]|=bit}
   }
  }
  return {rim86,R,G,B,sd,featurePoor,n,data:new Float32Array(data),mask,sig,mask2,sig2}
 }
 // Robust correlation on a second, dense set of terrain samples.
 function score(v,z,x,y,s,a,n){
  if(z.mask){
   const i=Math.floor((x-z.r.x)/z.dx),j=Math.floor((y-z.r.y)/z.dy);
   if(i<0||i>=z.W||!z.mask[i+j*z.W])return -2
  }
  const co=Math.cos(a)*s,si=Math.sin(a)*s,src=v.data,p=z.data,W=z.W,H=z.H;
  const u=(x-z.r.x)/z.dx,t=(y-z.r.y)/z.dy;
  const ax=co/z.dx,bx=si/z.dx,ay=si/z.dy,by=co/z.dy;
  if(fast&&z.addr){
   if(uploaded!==v){new Float32Array(fast.memory.buffer,queryAddr,v.data.length).set(v.data);uploaded=v}
   return fast.fit(queryAddr,Math.min(n,v.n),z.addr,W,H,u,t,ax,bx,ay,by,1)
  }
  let aa=0,ab=0,bb=0,ma=0,mb=0,err=0,count=0;
  n=Math.min(n,v.n);
  for(let k=0;k<n*5;k+=5){
   const i=src[k],j=src[k+1],xx=u+ax*i-bx*j,yy=t+ay*i+by*j;
   if(xx<0||yy<0||xx>=W||yy>=H)continue;
   const l=((xx|0)+W*(yy|0))*4;if(p[l+3]<90)continue;
   const A=src[k+2],B=src[k+3],C=src[k+4],D=p[l],E=p[l+1],F=p[l+2];
   const shift=Math.max(-32,Math.min(32,((A-D)+2*(B-E)+(C-F))*.25));
   const e=Math.min(Math.abs(A-D)+Math.abs(B-E)+Math.abs(C-F),Math.abs(A-D-shift)+Math.abs(B-E-shift)+Math.abs(C-F-shift)+Math.abs(shift)*1.18);
   const r=A+2*B+C,b=D+2*E+F;
   const weight=z.storm71?(e>125?.08:e>85?.35:1):e>145?.13:e>94?.45:1;
   ma+=r*weight;mb+=b*weight;aa+=r*r*weight;ab+=r*b*weight;bb+=b*b*weight;count+=weight;
   err+=Math.min(e,135)
  }
  if(count<n*.55)return -2;
  const va=aa-ma*ma/count,vb=bb-mb*mb/count;
  if(va<count*100||vb<count*100)return -2;
  return (ab-ma*mb/count)/Math.sqrt(va*vb)-err/(n*(z.storm71?410:245))-.52*(1-count/n)
 }
 function polish(v,seeds,warm,wide=false){
  let pool=seeds.sort(rank).slice(0,warm?22:wide?660:145);
  for(const [rad,da,ds,n,keep] of [[.052,.094,.055,98,wide?142:42],[.027,.05,.033,166,wide?31:14],[.014,.024,.017,320,wide?18:6],[.007,.013,.009,560,wide?7:4]]){
   const out=[];
   for(let p of pool){
    const {z,x,y,s,a}=p;
    let best=-2,b;
    for(let h=-1;h<=1;h++)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
     const u=x+i*s*rad,t=y+j*s*rad,ang=a+h*da;
     const q=score(v,z,u,t,s,ang,n);
     if(q>best){best=q;b={...p,x:u,y:t,a:ang,q}}
    }
    if(!b)continue;
    for(let l of [-1,1]){
     const sc=s*(1+ds*l),q=score(v,z,b.x,b.y,sc,b.a,n);
     if(q>best){best=q;b={...b,s:sc,q}}
    }
    if(!out.some(o=>o.z===z&&Math.abs(o.a-b.a)<.04&&Math.hypot(o.x-b.x,o.y-b.y)<s*.028&&o.q>=b.q))out.push(b)
   }
   pool=out.sort(rank).slice(0,keep)
  }
  for(const p of pool){
   p.q=score(v,p.z,p.x,p.y,p.s,p.a,1250);
   if(v.sky33)p.q=v.sky33(p)
  }
  const best=pool.sort(rank)[0];if(!best)return;
  const {q,z,x,y,s,a}=best;
  const alt=pool.find(p=>p.z.map!==z.map||p.z.layer!==z.layer||Math.hypot(p.x-x,p.y-y)>s*.19);
  const side=[];
  for(let i=0;i<8;i++){
   const X=x+.14*s*Math.cos(i*tau/8),Y=y+.14*s*Math.sin(i*tau/8),Q=score(v,z,X,Y,s,a,610);
   side.push(v.sky33?v.sky33({x:X,y:Y,s,a,q:Q}):Q)
  }
  side.sort((a,b)=>b-a);
  const sharp=q>.77&&q-(alt?.q??-1)>.085;
  if(q<(warm?.41:.48)||q-side[0]<(sharp?.032:.045)||q-side[3]<(sharp?.087:.145))return;
  const margin=q-(alt?.q??-1);
  if(margin<(warm?.05:q>.66&&q-side[3]>.19?.065:.085)){
   if(!z.mask||q<.59||margin<.02||!v.beacons||v.beacons.length<2)return;
   function aligned(p){
    const found=[];
    for(const icon of v.beacons){
     if(icon.r<.025)continue;
     const x=p.x+p.s*(icon.x*Math.cos(p.a)-icon.y*Math.sin(p.a));
     const y=p.y+p.s*(icon.y*Math.cos(p.a)+icon.x*Math.sin(p.a));
     const mark=ways.find(w=>w.z.map===p.z.map&&Math.hypot(w.x-x,w.y-y)<.078*p.s);
     if(mark&&found.every(o=>Math.hypot(o.x-mark.x,o.y-mark.y)>.16*p.s))found.push(mark)
    }
    return found.length
   }
   if(aligned(best)<2||pool.some(p=>p!==best&&p.q>q-.085&&(p.z.layer!==z.layer||p.z.map!==z.map||Math.hypot(x-p.x,y-p.y)>.19*s)&&aligned(p)>=2))return
  }
  // Prevent a sliver of foreground on a dark, nearly constant backdrop from
  // carrying a whole room match. Count the footprint in the measured crop.
  if(z.mask&&!warm&&mode.mode!=='pin'){
   const co=Math.cos(a)*s,si=Math.sin(a)*s;
   let fg=0,total=0;const sectors=new Uint16Array(4);
   for(let j=0;j<v.n*5;j+=10){
    const u=v.data[j],t=v.data[j+1],i=Math.floor((x+co*u-si*t-z.r.x)/z.dx),k=Math.floor((y+si*u+co*t-z.r.y)/z.dy);
    total++;
    if(i>=0&&k>=0&&i<z.W&&k<z.H&&z.mask[k*z.W+i]){
     fg++;sectors[(u>0?1:0)+(t>0?2:0)]++
    }
   }
   if(!(best.method==='relief107'&&q>.89&&fg>total*.068&&sectors.filter(n=>n>total*.015).length>=3)&&(fg<total*.175||sectors.filter(count=>count>total*.024).length<3))return
  }
  return {...best,isolated:margin>.099&&q-side[0]>.152&&q-side[3]>.20,confidence:Math.min(.97,.35+.7*q)}
 }
 function pop(a){
  a-=(a>>>1)&0x55555555;a=(a&0x33333333)+((a>>>2)&0x33333333);
  return (((a+(a>>>4))&0x0f0f0f0f)*0x01010101)>>>24
 }
 function heap(arr,p,N){
  if(arr.length<N){arr.push(p);if(arr.length===N)arr.sort((a,b)=>a.q-b.q);return}
  if(p.q<=arr[0].q)return;
  let j=0;
  while(2*j+1<N){let k=2*j+1;if(k+1<N&&arr[k+1].q<arr[k].q)k++;if(arr[k].q>=p.q)break;arr[j]=arr[k];j=k}
  arr[j]=p
 }
 function pool(v){
  const queue=[],mask=v.mask,mask2=v.mask2,sig=v.sig,sig2=v.sig2;
  const lum=new Int16Array(48),N=2400;
  const table=new Map();
  function scan(z,s,cx,cy,radius,method){
   let t=table.get(z.W+'/'+s+'/'+z.dx+'/'+z.dy);
   const W=z.W,H=z.H,d=z.data,dx=z.dx,dy=z.dy;
   if(!t){
    t=new Int32Array(48);
    for(let i=0;i<48;i++){
     const r=[.285,.467,.646][i>>4]*s;
     t[i]=4*(Math.round(r*Math.cos(i*turn)/dx)+W*Math.round(r*Math.sin(i*turn)/dy))
    }
    table.set(z.W+'/'+s+'/'+z.dx+'/'+z.dy,t)
   }
   const step=Math.max(1,Math.round((method==='terrain926'?.092:method==='room'?.072:method==='detailSpin'?.053:radius?.09:s<57?.18:.143)*s/dx)),edge=Math.ceil(.65*s/Math.min(dx,dy));
   const x0=radius?Math.max(edge,Math.round((cx-radius-z.r.x)/dx)):edge,y0=radius?Math.max(edge,Math.round((cy-radius-z.r.y)/dy)):edge;
   const x1=radius?Math.min(W-edge,(cx+radius-z.r.x)/dx):W-edge,y1=radius?Math.min(H-edge,(cy+radius-z.r.y)/dy):H-edge;
   for(let y=y0;y<y1;y+=step)for(let x=x0;x<x1;x+=step){
    const o=(x+W*y)*4;if(d[o+3]<100||z.mask&&!z.mask[o>>2]&&method!=='terrain926')continue;
    let R=0,G=0,B=0,lo=1024,hi=0;
    for(let i=0;i<48;i++){
     const k=o+t[i],r=d[k],g=d[k+1],b=d[k+2],l=r+2*g+b;
     lum[i]=l;lo=Math.min(l,lo);hi=Math.max(l,hi);R+=r;G+=g;B+=b
    }
    if(hi-lo<52)continue;
    const dr=R/48-v.R,dg=G/48-v.G,db=B/48-v.B,off=Math.max(-32,Math.min(32,(dr+2*dg+db)/4));
    const e=Math.min(Math.abs(dr)+Math.abs(dg)+Math.abs(db),Math.abs(dr-off)+Math.abs(dg-off)+Math.abs(db-off)+Math.abs(off)*.92);
    if(e>105)continue;
    let bits=0,bits2=0;
    for(let i=0;i<32;i++){
     if(lum[i]>lum[i+16])bits|=1<<i;
     if(lum[i+16]>lum[16+(i&16)+((i+3)&15)])bits2|=1<<i
    }
    let best=90,a=0;
    for(let j=0;j<16;j++){
     const cost=pop((bits^sig[j])&mask[j])+pop((bits2^sig2[j])&mask2[j]);
     if(cost<best){best=cost;a=j}
    }
    const q=-best-e*.114;
    if(queue.length<N||q>queue[0].q)heap(queue,{z,x:z.r.x+(x+.5)*dx,y:z.r.y+(y+.5)*dy,s,a:a*turn,q,method},N)
   }
  }
  function finish(){
   const seeds=[];
   for(const p of queue){
    let best=-2,t;
    for(let h=-1;h<=1;h++){
     const a=p.a+h*.122,q=score(v,p.z,p.x,p.y,p.s,a,69);
     if(q>best){best=q;t={...p,a,q}}
    }
    if(t)seeds.push(t)
   }
   return polish(v,seeds,false)
  }
  return {scan,finish,queue}
 }
 // White waypoint symbols only suggest transforms. A terrain fit is required.
 function symbols(pic,w,h,c){
  const m=new Uint8Array(w*h),q=new Int32Array(m.length),out=[];
  const x0=Math.max(1,Math.floor(c.x-c.r)),y0=Math.max(1,Math.floor(c.y-c.r)),x1=Math.min(w-1,c.x+c.r),y1=Math.min(h-1,c.y+c.r);
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
   const i=x+w*y,j=i*4;
   if(pic[j]>210&&pic[j+1]>220&&pic[j+2]>223)m[i]=1
  }
  for(let i=0;i<m.length;i++)if(m[i]){
   q[0]=i;m[i]=0;let n=1,x=w,y=h,u=0,v=0;
   for(let j=0;j<n;j++){
    const k=q[j],a=k%w,b=k/w|0;
    x=Math.min(x,a);u=Math.max(u,a);y=Math.min(y,b);v=Math.max(v,b);
    for(const l of [k-1,k+1,k-w,k+w])if(m[l]){m[l]=0;q[n++]=l}
   }
   const W=u-x+1,H=v-y+1,rx=(x+u+1)/2,ry=(y+v+1)/2;
   if(H<c.r*.10||H>c.r*.32||W<c.r*.075||W>H*1.14||H>W*2.2||n<W*H*.17||Math.hypot(rx-c.x,ry-c.y)>c.r*.87)continue;
   let blue=0;
   for(let j=y;j<=v;j++)for(let k=x;k<=u;k++){
    const h=4*(j*w+k);if(pic[h+2]-pic[h]>48&&pic[h+2]>150&&pic[h+1]>105)blue++
   }
   out.push({x:(rx-c.x)/c.r,y:(ry-c.y)/c.r,r:blue/(W*H)-Math.abs(W/H-.73)*.18})
  }
  return out.sort((a,b)=>b.r-a.r).slice(0,3)
 }
 function bySymbol(v,icons,sizes,snow=false){
  const seeds=[];
  for(const icon of icons)for(const s of sizes)for(let j=0;j<48;j++){
   const a=tau*j/48,co=Math.cos(a)*s,si=Math.sin(a)*s,dx=icon.x*co-icon.y*si,dy=icon.y*co+icon.x*si;
   for(const p of ways){
    if(snow&&p.region!==16&&p.z.map!==40)continue;
    const z=p.z,x=p.x-dx,y=p.y-dy,q=score(v,z,x,y,s,a,48);
    if(q>.025&&(seeds.length<360||q>seeds[0].q))heap(seeds,{z,x,y,s,a,q,method:'landmark'},360)
   }
  }
  if(seeds.length)return polish(v,seeds,false)
 }

 function around(v,p,repeat){
  const seeds=[],z=p.z,s=p.s,step=.054*s;
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
   const x=p.x+step*i,y=p.y+step*j;
   const count=Math.abs(i)+Math.abs(j)<3?96:32;for(let h=0;h<count;h++){
    const a=p.a+h*tau/count,q=score(v,z,x,y,s,a,90);
    if(q>-.08)seeds.push({z,x,y,s,a,q,method:'follow'})
   }
  }
  return polish(v,seeds,true)
 }
 const snowIcons=[[6, 9, [-0.006500000134110451, -0.008200000040233135, -0.018799999728798866, 0.06239999830722809, -0.07479999959468842, -0.009999999776482582, 0.025299999862909317, -0.07180000096559525, 0.050599999725818634, 0.010599999688565731, 0.011800000444054604, -0.0012000000569969416, 0.004699999932199717, 0.01769999973475933, 0.02239999920129776, 0.032999999821186066, -0.09719999879598618, -0.08070000261068344, 0.10480000078678131, 0.04830000177025795, -0.0071000000461936, -0.13249999284744263, 0.008799999952316284, 0.04179999977350235, 0.015300000086426735, -0.014100000262260437, 0.020600000396370888, -0.05590000003576279, -0.1289999932050705, 0.04179999977350235, 0.08479999750852585, 0.05770000070333481, 0.055399999022483826, 0.0835999995470047, 0.0729999989271164, -0.11840000003576279, -0.07890000194311142, 0.06710000336170197, 0.002899999963119626, -0.0406000018119812, -0.07829999923706055, 0.10419999808073044, 0.09539999812841415, 0.014700000174343586, -0.1137000024318695, -0.08009999990463257, -0.029400000348687172, 0.07829999923706055, 0.1006999984383583, -0.03590000048279762, -0.06710000336170197, 0.027699999511241913, -0.08009999990463257, 0.094200000166893, 0.06120000034570694, -0.09539999812841415, -0.07829999923706055, 0.03530000150203705, 0.029999999329447746, -0.07129999995231628, -0.1200999990105629, 0.04360000044107437, 0.10840000212192535, -0.1331000030040741, 0.0430000014603138, -0.031199999153614044, 0.11479999870061874, -0.10660000145435333, -0.01940000057220459, 0.05889999866485596, 0.008799999952316284, 0.0012000000569969416, 0.05649999901652336, 0.060100000351667404, -0.12600000202655792, 0.0406000018119812, 0.07599999755620956, -0.0794999971985817, 0.08420000225305557, -0.07129999995231628, -0.005900000222027302, 0.044199999421834946, 0.02889999933540821, -0.0052999998442828655, -0.008200000040233135, 0.0006000000284984708, 0.005900000222027302, 0.06069999933242798, -0.08479999750852585, 0.09130000323057175, -0.12129999697208405, 0.0877000018954277, -0.07069999724626541, 0.04529999941587448, 0.03530000150203705, -0.0406000018119812, 0.016499999910593033, -0.0017999999690800905, -0.004699999932199717, -0.0052999998442828655, 0.06239999830722809, -0.07479999959468842, 0.04479999840259552, 0.004100000020116568, 0.08659999817609787, -0.05180000141263008, 0.012400000356137753, -0.012400000356137753, 0.01119999960064888, 0.0006000000284984708, 0.0006000000284984708, -0.007699999958276749, 0.013000000268220901, -0.0071000000461936, 0.008799999952316284, 0.017100000753998756, -0.004699999932199717, 0.10779999941587448, -0.07240000367164612, 0.029999999329447746, 0.013000000268220901, 0.0017999999690800905, 0.0012000000569969416, 0.002899999963119626, 0.0012000000569969416, 0.004699999932199717, -0.0052999998442828655, 0.0, -0.013500000350177288, -0.045899998396635056, -0.05480000004172325, -0.008799999952316284, 0.05590000003576279, 0.006500000134110451, 0.002899999963119626, -0.002400000113993883, 0.0006000000284984708, -0.002899999963119626, 0.011800000444054604, 0.04360000044107437, 0.009999999776482582, 0.04179999977350235, -0.11540000140666962, -0.02889999933540821, -0.0012000000569969416, -0.024700000882148743, 0.037700001150369644, 0.050599999725818634, -0.0071000000461936, -0.016499999910593033, 0.008799999952316284, 0.050599999725818634, 0.03830000013113022, -0.018799999728798866, -0.0017999999690800905, -0.03240000084042549, -0.048900000751018524, -0.013500000350177288, -0.11249999701976776, -0.07240000367164612, 0.0, 0.06599999964237213, 0.09539999812841415, 0.025299999862909317, -0.050599999725818634, -0.09600000083446503, -0.09780000150203705, -0.07069999724626541, 0.05299999937415123, -0.05480000004172325, 0.009399999864399433, 0.11129999905824661, 0.018300000578165054, -0.052400000393390656, -0.04830000177025795, -0.0406000018119812, -0.050599999725818634, -0.04769999906420708, 0.09189999848604202, 0.12479999661445618, -0.037700001150369644, -0.02410000003874302, 0.0406000018119812, -0.1031000018119812, 0.1006999984383583, 0.0364999994635582, 0.11720000207424164, -0.026499999687075615, -0.10719999670982361, 0.06480000168085098, 0.08540000021457672, 0.10840000212192535, -0.07419999688863754, -0.03830000013113022, 0.05770000070333481, 0.02410000003874302, -0.020600000396370888, -0.1395999938249588, 0.14429999887943268, -0.002899999963119626, -0.13600000739097595, -0.08129999786615372, -0.06889999657869339, 0.14069999754428864, -0.05009999871253967, -0.04769999906420708, 0.008200000040233135, 0.02410000003874302, -0.009999999776482582, 0.06069999933242798, -0.037700001150369644, -0.06069999933242798, 0.15839999914169312, -0.11659999936819077, -0.1477999985218048, 0.08420000225305557, 0.060100000351667404, -0.08479999750852585, -0.03530000150203705, -0.012400000356137753, -0.05889999866485596, -0.014100000262260437, 0.02710000053048134, 0.017100000753998756, -0.06889999657869339, -0.0017999999690800905, 0.10840000212192535, -0.02889999933540821, 0.15960000455379486, -0.09889999777078629, -0.0364999994635582, 0.014100000262260437, 0.025299999862909317, 0.06360000371932983, -0.0017999999690800905, 0.008200000040233135, 0.03240000084042549, -0.004100000020116568, -0.0877000018954277, 0.06360000371932983, 0.09889999777078629, -0.11010000109672546, -0.025299999862909317, 0.015300000086426735, 0.03359999880194664, 0.032999999821186066, 0.0006000000284984708]], [5, 7, [-0.0031999999191612005, 0.0, 0.002400000113993883, 0.07159999758005142, -0.01590000092983246, -0.16060000658035278, -0.02459999918937683, 0.006399999838322401, 0.013500000350177288, 0.018300000578165054, -0.004800000227987766, 0.004000000189989805, 0.016699999570846558, 0.02459999918937683, -0.09220000356435776, -0.03819999843835831, 0.17489999532699585, -0.09539999812841415, -0.03819999843835831, 0.006399999838322401, 0.06120000034570694, -0.0007999999797903001, 0.004000000189989805, 0.03660000115633011, -0.0786999985575676, 0.0, 0.09619999676942825, 0.004000000189989805, 0.13199999928474426, -0.00800000037997961, -0.09300000220537186, 0.00800000037997961, 0.02459999918937683, 0.05009999871253967, -0.05719999969005585, 0.011099999770522118, 0.14069999754428864, -0.10019999742507935, -0.14710000157356262, -0.13120000064373016, 0.16060000658035278, 0.07159999758005142, -0.14069999754428864, 0.06679999828338623, -0.029400000348687172, -0.05490000173449516, 0.1518000066280365, -0.0763000026345253, -0.13199999928474426, 0.09300000220537186, -0.04050000011920929, -0.1518000066280365, 0.12720000743865967, -0.014299999922513962, -0.01590000092983246, -0.15109999477863312, 0.0754999965429306, -0.04769999906420708, -0.20829999446868896, 0.1526000052690506, 0.05640000104904175, 0.10019999742507935, -0.1581999957561493, -0.08349999785423279, 0.09619999676942825, -0.09539999812841415, -0.033399999141693115, 0.08510000258684158, -0.0746999979019165, -0.04529999941587448, -0.0031999999191612005, -0.053300000727176666, -0.02070000022649765, 0.023099999874830246, -0.11999999731779099, 0.03420000150799751, 0.023099999874830246, -0.05570000037550926, 0.08749999850988388, 0.06120000034570694, 0.12639999389648438, -0.10409999638795853, -0.04450000077486038, -0.08349999785423279, 0.053300000727176666, 0.13120000064373016, 0.03099999949336052, -0.0731000006198883, -0.05169999971985817, 0.03739999979734421, 0.048500001430511475, 0.04529999941587448, 0.058800000697374344, -0.17249999940395355, -0.01510000042617321, 0.0754999965429306, 0.03099999949336052, 0.03420000150799751, -0.1152999997138977, -0.07159999758005142, -0.04690000042319298, 0.042899999767541885, 0.01269999984651804, 0.05249999836087227, -0.010300000198185444, 0.0746999979019165, -0.0007999999797903001, 0.07079999893903732, 0.032600000500679016, -0.08590000122785568, 0.027000000700354576, -0.13040000200271606, 0.026200000196695328, 0.057999998331069946, -0.017500000074505806, 0.043699998408555984, -0.023099999874830246, 0.03420000150799751, 0.019899999722838402, -0.12960000336170197, 0.010300000198185444, 0.03420000150799751, -0.004800000227987766, -0.12399999797344208, 0.11129999905824661, 0.01269999984651804, 0.010300000198185444, 0.017500000074505806, 0.08590000122785568, -0.0778999999165535, -0.029400000348687172, 0.042899999767541885, 0.019099999219179153, 0.05169999971985817, -0.11129999905824661, -0.06279999762773514, 0.1152999997138977, -0.0007999999797903001, 0.04050000011920929, -0.010300000198185444, -0.08590000122785568, 0.04129999876022339, 0.01590000092983246, -0.02459999918937683, 0.04690000042319298, 0.05090000107884407, -0.16850000619888306, 0.014299999922513962, 0.10970000177621841, 0.10970000177621841, -0.16459999978542328, -0.007199999876320362, 0.019099999219179153, 0.008700000122189522, -0.0015999999595806003, -0.01269999984651804, 0.02539999969303608, 0.05009999871253967, -0.14790000021457672, 0.10260000079870224, -0.1160999983549118, -0.023900000378489494, 0.05090000107884407, 0.0007999999797903001, 0.0015999999595806003]], [6, 9, [-0.018200000748038292, 0.018200000748038292, 0.007899999618530273, 0.04800000041723251, -0.060100000351667404, -0.05829999968409538, -0.08860000222921371, -0.03889999911189079, 0.0746999979019165, -0.011500000022351742, -0.002400000113993883, -0.002400000113993883, 0.0, 0.024299999698996544, 0.009700000286102295, 0.015200000256299973, -0.08619999885559082, -0.0674000009894371, 0.13289999961853027, 0.10019999742507935, -0.10930000245571136, -0.021900000050663948, 0.023099999874830246, 0.02370000071823597, -0.002400000113993883, -0.00419999985024333, 0.036400001496076584, -0.007300000172108412, -0.09709999710321426, -0.052799999713897705, 0.03220000118017197, 0.06069999933242798, 0.06310000270605087, 0.051600001752376556, -0.09650000184774399, -0.10019999742507935, 0.052799999713897705, 0.0017999999690800905, -0.004900000058114529, -0.03579999879002571, -0.0940999984741211, 0.031599998474121094, 0.12870000302791595, 0.06430000066757202, -0.04010000079870224, -0.018799999728798866, 0.10320000350475311, 0.0940999984741211, 0.026100000366568565, -0.13230000436306, 0.019999999552965164, 0.0017999999690800905, -0.10499999672174454, 0.11469999700784683, 0.11959999799728394, -0.10379999876022339, -0.06679999828338623, -0.04800000041723251, -0.05460000038146973, -0.10440000146627426, 0.006099999882280827, 0.11720000207424164, 0.023099999874830246, -0.049800001084804535, 0.011500000022351742, 0.024900000542402267, 0.0917000025510788, -0.12439999729394913, -0.010900000110268593, 0.042500000447034836, 0.02850000001490116, 0.02850000001490116, 0.049800001084804535, -0.06499999761581421, -0.023099999874830246, 0.11289999634027481, -0.10620000213384628, 0.007300000172108412, 0.14810000360012054, -0.12020000070333481, 0.0006000000284984708, 0.06129999831318855, -0.005499999970197678, -0.002400000113993883, -0.0006000000284984708, 0.005499999970197678, 0.02669999934732914, -0.07829999923706055, 0.0917000025510788, 0.033399999141693115, -0.0674000009894371, 0.043699998408555984, -0.05889999866485596, 0.07410000264644623, 0.0017999999690800905, 0.0, 0.0, 0.0017999999690800905, 0.007300000172108412, 0.00419999985024333, 0.03759999945759773, -0.06560000032186508, 0.0722000002861023, -0.04800000041723251, 0.05770000070333481, -0.020600000396370888, 0.023099999874830246, 0.002400000113993883, 0.0006000000284984708, 0.0, 0.0017999999690800905, 0.00419999985024333, -0.005499999970197678, 0.015200000256299973, -0.02969999983906746, 0.0066999997943639755, -0.050999999046325684, 0.05770000070333481, -0.0551999993622303, 0.05339999869465828, -0.009700000286102295, 0.0006000000284984708, -0.0012000000569969416, -0.0006000000284984708, -0.002400000113993883, 0.017000000923871994, 0.023099999874830246, -0.0066999997943639755, 0.027899999171495438, -0.04670000076293945, 0.017000000923871994, -0.04740000143647194, 0.03889999911189079, -0.003599999938160181, 0.0, 0.0, 0.0, -0.006099999882280827, 0.03579999879002571, -0.002400000113993883, 0.009100000374019146, -0.009100000374019146, -0.021199999377131462, 0.017000000923871994, 0.018799999728798866, 0.03220000118017197, 0.03889999911189079, -0.008500000461935997, -0.008500000461935997, -0.004900000058114529, -0.006099999882280827, 0.051600001752376556, 0.020600000396370888, 0.04610000178217888, -0.04309999942779541, -0.02370000071823597, -0.05649999901652336, -0.10260000079870224, -0.061900001019239426, -0.018799999728798866, 0.07100000232458115, 0.05460000038146973, 0.04740000143647194, 0.08070000261068344, -0.02969999983906746, -0.11720000207424164, -0.12080000340938568, 0.005499999970197678, 0.03889999911189079, -0.04129999876022339, 0.10019999742507935, 0.02669999934732914, -0.0722000002861023, -0.04190000146627426, 0.03519999980926514, -0.011500000022351742, -0.12080000340938568, 0.009100000374019146, 0.06920000165700912, 0.06430000066757202, -0.09049999713897705, 0.03280000016093254, -0.11169999837875366, 0.027300000190734863, 0.09229999780654907, 0.08860000222921371, 0.03280000016093254, -0.14869999885559082, -0.08619999885559082, 0.12020000070333481, 0.07649999856948853, 0.12439999729394913, -0.0820000022649765, -0.007899999618530273, 0.009700000286102295, 0.05649999901652336, -0.13050000369548798, 0.009100000374019146, 0.10679999738931656, 0.010300000198185444, -0.07100000232458115, -0.07649999856948853, 0.00419999985024333, 0.12870000302791595, -0.07349999994039536, -0.033399999141693115, 0.024900000542402267, 0.0, 0.03280000016093254, 0.024900000542402267, -0.10679999738931656, 0.12139999866485596, -0.02669999934732914, -0.17730000615119934, -0.09960000216960907, 0.08739999681711197, 0.0066999997943639755, -0.0989999994635582, -0.00419999985024333, 0.01640000008046627, -0.007300000172108412, 0.010300000198185444, 0.004900000058114529, -0.0066999997943639755, -0.08560000360012054, 0.1662999987602234, -0.08380000293254852, 0.08259999752044678, 0.11110000312328339, -0.11779999732971191, 0.01640000008046627, -0.0017999999690800905, 0.029100000858306885, -0.023099999874830246, 0.0017999999690800905, -0.003000000026077032, 0.04010000079870224, -0.05950000137090683, -0.0843999981880188, 0.20029999315738678, 0.09229999780654907, -0.11840000003576279, -0.04190000146627426, 0.04309999942779541, 0.01269999984651804, 0.014600000344216824, 0.0]], [5, 7, [-0.010200000368058681, 0.007400000002235174, 0.05119999870657921, -0.07450000196695328, -0.12200000137090683, -0.03629999980330467, -0.06889999657869339, -0.01860000006854534, 0.01860000006854534, -0.00279999990016222, -0.01119999960064888, 0.0, -0.01489999983459711, 0.010200000368058681, -0.031700000166893005, -0.05310000106692314, 0.05959999933838844, -0.11169999837875366, -0.04749999940395355, 0.025100000202655792, -0.026100000366568565, 0.01209999993443489, 0.0008999999845400453, 0.04749999940395355, -0.1200999990105629, -0.027899999171495438, 0.1639000028371811, 0.08470000326633453, 0.15729999542236328, -0.06239999830722809, -0.02329999953508377, 0.03629999980330467, -0.025100000202655792, 0.049300000071525574, -0.0949999988079071, 0.019600000232458115, 0.1274999976158142, -0.03720000013709068, -0.14429999887943268, -0.03629999980330467, 0.1014999970793724, -0.08380000293254852, 0.022299999371170998, 0.01769999973475933, -0.09780000150203705, -0.00930000003427267, 0.13779999315738678, -0.07540000230073929, -0.15549999475479126, 0.10429999977350235, -0.11919999867677689, -0.010200000368058681, 0.16760000586509705, -0.13689999282360077, 0.01860000006854534, -0.08839999884366989, 0.1080000028014183, 0.0008999999845400453, -0.1703999936580658, 0.10610000044107437, 0.08190000057220459, 0.020500000566244125, -0.11640000343322754, 0.03539999946951866, 0.060499999672174454, -0.13689999282360077, -0.06700000166893005, 0.1703999936580658, -0.1648000031709671, -0.032600000500679016, 0.04470000043511391, -0.04560000076889992, 0.01769999973475933, -0.08290000259876251, -0.060499999672174454, 0.0949999988079071, -0.05209999904036522, -0.03629999980330467, 0.05869999900460243, 0.019600000232458115, 0.06520000100135803, -0.12479999661445618, -0.00930000003427267, -0.0697999969124794, 0.08190000057220459, -0.02979999966919422, 0.09120000153779984, -0.049300000071525574, -0.08569999784231186, 0.10890000313520432, 0.03629999980330467, 0.09589999914169312, -0.014000000432133675, -0.1657000035047531, 0.0008999999845400453, 0.05590000003576279, 0.08290000259876251, 0.08659999817609787, -0.1014999970793724, -0.08100000023841858, -0.01769999973475933, 0.06889999657869339, 0.007400000002235174, 0.04280000180006027, -0.032600000500679016, 0.08659999817609787, 0.00930000003427267, 0.08290000259876251, -0.032600000500679016, -0.08290000259876251, -0.030700000002980232, -0.08190000057220459, 0.08100000023841858, 0.00930000003427267, 0.01119999960064888, 0.05119999870657921, -0.03909999877214432, 0.07169999927282333, 0.061400000005960464, -0.1274999976158142, -0.013000000268220901, 0.06800000369548798, -0.13779999315738678, -0.049300000071525574, 0.12290000170469284, 0.0019000000320374966, -0.004699999932199717, 0.025100000202655792, 0.06239999830722809, -0.10610000044107437, -0.02979999966919422, 0.043800000101327896, 0.00930000003427267, 0.07349999994039536, -0.19269999861717224, 0.01489999983459711, 0.0697999969124794, 0.01119999960064888, 0.1071000024676323, -0.05400000140070915, -0.05959999933838844, 0.02419999986886978, 0.00930000003427267, -0.00279999990016222, 0.05770000070333481, -0.032600000500679016, -0.1265999972820282, 0.08100000023841858, 0.09030000120401382, 0.04470000043511391, -0.1451999992132187, 0.0019000000320374966, 0.031700000166893005, -0.004699999932199717, -0.00279999990016222, -0.00279999990016222, 0.08749999850988388, -0.1071000024676323, -0.025100000202655792, 0.1395999938249588, -0.17499999701976776, -0.00930000003427267, 0.02329999953508377, 0.00559999980032444, -0.0019000000320374966]]];
 function landmarkPair(pic,w,h,c,v){
  if(!c.pad||v.R<105||v.G<145||v.B<158||v.B-v.R<18||c.r<42)return;
  const unit=c.r/58.66;
  const K=64,D=129,T=new Float32Array(D*D),L=new Float32Array(D*D);
  for(let j=0;j<D;j++)for(let i=0;i<D;i++){
   const x=Math.round(c.x-.5+(i-K)*unit),y=Math.round(c.y-.5+(j-K)*unit),a=4*(x+w*y);
   if(x>=0&&y>=0&&x<w&&y<h)L[j*D+i]=(pic[a]+2*pic[a+1]+pic[a+2])*.25
  }
  for(let i=D+1;i<L.length-D-1;i++)T[i]=L[i]-(L[i-1]+L[i+1]+L[i-D]+L[i+D])*.25;
  const icons=[];
  for(const [hw,hh,t]of snowIcons){
   let best=.45,p;
   for(let y=hh+1;y<D-hh-1;y++)for(let x=hw+1;x<D-hw-1;x++){
    if((x-K)**2+(y-K)**2>54*54)continue;
    const index=y*D+x;
    if(L[index]<100)continue;
    let n=0,b=0,k=0;
    for(let j=-hh;j<=hh;j++)for(let a=index+j*D-hw,end=a+2*hw;a<=end;a++){
     const f=T[a];n+=f*f;b+=f*t[k++]
    }
    const q=b/Math.sqrt(n);
    if(q>best){best=q;p={x:(x-K)/58.66,y:(y-K)/58.66,q}}
   }
   if(p)icons.push({...p,statue:hw===6})
  }
  if(icons.length<2)return;
  const masked=pic.slice();
  for(const i of icons){
   const x=c.x+i.x*c.r,y=c.y+i.y*c.r;
   for(let j=-Math.ceil(c.r*.21);j<=Math.ceil(c.r*.21);j++)for(let a=-Math.ceil(c.r*.15);a<=Math.ceil(c.r*.15);a++){
    const off=4*((Math.floor(y)+j)*w+Math.floor(x)+a);masked[off]=masked[off+1]=masked[off+2]=0
   }
  }
  v=query(masked,w,h,c);if(!v)return;
  let seeds=[];
  for(const u of icons)for(const b of icons){
   const dx=u.x-b.x,dy=u.y-b.y,d2=dx*dx+dy*dy;
   if(!u.statue||b.statue||d2<.28||u.q+b.q<1.08)continue;
   for(const f of pairs){
    const s=f.d/Math.sqrt(d2);if(s<140||s>198)continue;
    const a=Math.atan2(f.dy*dx-f.dx*dy,f.dx*dx+f.dy*dy),co=s*Math.cos(a),si=s*Math.sin(a);
    const x=f.x-u.x*co+u.y*si,y=f.y-u.x*si-u.y*co;
    const q=score(v,f.z,x,y,s,a,450);
    if(q>.13)for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let r=-1;r<=1;r++){const X=x+i*5,Y=y+j*5,A=a+r*.06,Q=score(v,f.z,X,Y,s,A,300);if(Q>.20)seeds.push({x:X,y:Y,z:f.z,s,a:A,q:Q,method:'pair',u,b,f})}
   }
  }
  if(!seeds.length)return;
  const best=polish(v,seeds.sort(rank).slice(0,128),false);
  if(!best||best.q<.50)return;
  const {x,y,a,s,f,u,b}=best;
  const residual=(icon,U,V)=>Math.hypot(x+s*(icon.x*Math.cos(a)-icon.y*Math.sin(a))-U,y+s*(icon.x*Math.sin(a)+icon.y*Math.cos(a))-V);
  if(residual(u,f.x,f.y)>s*.095||residual(b,f.x-f.dx,f.y-f.dy)>s*.095)return;
  return {...best,confidence:Math.min(.79,best.confidence)}
 }
 // Rescue only a failed fit. Require independent detail in separated arcs so a
 // single icon, narrow line, or uniformly coloured coast cannot force a fix.
 function rimSearch86(pic,w,h,c){
  if(!rimBank.length||c.r<34)return;
  const v=query(pic,w,h,c,true);
  if(!v||v.featurePoor||v.n<530||v.sd<7)return;
  const sectors=new Uint16Array(8);
  for(let j=0;j<v.data.length;j+=5){
   const a=v.data;
   if((a[j+2]-v.R)**2+(a[j+3]-v.G)**2+(a[j+4]-v.B)**2>540)
    sectors[Math.floor(Math.atan2(a[j+1],a[j])*4/Math.PI+8)&7]++
  }
  if(sectors.filter(n=>n>=8).length<3)return;
  const p=shortlist(v,pic,w,h,c,false,rimBank);
  if(!p||!p.isolated||p.q<.625||!validMap(p.z.map,p.z.layer))return;
  const inner=query(pic,w,h,c);
  if(inner&&!inner.featurePoor&&score(inner,p.z,p.x,p.y,p.s,p.a,1250)<.34)return;
  p.method='rim86';p.confidence=Math.min(.89,.35+.7*p.q);
  return p
 }

 // Frostmoon. The moving light paths cross the same island in different
 // places on the chart and HUD. Verify stable local contrast independently.
 let lunar88=[];
 function prepare88(z,add){
  lunar88=[];
  if(!z)return;
  const mark=bank.length,seen=new Set();
  for(const t of [...ways,...landmarks]){
   if(t.z!==z)continue;
   const k=Math.round(t.x/54)+'/'+Math.round(t.y/54);if(seen.has(k))continue;
   seen.add(k);
   add(z,t.x,t.y,[85,103],90,.060)
  }
  lunar88=bank.splice(mark)
 }
 function moon88(pic,w,h,c,v){
  if(!lunar88.length||v.n<530||c.r<32||c.x<c.r*.91||c.y<c.r*.91||c.x+c.r*.91>=w||c.y+c.r*.91>=h)return;
  const blue=v.B>v.R+11&&v.B>v.G&&v.R<166;
  const rust=v.R>v.B+12&&v.R>v.G+14&&v.G>76;
  let ice=0,orange=0,slate=0;
  for(let i=2;i<v.data.length;i+=10){
   const r=v.data[i],g=v.data[i+1],b=v.data[i+2];
   if(b-r>48&&g>120&&b>g+5)ice++;
   if(r>143&&r-b>57&&r-g>28&&g>69)orange++;
   if(b-r>13&&b-r<54&&b>g+6&&r>60&&r<151)slate++
  }
  if(!(mode.map===40||locked?.z.map===40||ice>25&&(orange>15||slate>35)||blue&&(ice>45||slate>150)||rust&&orange>190))return;
  const ring=query(pic,w,h,c,true);if(!ring||ring.n<510)return;
  const z=lunar88[0].z,W=z.W,H=z.H,img=z.data;
  const data=[],ss=ring.data;
  let lum=0,sq=0;
  for(let k=0;k<ss.length;k+=5){
   const u=ss[k],t=ss[k+1],a=ss[k+2],b=ss[k+3],d=ss[k+4];
   if(d>182&&b>148&&d-a>44||Math.max(a,b,d)>230)continue;
   const l=a+2*b+d;lum+=l;sq+=l*l;
   data.push(u,t,l,a-d)
  }
  const n=data.length/4;if(n<465||sq/n-(lum/n)**2<680)return;
  const src=new Float32Array(data);
  // Local illumination differs in the field of view. Limit the effect
  // of unmatched glow and HUD edges on both sides, not just in the frame.

  const deriv=new Float32Array(2*n);
  const norm=a=>a/(Math.abs(a)+72);
  const L=(d,k)=>d[k]+d[k+1]*2+d[k+2];
  for(let i=0;i<n;i++){
   const cen=4*(Math.floor(c.x+c.r*src[i*4])+w*Math.floor(c.y+c.r*src[4*i+1]));
   const step=4*Math.round(.060*c.r);
   deriv[2*i]=norm(L(pic,cen+step)-L(pic,cen-step));
   deriv[2*i+1]=norm(L(pic,cen+w*step)-L(pic,cen-w*step))
  }
  function fit(x,y,s,a,cap){
   const co=Math.cos(a)*s,si=Math.sin(a)*s;
   const dx=Math.round(.060*co),dy=Math.round(.060*si);
   const di=4*(dx+W*dy),dj=4*(dx*W-dy);
   let total=0,sum=0,ab=0,aa=0,bb=0;
   cap=Math.min(cap,n);
   for(let k=0;k<cap*4;k+=4){
    const u=src[k],t=src[k+1],i=(x+co*u-si*t)|0,j=(y+si*u+co*t)|0;
    if(i<4||j<4||i>=W-4||j>=H-4)continue;
    const p=4*(i+j*W),r=img[p],g=img[p+1],b=img[p+2];
    if(!img[p+3]||b>182&&g>148&&b-r>44)continue;
    const diff=Math.abs((r+g*2+b)-src[k+2])+.86*Math.abs((r-b)-src[k+3]);
    const d=norm(L(img,p+di)-L(img,p-di)),e=norm(L(img,p+dj)-L(img,p-dj));
    const a1=deriv[k>>1],a2=deriv[(k>>1)+1];
    aa+=a1*a1+a2*a2;bb+=d*d+e*e;ab+=a1*d+a2*e;
    sum+=1/(1+diff*diff/3500);total++
   }
   return total<cap*.60?0:.48*sum/(total*.7+cap*.3)+.52*ab/Math.sqrt((aa+1)*(bb+1))
  }
  const seeds=[];
  function test(x,y,s,a){
   const q=fit(x,y,s,a,64);
   if(q>.238&&(seeds.length<84||q>seeds[0].q))heap(seeds,{x,y,s,a,q},84)
  }
  if(locked?.z===z&&!seq&&!empty&&performance.now()-locked.at<1180){
   const x=(locked.x-z.r.x)/z.dx,y=(locked.y-z.r.y)/z.dy,s=locked.s/z.dx;
   for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let r=-3;r<=3;r++)
    test(x+i*.05*s,y+j*.05*s,s,locked.a+r*.103)
  }
  if(!seeds.some(t=>t.q>.445)){
  const queue=[];
  for(const {data:b,s} of lunar88){
   for(let i=0;i<b.length;i+=4){
    const color=b[i+2],r=(color&255)-v.R,d=(color>>16)-v.B,g=((color>>8)&255)-v.G;
    const e=Math.abs(r-g)+Math.abs(d-g)+.32*Math.abs(g);
    if(e>95)continue;
    const f=b[i],k=b[i+1];let best=65,j=0;
    for(let h=0;h<16;h++){
     const t=pop((v.sig[h]^f)&v.mask[h])+pop((v.sig2[h]^k)&v.mask2[h]);
     if(t<best){best=t;j=h}
    }
    const q=-best-e*.058;
    if(queue.length<950||q>queue[0].q)heap(queue,{x:b[i+3]%W+.5,y:(b[i+3]/W|0)+.5,s:s/z.dx,a:j*turn,q},950)
   }
  }
  for(const {x,y,s,a} of queue)for(const u of [-.14,0,.14])test(x,y,s,a+u);
  for(const icon of [{x:0,y:0},...symbols(pic,w,h,c).filter(t=>t.r>.002)]){
   for(const t of ways){
    if(t.z!==z)continue;
    for(const size of [85,103]){
     const s=size/z.dx,x=(t.x-z.r.x)/z.dx,y=(t.y-z.r.y)/z.dy;
     for(let j=0;j<48;j++){
      const a=j*tau/48;
      test(x-s*(icon.x*Math.cos(a)-icon.y*Math.sin(a)),y-s*(icon.x*Math.sin(a)+icon.y*Math.cos(a)),s,a)
     }
    }
   }
  }
  for(const {data:b,s} of lunar88)for(let i=0;i<b.length;i+=4){
    const rgb=b[i+2];
    if(Math.abs((rgb&255)-v.R)+Math.abs((rgb>>16)-v.B)>84)continue;
    if(pop((b[i]^v.sig[0])&v.mask[0])+pop((b[i+1]^v.sig2[0])&v.mask2[0])>26)continue;
    test(b[i+3]%W+.5,(b[i+3]/W|0)+.5,s/z.dx,0)
  }
  }
  if(!seeds.length)return;
  let pool=seeds.sort(rank);
  for(const [dd,da,ds,lim,keep] of [[.044,.079,.044,110,36],[.024,.042,.024,184,15],[.012,.021,.012,405,10],[.006,.011,.006,840,7]]){
   const out=[];
   for(const p of pool){
    const {x,y,s,a}=p;
    let b={...p,q:0};
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++){
     const xx=x+i*dd*s,yy=y+j*dd*s,ang=a+l*da;
     const q=fit(xx,yy,s,ang,lim);
     if(q>b.q)b={x:xx,y:yy,s,a:ang,q}
    }
    for(const t of [-ds,ds]){
     const q=fit(b.x,b.y,s*(1+t),b.a,lim);
     if(q>b.q)b={...b,s:s*(1+t),q}
    }
    out.push(b)
   }
   pool=[];
   for(const b of out.sort(rank)){
    if(!pool.some(p=>Math.hypot(p.x-b.x,p.y-b.y)<dd*b.s*1.64&&Math.abs(Math.sin(.5*(p.a-b.a)))<da))pool.push(b);
    if(pool.length>=keep)break
   }
  }
  const {x,y,s,a}=pool[0],q=fit(x,y,s,a,n);
  const alt=pool.find(p=>Math.hypot(x-p.x,y-p.y)>s*.15);
  const sides=Array.from({length:12},(_,i)=>fit(x+.122*s*Math.cos(i*tau/12),y+.122*s*Math.sin(i*tau/12),s,a,620)).sort((a,b)=>b-a);
  const X=z.r.x+x*z.dx,Y=z.r.y+y*z.dy;
  const ref=score(v,z,X,Y,s*z.dx,a,1200);
  const gap=q-(alt?.q||0);
  // Independent directional detail matches on small patches.
  let count=0,aa=0,bb=0,ab=0;
  const sectors=new Uint16Array(8);
  const co=Math.cos(a)*s,si=Math.sin(a)*s;
  for(let k=0;k<n*4;k+=4){
   const u=src[k],t=src[k+1],i=(x+co*u-si*t)|0,j=(y+si*u+co*t)|0;
   if(i<3||j<3||i>=W-3||j>=H-3)continue;
   const p=4*(i+j*W),cx=Math.floor(c.x+c.r*u),cy=Math.floor(c.y+c.r*t);
   for(const axis of [0,1]){
    const step=axis?W:1,dd=axis?si:co,ee=axis?co:-si;
    const dx=Math.round(2*dd*c.r/(s*s)),dy=Math.round(2*ee*c.r/(s*s));
    if(cx<Math.abs(dx)||cy<Math.abs(dy)||cx+Math.abs(dx)>=w||cy+Math.abs(dy)>=h)continue;
    const off=4*(dx+dy*w),cen=4*(cx+w*cy);
    const L=(d,k)=>d[k]+d[k+1]*2+d[k+2];
    const A=L(pic,cen+off)-L(pic,cen-off),B=L(img,p+8*step)-L(img,p-8*step);
    const r=A/(70+Math.abs(A)),b=B/(70+Math.abs(B));
    aa+=r*r;bb+=b*b;ab+=r*b;count++;
    if(r*b>.083)sectors[Math.floor(Math.atan2(t,u)*4/Math.PI+8)&7]++
   }
  }
  const corr=ab/Math.sqrt(aa*bb),spans=sectors.filter(t=>t>=5).length;

  const stable=q>.415&&gap>.065&&q-sides[0]>.102&&q-sides[4]>.145&&corr>.325&&spans>=5&&
   (ref>.095||ref>0&&q>.49&&corr>.435&&gap>.14&&q-sides[0]>.20);
  // A waypoint covered by the marker may support (never replace) an
  // independently localized, two-tone terrain peak. No coordinate snapping.
  const overlap=!stable&&ice>16&&orange>16&&q>.35&&gap>.07&&q-sides[0]>.14&&q-sides[4]>.185&&
   ref>.34&&corr>.315&&spans>=7&&ways.some(t=>t.z===z&&Math.hypot(X-t.x,Y-t.y)<.115*s*z.dx);
  if(!stable&&!overlap)return;
  return {z,x:X,y:Y,s:s*z.dx,a,q,method:'moon88',confidence:overlap?.76:Math.min(.91,.643+.39*corr)}
 }
 // Independently index the opaque footprints of Frostmoon floors. A
 // dimmed underlying map and an empty backdrop occur in different rooms.
 let floorBank88=[];
 function floors88(add){
  const start=bank.length;
  for(const z of stacked){
   if(z.map!==40||!z.mask)continue;
   const data=z.data.slice();
   for(let i=0;i<z.mask.length;i++)if(!z.mask[i]){
    data[i*4]=27;data[i*4+1]=34;data[i*4+2]=46
   }
   const flat={...z,data,addr:0};
   const x=z.r.x+z.W*z.dx*.5,y=z.r.y+z.H*z.dy*.5;
   const radius=Math.max(z.W*z.dx,z.H*z.dy)/2-134;
   add(flat,x,y,[52],radius,.072)
  }
  floorBank88=bank.splice(start)
 }
 function floor88(pic,w,h,c,v){
  if(!floorBank88.length||v.n<560||v.featurePoor||v.sd<11)return;
  const p=shortlist(v,pic,w,h,c,false,floorBank88);
  if(!p||!p.isolated||p.q<.725)return;
  const ring=query(pic,w,h,c,true);
  if(!ring||score(ring,p.z,p.x,p.y,p.s,p.a,1000)<.5)return;
  p.method='moon88';return p
 }

 let floors89=null;
 function rebuild89(){
  const base=atlas.find(z=>z.map===40&&!z.layer),layers=atlas.filter(z=>z.map===40&&z.layer);
  const out=[];
  function source(z,x,y){
   if(!z)return -1;
   const i=Math.floor((x-z.r.x)/z.dx),j=Math.floor((y-z.r.y)/z.dy);
   return i>=0&&j>=0&&i<z.W&&j<z.H?4*(i+j*z.W):-1
  }
  if(!base)return [];
  for(const z of layers){
   const under=layers.find(d=>d.layer===({300:299,314:313,308:307})[z.layer]);
   const pad=68,W=z.W+pad*2,H=z.H+pad*2;
   const r={x:z.r.x-pad*z.dx,y:z.r.y-pad*z.dy};
   const data=new Uint8ClampedArray(W*H*4),mask=new Uint8Array(W*H);
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const x=r.x+(i+.5)*z.dx,y=r.y+(j+.5)*z.dy,idx=i+j*W;
    const a=source(z,x,y),b=source(base,x,y),d=source(under,x,y);
    const fg=a<0?0:z.data[a+3]/255,mid=d<0?0:under.data[d+3]/255;
    if(fg>.31)mask[idx]=1;
    for(let k=0;k<3;k++){
     const lower=mid?under.data[d+k]:0;
     const surface=b<0?18:base.data[b+k];
     const bg=mid*lower*.43+(1-mid)*surface*(z.layer===314?.49:.32);
     data[idx*4+k]=(fg?z.data[a+k]*fg:0)+bg*(1-fg)
    }
    data[4*idx+3]=255
   }
   out.push({map:40,layer:z.layer,r,W,H,dx:z.dx,dy:z.dy,data,mask})
  }
  return out
 }
 function metrics89(v,z,x,y,s,a){
  const src=v.data,p=z.data,W=z.W,H=z.H,co=Math.cos(a)*s,si=Math.sin(a)*s;
  const L=i=>p[i]+2*p[i+1]+p[i+2];
  const bin=new Float64Array(8*8);
  let area=0,total=0,err=0;
  for(let j=0;j<src.length;j+=5){
   const u=src[j],t=src[j+1],i=Math.floor((x+co*u-si*t-z.r.x)/z.dx),h=Math.floor((y+si*u+co*t-z.r.y)/z.dy);
   if(i<2||h<2||i>=W-2||h>=H-2)continue;
   const r=src[j+2],g=src[j+3],b=src[j+4],k=4*(i+W*h);
   if(!p[k+3])continue;
   total++;if(!z.mask||z.mask[k>>2])area++;
   const glow=(r,g,b)=>!(v.G>150&&v.sd<27)&&b>181&&g>151&&b-r>35;
   if(glow(r,g,b)||glow(p[k],p[k+1],p[k+2]))continue;
   const sector=8*(Math.floor(Math.atan2(t,u)*4/Math.PI+8)&7);
   const A=r+2*g+b,B=L(k),d=Math.abs(A-B)*.25,f=Math.abs((r-b)-(p[k]-p[k+2]));
   const weight=1/(1+(d*d+f*f)/2300);
   bin[sector]+=weight;
   bin[sector+1]+=weight*A;bin[sector+2]+=weight*B;
   bin[sector+3]+=weight*A*A;bin[sector+4]+=weight*B*B;bin[sector+5]+=weight*A*B;
   bin[sector+6]++;err+=weight
  }
  let A=0,B=0,C=0,pos=0,good=0;
  for(let j=0;j<64;j+=8){
   const m=bin[j];if(m<16)continue;
   const x=bin[j+3]-bin[j+1]**2/m,y=bin[j+4]-bin[j+2]**2/m,r=bin[j+5]-bin[j+1]*bin[j+2]/m;
   A+=x;B+=y;C+=r;good++;
   if(r>.4*Math.sqrt(x*y))pos++
  }
  return [C/(Math.sqrt(A*B)||1),pos,good,err/total,area/total]
 }
 // A moving edge can dominate global brightness. Refit the visible sectors
 // and require a common peak in both radial bands, away from the HUD centre.
 function sectors89(v,ring,z,spots){
  if(!z||v.B<v.R+18||v.B<135||v.B>200||v.G>175||v.R<75||v.sd>46)return;
  const pool=[];
  for(const t of spots){
   if(t.z!==z)continue;
   for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    const x=t.x+5*i,y=t.y+5*j;
    if(score(v,z,x,y,103,0,180)<.23)continue;
    const [a,m,,w]=metrics89(v,z,x,y,103,0);
    if(a<.28||m<2||w<.28)continue;
    const [b,n]=metrics89(ring,z,x,y,103,0);
    const q=(a+b)/2+.02*(m+n);
    if(q>.42)pool.push({x,y,z,s:103,a:0,q})
   }
  }
  const out=[];
  for(let p of pool.sort(rank).slice(0,6)){
   for(const scale of [.026,.012]){
    let best={q:0};
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
     const x=p.x+scale*i*p.s,y=p.y+scale*j*p.s,s=p.s*(1+scale*k);
     const [d,m]=metrics89(v,z,x,y,s,0),[e,n]=metrics89(ring,z,x,y,s,0);
     const q=(d+e)/2+.02*(m+n);
     if(q>best.q)best={x,y,z,s,a:0,q}
    }
    p=best
   }
   if(p.q)out.push(p)
  }
  const best=out.sort(rank)[0];if(!best)return;
  const {x,y,s,q}=best;
  const alt=pool.concat(out).filter(p=>Math.hypot(p.x-x,p.y-y)>s*.15).sort(rank)[0]?.q||0;
  const [a,m,,wt]=metrics89(v,z,x,y,s,0),[b,n,,wt2]=metrics89(ring,z,x,y,s,0);
  const A=score(v,z,x,y,s,0,1160),B=score(ring,z,x,y,s,0,1160);
  const offsets=Array.from({length:8},(_,i)=>metrics89(v,z,x+.14*s*Math.cos(i*turn*2),y+.14*s*Math.sin(i*turn*2),s,0)[0]).sort((a,b)=>b-a);
  if(q>.75&&q-alt>.13&&m>=4&&n>=3&&a>.60&&b>.54&&wt>.34&&wt2>.29&&A>.365&&B>.38&&a-offsets[0]>.15&&a-offsets[3]>.28)
   return {...best,method:'terrain89',confidence:.78}
 }
function match89(pic,w,h,c,v){
 if(!v||v.n<530||!validMap(40,0)&&!atlas.some(t=>t.map===40))return;
 if(!floors89)floors89=rebuild89();
 const base=atlas.find(z=>z.map===40&&!z.layer),ring=query(pic,w,h,c,true);
 if(!ring||ring.n<480||!base)return;
 const cold=v.G>154&&v.B-v.R>45&&v.sd<26;
 const mixed=v.R>95&&v.B>103&&v.G>90&&v.G<182;
 const dusk=v.B>v.R+5&&v.R<130&&v.G<160;
 const room=v.sd>14&&(dusk||v.R>100&&v.B>58&&v.G<183||v.B>v.G&&v.G>60||v.R>70&&v.R>v.G&&v.R<135);
 const all=[];
 if(cold&&v.sd<8)return;
 const spots=[...ways,...landmarks].filter(t=>t.z===base);
 function seed(z,x,y,s,a){
  const q=score(v,z,x,y,s,a,98);
  if(q>.15&&(all.length<114||q>all[0].q))heap(all,{x,y,s,a,z,q},114)
 }
 if(locked?.z.map===40&&validMap(40,locked.z.layer)){
  const p=locked,z=p.z.layer?floors89.find(f=>f.layer===p.z.layer):base;
  if(z)for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)
   seed(z,p.x+i*.06*p.s,p.y+j*.06*p.s,p.s,p.a+k*.105)
 }
 if(!all.some(t=>t.q>.48)){
  if((cold||mixed||dusk)&&validMap(40,0)){
   for(const t of spots){
    if(t.z!==base)continue;
    for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++)seed(base,t.x+4.83*i,t.y+4.83*j,103,0)
   }
  }
  if(room){
   for(const z of floors89){
    if(!validMap(40,z.layer))continue;
    for(let j=68;j<z.H-68;j+=4)for(let i=68;i<z.W-68;i+=4){
     if(z.mask[i+j*z.W])seed(z,z.r.x+(i+.5)*z.dx,z.r.y+(j+.5)*z.dy,52,0)
    }
   }
   for(const t of floorBank88){
    const z=floors89.find(r=>r.layer===t.z.layer);
    if(!z||!validMap(40,z.layer))continue;
    const b=t.data;
    for(let i=0;i<b.length;i+=4){
     const color=b[i+2],r=(color&255)-v.R,d=(color>>16)-v.B,g=((color>>8)&255)-v.G;
     if(Math.abs(r)+Math.abs(d)+Math.abs(g)>146)continue;
     const f=b[i],k=b[i+1];let best=65,j=0;
     for(let h=0;h<16;h++){
      const val=pop((v.sig[h]^f)&v.mask[h])+pop((v.sig2[h]^k)&v.mask2[h]);
      if(val<best){best=val;j=h}
     }
     if(best>17)continue;
     const x=t.z.r.x+(b[i+3]%t.z.W+.5)*t.z.dx,y=t.z.r.y+((b[i+3]/t.z.W|0)+.5)*t.z.dy;
     seed(z,x,y,52,j*turn)
    }
   }
  }
 }
 let pool=all.sort(rank);
 for(const [rad,da,n,keep] of [[.042,.112,148,36],[.023,.055,244,14],[.012,.029,465,9],[.006,.015,780,6]]){
  const scored=[];
  for(const {z,x,y,s,a} of pool){
   let top=-1,b;
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
    const X=x+i*rad*s,Y=y+j*rad*s,A=a+k*da,q=score(v,z,X,Y,s,A,n);
    if(q>top){top=q;b={z,x:X,y:Y,s,a:A,q}}
   }
   if(!b)continue;
   for(const d of [-rad,rad]){
    const q=score(v,z,b.x,b.y,s*(1+d),b.a,n);
    if(q>b.q)b={...b,s:s*(1+d),q}
   }
   scored.push(b)
  }
  pool=[];
  for(const b of scored.sort(rank)){
   if(pool.some(t=>t.z===b.z&&Math.hypot(t.x-b.x,t.y-b.y)<rad*b.s*1.56&&Math.abs(Math.sin(.5*(t.a-b.a)))<da))continue;
   pool.push(b);
   if(pool.length>=keep)break
  }
 }
 const p=pool[0];if(!p)return;
 const {z,x,y,s,a}=p,inner=score(v,z,x,y,s,a,1300),outer=score(ring,z,x,y,s,a,1300);
 const gap=inner-(pool.find(t=>t.z!==z||Math.hypot(x-t.x,y-t.y)>.175*s)?.q||0);
 const side=Array.from({length:12},(_,i)=>score(v,z,x+.146*s*Math.cos(i*tau/12),y+.146*s*Math.sin(i*tau/12),s,a,660)).sort((a,b)=>b-a);
 const [r,m,,wt,fg]=metrics89(v,z,x,y,s,a),[r2,m2,,wt2]=metrics89(ring,z,x,y,s,a);
 const crisp=r>.815&&r2>.805&&m>=5&&m2>=4&&inner>.69&&outer>.70&&wt>.53;
 const separated=gap>.10&&inner-side[0]>.085&&inner-side[4]>.14;
 let pass=false;
 if(z.layer){
  const strong=crisp&&fg>.18&&inner-side[0]>.062&&inner-side[4]>.17&&(gap>.022||gap>.014&&inner-side[0]>.11&&wt>.68&&wt2>.65);
  const visible=r>.72&&r2>.68&&m>=5&&m2>=4&&fg>.19&&wt>.32&&wt2>.29;
  pass=strong||separated&&visible&&inner>.39&&outer>.44&&r+r2>1.58&&inner-side[0]>.13
 }else if(separated){
  const coast=inner>.31&&outer>.26&&r>.65&&r2>.62&&m>=5&&m2>=4&&wt>.33&&wt2>.21;
  const blue=cold&&inner>.67&&outer>.31&&r>.73&&r2>.45&&m>=5&&wt>.76&&(m2>=3||m2>=2&&r>.82&&wt2>.80&&inner-side[0]>.26&&inner-side[4]>.34);
  const island=inner>.51&&outer>.46&&r>.47&&r2>.44&&m>=4&&m2>=5&&wt>.48&&wt2>.46&&inner-side[4]>.24;
  pass=coast||blue||island;
  // For a partially obscured coastline, check that both bands can be
  // aligned to the same pose even with a few pixels of capture drift.
  if(!pass&&gap>.20&&inner>.30&&outer>.27&&r>.57&&r2>.58&&m>=4&&m2>=3&&Math.abs(a)<.08){
   let fit;
   for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(const k of [-.035,0,.035]){
    const X=x+i*.015*s,Y=y+j*.015*s,S=s*(1+k);
    const [d,n,,w]=metrics89(v,z,X,Y,S,0);
    if(d<.67||n<5||w<.34)continue;
    const [e,h,,w2]=metrics89(ring,z,X,Y,S,0);
    if(e<.67||h<4||w2<.23)continue;
    const q=score(v,z,X,Y,S,0,1300);
    if(q<.32||score(ring,z,X,Y,S,0,1300)<.28)continue;
    if(!fit||d+e>fit.sum)fit={x:X,y:Y,z,s:S,a:0,q,sum:d+e}
   }
   if(fit)return {...fit,method:'terrain89',confidence:.79}
  }
 }
 if(pass)return {...p,method:'terrain89',confidence:Math.min(.92,.754+.225*Math.max(0,Math.min(r,r2)-.38))};
 if(validMap(40,0))return sectors89(v,ring,base,spots)
}
 function pad89(pic,w,h,c,pad){
  if(!pad||pad.r<35||c&&dist(c,pad)<pad.r*.22||!validMap(40,0))return;
  let count=0;
  const x=Math.floor(pad.x),y=Math.floor(pad.y);
  if(x<3||y<3||x>=w-3||y>=h-3)return;
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const k=4*(x+i+w*(y+j));
   if(pic[k]<88&&pic[k+1]>170&&pic[k+2]>225)count++
  }
  if(count<26)return;
  const v=query(pic,w,h,pad);
  if(!v||v.featurePoor||v.B<v.R+15||v.n<650)return;
  const p=shortlist(v,pic,w,h,pad,false,bank.filter(t=>t.z.map===40));
  if(!p||!p.isolated||p.q<.78)return;
  const ring=query(pic,w,h,pad,true);
  if(ring&&score(ring,p.z,p.x,p.y,p.s,p.a,1100)>.60)return p
 }

 let seed90=null;
 // Search a short, recently verified trajectory through moving dust,
 // snow and transient skill effects. Only use the clear sectors as a
 // proposal. Check both the whole patch and an independent ring before
 // reporting displacement. Never extrapolate through a loading screen.
 // A white sweep can move from the lower edge towards either side.
 // Search on the remaining terrain and cross-check a separate sample.
 function snow107(pic,w,h,c,v,p){
  if(!p||p.z.layer||p.z.map!==2||empty||seq>1||v.featurePoor||performance.now()-p.at>1750||v.B-v.R<29||v.G<123)return;
  const z=detail&&detail.map===2?detail:p.z;
  const train=[],test=[];
  let white=0;
  for(let i=0;i<v.n*5;i+=5){
   const d=v.data,R=d[i+2],G=d[i+3],B=d[i+4];
   if(G>177&&B-R<63&&R>148){white++;continue}
   const out=(i%3)?train:test;
   out.push(d[i],d[i+1],R,G,B)
  }
  if(white<v.n*.07||test.length<800||train.length<1610)return;
  const fit={...v,n:train.length/5,data:new Float32Array(train)},seeds=[];
  const held={n:test.length/5,data:new Float32Array(test)};
  for(const s of new Set([p.s,57,72,90,108,129,151,173])){
   const step=s*.052;
   for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    const x=p.x+i*step,y=p.y+j*step;
    for(const a of [p.a,0,p.a-.16,p.a+.16,p.a-.32,p.a+.32]){
     const q=score(fit,z,x,y,s,a,108);
     if(q>.28)seeds.push({x,y,z,s,a,q,method:'motion107'})
    }
   }
  }
  const hit=seeds.length&&polish(fit,seeds,true);
  if(!hit)return;
  const {x,y,s,a,q}=hit;
  const cross=score(held,z,x,y,s,a,600),full=score(v,z,x,y,s,a,1200);
  if(q>.59&&hit.isolated&&cross>.54&&full>.38&&Math.hypot(x-p.x,y-p.y)<s*.24){
   hit.confidence=Math.min(.82,hit.confidence);
   return hit
  }
 }
 function motion107(pic,w,h,c,v,p){
  if(!p||p.z.layer||empty||seq>1||v.featurePoor||performance.now()-p.at>1850)return;
  const desert=v.R>125&&v.G>88&&v.R>v.B+38,snow=v.B-v.R>31&&v.G>126;
  if(!desert&&!snow)return;
  const z=detail&&detail.map===p.z.map?detail:p.z,ring=query(pic,w,h,c,true);
  if(!ring||ring.n<540)return;
  const seeds=[];
  for(const scale of new Set([p.s,59,88,115,135,151,170,181])){
   for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
    const x=p.x+i*scale*.075,y=p.y+j*scale*.075;
    for(const a of [0,p.a,p.a+.18,p.a-.18,p.a+.4,p.a-.4]){
     const q=score(ring,z,x,y,scale,a,106);
     if(q>.32)seeds.push({z,x,y,a,s:scale,q,method:'motion107'})
    }
   }
  }
  const hit=seeds.length&&polish(ring,seeds,true);
  if(!hit||hit.q<.585||!hit.isolated)return;
  const {x,y,s,a}=hit;
  if(Math.hypot(p.x-x,p.y-y)>s*.325||score(v,z,x,y,s,a,1120)<.47)return;
  const [corr,good,total,weight]=metrics89(ring,z,x,y,s,a);
  if(corr>.58&&good>=4&&total>=6&&weight>.63){
   hit.confidence=Math.min(.86,hit.confidence);return hit
  }
 }
 // Map correction and minimap recovery share the same terrain check. Warps
 // propose transforms only. Score a separate set of pixels before returning.
 let focus926=[];
 // Sparse terrain and the temple arena. Instead of correlating sky or fog,
 // project the visible islands onto map contours. The search windows are
 // geographic, not route dependent. Never return their centres by default.
 const plates929=new Map();
 function pixels929(M,r,g,b){
  switch(M){
   case 1:return g>b+6&&g>52&&g>r+10||r>b+24&&g>b+8&&g>80;
   case 2:return g>b+4&&g>r+11&&g>53||r>b+12&&g>b+3&&r>84;
   case 3:return r>110&&g>100&&b>75&&r>b-28&&g>b-32;
   case 4:return g>b+2&&g>r+13&&g>72||r>b+12&&r>69;
   case 5:return r-b>22&&g-b>4&&r>103&&r>=g-12;
  }
 }
 function plate929(M,z,X,Y){
  let a=plates929.get(M);if(a&&a.z===z)return a;
  const u=Math.floor((X-z.r.x)/z.dx),v=Math.floor((Y-z.r.y)/z.dy);
  const r=Math.ceil((M===3?575:412)/Math.min(z.dx,z.dy));
  const W=r*2+1,flags=new Uint8Array(W*W),d=z.data;
  for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){
   if(i+u<0||i+u>=z.W||j+v<0||j+v>=z.H)continue;
   const k=4*(i+u+z.W*(j+v));
   if(d[k+3]>110&&pixels929(M,d[k],d[k+1],d[k+2]))flags[i+r+(j+r)*W]=1
  }
  a={z,flags,W,ox:z.r.x+(u-r)*z.dx,oy:z.r.y+(v-r)*z.dy};plates929.set(M,a);return a
 }
// Landmarks at three otherwise feature-poor entrances. Sparse colour
// differences only, no screenshot. Fit translation, scale and rotation
// against a new frame. Reject a lone patch or non-unique alignment.
const banks30=[[40,0,390.5,-4,106,[[-85,-40,4,4,21,31,49,31,65,112],[-88,-19,5,0,24,44,72,38,71,124],[-91,8,4,-4,24,43,69,37,66,115],[-88,17,5,0,27,48,75,40,72,119],[-88,32,5,0,26,38,57,36,65,109],[-67,-64,4,4,23,38,60,38,69,114],[-70,-58,4,4,27,43,74,56,89,146],[-70,-37,5,0,35,62,108,69,101,157],[-70,-19,5,0,41,69,112,77,107,160],[-70,-7,5,0,44,73,122,72,105,153],[-70,17,5,0,43,70,114,76,108,161],[-70,32,5,0,38,66,110,73,103,152],[-70,62,4,-4,21,30,43,50,80,120],[-67,65,4,-4,18,30,44,43,75,111],[-52,-76,4,4,31,44,68,63,99,152],[-61,-55,5,0,55,88,143,33,64,108],[-61,-37,5,0,66,99,154,34,63,107],[-46,-25,0,5,37,64,109,77,101,144],[-46,23,0,5,112,117,123,69,93,130],[-61,44,4,4,64,93,139,45,72,113],[-58,62,4,-4,31,58,94,61,93,141],[-55,65,0,5,60,91,141,30,56,91],[-40,-85,0,5,26,35,54,43,72,115],[-31,-67,0,5,68,105,163,32,63,110],[-31,-49,0,5,42,71,125,28,60,105],[-43,-28,0,5,31,63,110,70,96,136],[-34,-22,0,5,27,62,107,90,115,153],[-34,8,4,-4,88,108,130,103,125,163],[-40,20,4,4,165,164,162,84,108,143],[-28,41,4,4,79,103,140,33,64,108],[-37,62,4,4,69,98,145,37,66,110],[-40,65,0,5,65,96,145,35,65,104],[-37,86,4,-4,22,35,49,38,67,106],[-10,-82,5,0,39,72,121,95,127,165],[-13,-67,0,5,61,97,153,33,64,110],[-13,-49,0,5,41,72,125,27,59,104],[-16,-28,5,0,45,79,132,32,61,107],[-22,-16,0,5,38,70,119,103,131,170],[-16,23,4,4,103,127,159,28,58,104],[-16,29,4,4,105,129,164,40,71,118],[-22,62,4,-4,34,65,103,52,84,134],[-22,65,0,5,59,91,141,34,63,104],[-13,92,0,5,48,77,118,29,42,60],[5,-82,4,4,127,150,175,43,75,125],[8,-79,4,4,129,156,187,49,80,135],[2,-55,5,0,31,62,111,47,79,129],[-1,-40,0,5,42,74,124,31,64,106],[8,26,5,0,33,61,104,40,68,118],[-7,41,5,0,30,61,104,40,71,121],[-1,53,0,5,30,58,103,64,98,149],[-4,65,0,5,55,88,139,33,63,103],[5,92,0,5,45,79,123,30,45,65],[23,-91,0,5,29,40,59,39,68,111],[23,-76,0,5,42,73,121,68,103,165],[23,-49,0,5,50,84,139,42,75,117],[14,-40,0,5,49,84,138,31,63,109],[26,-10,5,0,32,63,107,40,71,123],[26,8,5,0,33,63,107,38,72,118],[26,23,5,0,33,62,107,39,73,119],[14,29,0,5,44,74,125,34,65,106],[14,53,0,5,28,58,102,69,105,155],[14,65,0,5,68,103,155,44,74,120],[26,89,4,4,45,75,119,35,49,69],[35,-85,4,-4,50,82,132,35,50,73],[44,-76,4,-4,69,106,163,37,62,94],[44,-46,5,0,45,75,118,50,86,139],[32,-40,0,5,49,83,136,32,66,109],[35,-19,5,0,31,61,104,41,74,127],[41,-7,0,5,30,63,108,41,73,125],[41,11,0,5,34,63,111,41,74,123],[41,38,0,5,42,74,125,33,64,105],[32,53,0,5,30,58,102,72,104,157],[44,80,4,4,42,70,111,28,45,65],[44,83,4,4,40,68,105,27,39,53],[53,-76,4,-4,59,90,140,28,42,59],[62,-46,4,-4,27,62,111,60,95,145],[62,-43,4,-4,35,70,120,65,102,157],[62,-10,5,0,31,61,108,56,92,145],[62,-7,4,-4,35,69,118,61,98,152],[62,14,4,4,31,61,109,54,90,139],[62,41,5,0,35,66,112,56,89,143],[50,53,0,5,30,59,106,71,105,157],[56,74,4,4,41,71,112,28,42,58],[68,-64,4,-4,53,87,133,22,34,49],[71,-61,5,0,54,88,132,20,36,54],[80,-28,4,4,28,60,108,61,105,147],[77,-10,5,0,34,66,116,107,158,203],[77,-7,5,0,33,66,113,103,155,195],[77,14,5,0,31,65,114,105,152,194],[80,29,4,-4,36,69,117,102,150,188],[68,62,4,4,65,99,149,29,44,66],[65,65,4,4,52,82,129,29,45,67],[89,-28,4,-4,74,117,158,19,31,48],[89,-25,4,-4,90,137,174,24,41,60],[92,8,5,0,92,141,179,45,63,88],[89,26,5,0,98,146,183,48,63,88],[86,35,4,4,92,131,166,23,40,55]]],[2,184,-9293.5,5360.25,94,[[-85,-40,4,4,43,88,131,13,39,48],[-91,-22,5,0,52,93,128,26,50,54],[-91,-7,4,4,59,71,83,24,46,45],[-91,23,5,0,47,86,119,24,45,45],[-88,32,4,-4,49,88,122,24,45,46],[-64,-67,4,4,30,79,116,15,37,47],[-76,-55,4,4,40,87,138,14,39,48],[-79,-43,4,4,24,59,85,11,40,45],[-79,-16,0,5,11,42,49,59,53,41],[-70,-1,0,5,59,53,37,23,47,42],[-79,44,4,-4,36,68,85,25,48,42],[-73,59,4,-4,52,95,132,25,48,45],[-67,65,4,-4,53,88,124,25,47,45],[-55,-76,4,4,36,84,134,15,38,49],[-61,-61,4,4,15,43,59,13,40,47],[-46,-10,4,-4,56,54,36,11,41,45],[-46,-7,0,5,22,54,54,57,54,38],[-46,26,4,4,22,45,40,60,79,75],[-46,29,5,0,24,46,41,61,80,76],[-49,47,4,-4,36,57,52,49,70,65],[-61,68,4,-4,41,69,92,26,49,42],[-40,-85,4,4,36,84,135,14,39,48],[-43,-79,4,4,24,57,85,13,39,47],[-43,-10,4,-4,58,54,37,11,38,43],[-28,-1,4,-4,57,54,37,13,38,42],[-28,20,4,4,20,39,38,87,103,98],[-40,29,4,4,25,47,42,64,83,79],[-31,50,4,-4,46,67,62,61,80,76],[-43,80,4,-4,29,50,67,27,49,44],[-37,86,4,-4,29,58,91,25,47,42],[-10,-82,5,0,14,39,46,69,91,96],[-10,-76,4,-4,13,40,47,75,98,104],[-10,-28,0,5,13,36,42,46,66,69],[-16,-22,4,4,14,35,42,111,123,118],[-25,14,5,0,20,34,31,93,102,100],[-25,38,4,-4,64,81,77,80,96,93],[-10,47,0,5,77,91,89,61,80,76],[-22,65,4,-4,37,59,50,50,69,63],[-19,92,0,5,25,45,41,28,58,91],[5,-82,4,4,112,131,136,14,37,45],[8,-79,4,4,114,133,139,14,39,44],[5,-46,4,4,13,36,40,57,53,41],[5,-43,5,0,15,35,45,57,53,40],[8,29,4,-4,89,102,100,140,147,143],[-7,47,0,5,78,92,89,62,80,75],[-4,65,0,5,53,73,65,40,62,55],[8,92,0,5,25,46,42,30,61,87],[23,-91,4,-4,14,39,49,38,91,135],[26,-67,0,5,14,40,47,50,53,40],[11,-55,4,4,13,37,42,53,56,37],[14,-37,4,4,57,53,39,22,45,41],[26,-10,0,5,21,44,39,109,120,117],[26,8,5,0,85,111,107,160,161,149],[23,17,4,4,70,96,97,163,163,152],[26,32,0,5,161,161,152,33,54,49],[26,47,5,0,60,79,75,25,47,39],[23,65,4,4,46,68,60,34,55,48],[17,92,0,5,26,45,41,32,67,100],[32,-88,4,-4,17,47,54,40,89,126],[44,-79,0,5,43,70,85,12,39,46],[38,-52,5,0,54,55,40,12,41,45],[44,-37,4,-4,57,53,40,12,38,44],[29,-10,0,5,21,44,39,108,120,116],[44,5,4,-4,165,163,153,24,45,40],[44,11,0,5,92,103,95,165,165,154],[35,38,4,-4,24,46,40,157,165,152],[29,47,5,0,58,79,73,24,46,38],[44,80,4,4,27,48,41,28,54,76],[29,89,4,4,24,45,42,31,65,97],[59,-73,4,-4,14,38,47,37,91,139],[62,-61,4,-4,12,38,46,17,48,69],[50,-28,4,-4,54,54,41,12,41,45],[59,-22,4,4,22,53,61,66,80,56],[53,8,4,-4,165,167,156,22,46,39],[62,14,4,-4,169,167,153,25,47,40],[56,32,0,5,166,167,156,27,50,45],[62,62,4,4,25,47,40,29,58,66],[62,68,4,4,26,47,44,48,84,117],[68,-64,4,-4,12,38,47,41,89,138],[80,-49,4,-4,13,39,49,48,93,145],[80,-43,4,-4,14,38,44,32,71,101],[65,8,4,-4,73,91,84,30,48,39],[65,23,5,0,166,167,157,23,45,42],[65,29,4,4,153,157,149,26,45,38],[77,53,4,4,25,47,46,54,95,138],[65,65,4,4,25,47,44,48,82,112],[83,-43,4,-4,15,39,45,46,92,137],[92,17,4,4,73,70,48,51,94,137],[83,44,4,4,24,47,43,72,104,143]]],[37,0,453.25,-105.75,168,[[-82,-37,4,4,170,178,184,128,144,154],[-88,-19,5,0,170,178,183,135,149,161],[-91,8,4,4,171,182,187,107,141,154],[-91,23,5,0,167,185,191,88,143,164],[-88,32,4,-4,159,180,189,99,136,154],[-64,-67,4,4,172,184,185,129,145,156],[-70,-55,4,4,164,175,179,118,137,147],[-79,-43,4,4,170,179,181,126,141,152],[-79,-25,5,0,141,153,164,114,136,147],[-79,-7,5,0,135,149,163,119,137,150],[-79,26,0,5,122,144,156,85,130,143],[-79,41,5,0,118,170,185,91,125,141],[-76,47,4,-4,165,170,176,89,124,141],[-64,65,5,0,161,171,179,131,144,154],[-52,-73,4,4,166,177,186,118,136,148],[-61,-61,4,4,151,160,169,110,129,141],[-49,8,4,4,112,140,152,81,124,138],[-49,14,5,0,112,136,150,74,120,135],[-61,62,4,-4,151,161,169,111,128,140],[-55,71,4,-4,164,174,178,119,133,147],[-37,-82,4,4,170,179,182,116,140,149],[-43,-79,4,4,172,180,185,116,139,151],[-43,8,0,5,105,138,147,76,122,137],[-43,20,0,5,79,123,139,105,135,145],[-43,80,4,-4,170,177,181,125,139,150],[-37,83,4,-4,170,177,180,126,140,151],[-22,-88,0,5,170,181,184,119,145,158],[-10,-76,4,-4,94,129,142,136,166,177],[-25,11,4,-4,92,135,144,76,144,156],[-10,53,4,-4,100,132,144,88,136,145],[-25,80,4,-4,138,147,160,112,128,141],[-22,89,0,5,133,144,154,172,179,182],[5,-82,4,4,170,192,200,89,133,142],[8,-79,4,4,163,189,199,85,132,142],[5,62,4,-4,101,130,143,89,137,146],[8,80,0,5,103,132,143,124,142,153],[2,92,0,5,130,145,155,172,183,183],[26,-88,4,-4,107,145,152,167,185,187],[26,-79,0,5,110,148,155,79,136,144],[26,-28,0,5,68,141,148,115,173,176],[20,-22,0,5,68,142,145,123,178,182],[26,8,0,5,110,163,157,123,177,181],[20,20,4,-4,72,141,147,124,177,181],[26,29,4,-4,73,143,149,113,172,177],[23,80,0,5,98,132,144,126,146,157],[23,89,0,5,122,144,155,172,181,184],[41,-82,4,-4,95,148,153,168,185,186],[44,-79,4,-4,91,147,153,155,178,180],[41,-46,4,4,66,143,149,82,157,161],[29,-31,0,5,65,141,146,109,171,173],[29,-25,4,4,72,142,147,110,169,174],[32,5,4,-4,121,180,184,103,152,149],[29,26,4,-4,71,144,149,110,172,177],[29,29,0,5,114,173,178,73,149,153],[44,47,4,-4,74,146,152,82,160,164],[44,80,4,4,106,143,151,165,179,181],[41,83,0,5,113,145,153,170,181,186],[56,-73,4,-4,92,149,157,170,190,192],[62,-61,4,-4,74,148,155,123,165,169],[47,-43,4,4,69,145,151,81,155,162],[47,-19,4,-4,100,169,171,86,162,166],[56,2,5,0,93,168,174,110,195,178],[56,17,4,4,93,167,172,76,165,167],[47,44,0,5,84,163,166,73,149,155],[62,62,4,4,78,150,155,127,166,172],[59,71,4,4,97,151,159,169,188,189],[65,-64,4,-4,82,152,158,159,184,186],[77,-52,4,-4,84,155,160,170,194,195],[80,-43,4,-4,73,156,160,145,180,181],[80,44,4,4,75,157,163,146,180,182],[74,56,4,4,87,158,164,168,190,191],[65,65,4,4,93,153,159,162,186,187],[83,-43,4,-4,84,158,161,172,196,195],[83,41,4,4,79,158,165,159,186,189]]]];
function edges30(pic,w,h,c){
 if(c.r<52||c.x<c.r*.87||c.y<c.r*.87||c.x+c.r*.87>=w||c.y+c.r*.87>=h)return;
 for(const [m,l,X,Y,S,pts]of banks30){
  if(!validMap(m,l))continue;
  let nn=0,hit=0;
  for(let k=0;k<160;k++){
   const a=k*2.39996,d=c.r*Math.sqrt(.1+k*.0037);
   const j=4*(Math.floor(c.x+d*Math.cos(a))+w*Math.floor(c.y+d*Math.sin(a)));
   const r=pic[j],g=pic[j+1],b=pic[j+2];nn++;
   if(m===40?b>r+47&&b>g+23&&g<116:m===2?r<52&&b<74&&b>r+12:g>112&&g>r+28&&b>g-9&&b<g+33)hit++
  }
  if(hit<nn*(m===2?.26:.47))continue;
  function score(dx,dy,a,f,start,step,strict=false){
   const co=Math.cos(a)*f*c.r/106,si=Math.sin(a)*f*c.r/106;
   let sum=0,good=0,count=0,bins=0,both=0;
   for(let i=start;i<pts.length;i+=step){
    const p=pts[i],x=p[0]-dx,y=p[1]-dy,u=c.x+x*co+y*si,v=c.y+y*co-x*si;
    const ix=p[2]*co+p[3]*si,iy=p[3]*co-p[2]*si;
    if(u<6||v<6||u>=w-6||v>=h-6||Math.hypot(x,y)*f>101)continue;
    const j=4*(Math.floor(u-ix)+w*Math.floor(v-iy)),k=4*(Math.floor(u+ix)+w*Math.floor(v+iy));
    let error=0,delta=0,strength=0;
    for(let q=0;q<3;q++){
     const L=pic[j+q]-p[4+q],H=pic[k+q]-p[7+q];
     error+=(L+H)**2;delta+=(L-H)**2;strength+=(p[4+q]-p[7+q])**2
    }
    const t=1/(1+error/3400+delta/(350+strength*.28));
    count++;sum+=t;
    if(t>.64&&strength>560){
     good++;bins|=1<<(Math.floor(4*Math.atan2(y,x)/Math.PI+8)&7);
     if(strength>1150)both|=p[0]<0?1:2
    }
   }
   if(strict&&(good<6||both!==3||bins.toString(2).split('1').length<4))return 0;
   return count>=pts.length/step*.64?sum/count:0
  }
  let best={q:.28},other=0;
  for(let j=0;j<32;j++)for(let y=-18;y<=18;y+=6)for(let x=-18;x<=18;x+=6){
   const a=j*Math.PI/16,q=score(x,y,a,1,0,3);
   if(q>best.q)best={x,y,a,f:1,q}
  }
  if(!best.f)continue;
  for(const step of [3,1.5,.75]){
   const p=best;best.q=0;
   for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
    const X=p.x+x*step,Y=p.y+y*step,a=p.a+j*step*.02,f=p.f+k*step*.017;
    const q=score(X,Y,a,f,0,2);
    if(q>best.q)best={x:X,y:Y,a,f,q}
   }
  }
  const {x,y,a,f}=best,q=score(x,y,a,f,1,2,true);
  if(q<.51||best.q<.51)continue;
  for(let j=0;j<8;j++)other=Math.max(other,score(x+11*Math.cos(j*.7854),y+11*Math.sin(j*.7854),a,f,1,2));
  if(q-other<.105)continue;
  const z=stacked.find(t=>t.map===m&&t.layer===l)||atlas.find(t=>t.map===m&&t.layer===l);
  if(z)return {z,x:X+x*S/106,y:Y+y*S/106,s:S/f,a,method:'edges30',confidence:Math.min(.87,.6+.27*q),isolated:true}
 }
}

 function contour929(pic,w,h,c,wide){
  const R=c.r;if(R<48||c.x<0||c.y<0)return;
  const last=!wide&&!empty&&!seq&&locked&&performance.now()-locked.at<1700?locked:null;
  let icy=0,sea=0,cloud=0,indigo=0,azure=0,stone=0,wheat=0;
  const d=[];
  for(let i=0;i<4800;i++){
   const a=i*2.39996323,L=R*Math.sqrt((wide?.014:.019)+.802*(i*.754877666%1));
   const x=Math.floor(c.x+L*Math.cos(a)),y=Math.floor(c.y+L*Math.sin(a));
   if(x<1||y<1||x>=w-1||y>=h-1)continue;
   const j=(x+y*w)*4,r=pic[j],g=pic[j+1],b=pic[j+2];
   if(Math.min(r,g,b)>201||b>174&&g>152&&r<69&&b>g+6||Math.max(r,g,b)<28)continue;
   if(r<80&&g>49&&b<150&&g>r+29&&b>=g&&b-g<46)sea++;
   if(g>r+5&&b>=g&&b<g+32&&g>122&&b<216||r<69&&g>78&&b>g+9)cloud++;
   if(r<102&&b>r+47&&b>g+27&&g>42)indigo++;
   if(g>r+33&&b>=g-3&&b<g+30&&g>112)azure++;
   if(r>101&&g>r+9&&b>g+5&&b>143)icy++;
   if(pixels929(5,r,g,b))stone++;
   if(pixels929(3,r,g,b))wheat++;
   d.push((x+.5-c.x)/R,(y+.5-c.y)/R,r,g,b);
   if(i===259&&icy+sea+cloud+indigo+azure+stone<19)return
  }
  const n=d.length/5;if(n<(c.clipped929?2250:2780))return;
  if(!wide&&icy>n*.24&&validMap(2,0)){
   const recent=last&&last.z.map===2&&!last.z.layer&&(Math.hypot(last.x+6820,last.y+6346)<118||Math.hypot(last.x+8870,last.y+6200)<167);
   if(recent){
    const local=terrain926(pic,w,h,c,null,last);
    if(local&&local.confidence>=.75)return local
   }
   if(!last||recent||!last.terrain926||last.z.map!==2||empty||seq){
    const match=terrain926(pic,w,h,c,null,{ridge929:true});
    if(match&&match.confidence>=.75)return match
   }
  }
  const models=[];
  if(sea>n*.41)models.push([1,2,0,1797,7278,178]);
  if(cloud>n*.41)models.push([2,36,0,23,-114,178]);
  if(indigo>n*.24&&wheat>n*.042)models.push([3,36,223,499,-210,178]);
  if(azure>n*.36)models.push([4,37,0,470,-106,168]);
  if(stone>n*.067&&stone<n*.56)models.push([5,37,0,-26,-652,168]);
  for(const [M,m,l,X,Y,S] of models){
   if(c.clipped929&&M!==5||!validMap(m,l)||wide&&(m!==wide.map||l!==wide.layer))continue;
   const z=atlas.find(t=>t.map===m&&t.layer===l);if(!z)continue;
   const hits=[],free=[];
   for(let i=0;i<d.length;i+=5){
    if(M===4&&d[i]*d[i]+d[i+1]*d[i+1]>.31&&d[i+3]>154&&d[i+2]>64&&d[i+3]>d[i+2]+27)continue;
    if((M===1||M===4)&&d[i]*d[i]+d[i+1]*d[i+1]>.69)continue;
    const active=pixels929(M,d[i+2],d[i+3],d[i+4]);
    (active?hits:free).push(d[i],d[i+1])
   }
   const N=hits.length/2,F=free.length/2;
   if(N<(M===4?30:M===1?60:195)||N>n*(M===4?.153:M===1?.29:.64))continue;
   const {flags,W,ox,oy}=plate929(M,z,X,Y);
   let bins=0,recall=0,precision=0;
   function fit(x,y,s,a,level,check=false){
    const A=(x-ox)/z.dx,B=(y-oy)/z.dy;
    if(Math.abs(x-X)+s>=(M===3?570:408)||Math.abs(y-Y)+s>=(M===3?570:408))return 0;
    const co=Math.cos(a)*s,si=Math.sin(a)*s;
    const C=co/z.dx,D=si/z.dx,E=si/z.dy,G=co/z.dy;
    const start=check?Math.floor(.58*N):0,from=check?Math.floor(.58*F):0;
    const L=check?N:Math.min(Math.floor(.58*N),level),K=check?F:Math.min(Math.floor(.58*F),level*3);
    let v=0,t=0,occupied=0;
    for(let i=start*2;i<L*2;i+=2){
     const u=hits[i],b=hits[i+1];
     if(flags[Math.floor(A+C*u-D*b)+W*Math.floor(B+E*u+G*b)]){
      v++;
      if(check)occupied|=1<<(Math.floor(Math.atan2(b,u)*6/Math.PI+12)%12)
     }
    }
    if(v<(L-start)*.28)return 0;
    for(let i=from*2;i<K*2;i+=2){
     const u=free[i],b=free[i+1];
     t+=flags[Math.floor(A+C*u-D*b)+W*Math.floor(B+E*u+G*b)]||0
    }
    const good=v/(L-start),bad=t/(K-from)*F/N;
    if(check){bins=0;for(;occupied;occupied&=occupied-1)bins++;recall=good;precision=good/(good+bad)}
    return 2*good/(1+good+bad)
   }
   const seeds=[];
   function add(x,y,s,a){
    const q=fit(x,y,s,a,M===4?68:30);
    if(q>(M===4?.285:.36))heap(seeds,{x,y,s,a,q},42)
   }
   const near=last?.z===z&&Math.hypot(last.x-X,last.y-Y)<(M===3?325:132);
   if(near)for(const da of M===5?[0]:[0,.13,-.13,.27,-.27])for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)add(last.x+i*.054*last.s,last.y+j*.054*last.s,last.s,last.a+da);
   const sites=M===3?[[X,Y],[439,-406],[693,-364],[671,-45],[429,-12],[292,-138],[301,-276]]:[[X,Y]];
   const turns=wide?1:near?1:M===5?1:32;
   for(const [x,y] of sites)for(const s of wide?[.44,.56,.71,.88,1.08,1.38].map(b=>b*R):M===3?[S,89]:[S]){
    const step=M===5||M===3?.117:.079,L=M===5?4:3;
    for(let k=0;k<turns;k++)for(let i=-L;i<=L;i++)for(let j=-L;j<=L;j++)
     add(x+i*s*step,y+j*s*step,s,k*tau/turns)
   }
   if(!seeds.length)continue;
   let rows=seeds.sort(rank);
   for(const [step,limit]of [[.055,13],[.028,8],[.014,6],[.007,4]]){
    const next=[];
    for(const p of rows){
     let best=p,q=0;
     for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const k of [0,-1,1])for(const r of wide||M===5?[0]:[0,-1,1]){
      const x=p.x+i*p.s*step,y=p.y+j*p.s*step,s=p.s*(1+k*step),a=p.a+r*step*1.71;
      const val=fit(x,y,s,a,step>.03?57:step>.02?104:240);
      if(val>q){q=val;best={x,y,s,a,q}}
     }
     next.push(best)
    }
    rows=[];
    for(const t of next.sort(rank)){
     if(!rows.some(p=>Math.hypot(t.x-p.x,t.y-p.y)<Math.max(.047,step*1.5)*t.s&&Math.cos(t.a-p.a)>.988))rows.push(t);
     if(rows.length===limit)break
    }
   }
   const best=rows[0],{x,y,s,a}=best;
   const q=fit(x,y,s,a,0,true),min=best.q;
   let side=0;
   for(let k=0;k<8;k++)side=Math.max(side,fit(x+s*.126*Math.cos(k*tau/8),y+s*.126*Math.sin(k*tau/8),s,a,640));
   const rival=rows.find(p=>Math.hypot(x-p.x,y-p.y)>.18*s);
   if(M===4){
    // The western sky is silver, the eastern sky is turquoise. Use the
    // gradient perpendicular to the shore to disambiguate a half turn.
    let west=0,east=0,L=0,H=0;
    for(let j=0;j<d.length;j+=5){
     const u=d[j]*Math.cos(a)-d[j+1]*Math.sin(a),v=d[j]*Math.sin(a)+d[j+1]*Math.cos(a);
     if(Math.abs(v)<.18||d[j+3]<d[j+2]+7||d[j+4]<d[j+3]-6)continue;
     const t=d[j+3]-d[j+2];
     if(u<-.36){west+=t;L++}else if(u>.36){east+=t;H++}
    }
    if(L<275||H<275||east/H-west/L<29||q<.62||min<.67||bins<1||recall<.54||precision<.48||min-side<.19||rival&&min-rival.q<.095)continue
   }else if(M===5){
    if(Math.hypot(x+40,y+669)>46||q<.693||min<.712||bins<4||recall<.73||precision<.56||min-side<.047||rival&&min-rival.q<.023)continue
       if(!wide){
     let icons=0;
     for(const [wx,wy] of [[16,-624],[9,-561],[36,-577]]){
      const x0=c.x+(wx-x)*R/s,y0=c.y+(wy-y)*R/s;
      if(Math.hypot(x0-c.x,y0-c.y)>.89*R)continue;
      const D=Math.ceil(.12*R);let b=0;
      for(let j=Math.max(0,Math.floor(y0)-D);j<=Math.min(h-1,y0+D);j++)
       for(let i=Math.max(0,Math.floor(x0)-D);i<=Math.min(w-1,x0+D);i++){
        const k=4*(i+w*j);
        if(pic[k]>190&&pic[k+1]>192&&pic[k+2]>186)b++
       }
      if(b>R*R*.0009)icons++
     }
     if(icons<(c.clipped929?3:2))continue
    }
   }else if(M===1){
    if(q<.65||min<.68||precision<.51||recall<.65||bins<4||min-side<.20||rival&&min-rival.q<.055)continue;
    let zones=0;
    for(let i=0;i<hits.length;i+=2){
     const u=x+s*(hits[i]*Math.cos(a)-hits[i+1]*Math.sin(a)),v=y+s*(hits[i]*Math.sin(a)+hits[i+1]*Math.cos(a));
     if(!flags[Math.floor((u-ox)/z.dx)+W*Math.floor((v-oy)/z.dy)])continue;
     zones|=v<7230?1:u<1754?2:u>1840?4:8
    }
    if(![11,13,14,15].includes(zones))continue
   }else if(M===3&&bins===3){
    // On an outer platform the central ring may be visible in just
    // three sectors. Require a much tighter independent contour match.
    if(Math.hypot(x-X,y-Y)<145||N<315||q<.915||min<.90||recall<.90||precision<.90||min-side<.23||rival&&min-rival.q<.13)continue
   }else if(q<.70||min<.67||bins<4||recall<.61||precision<.57||min-side<.098||rival&&min-rival.q<.066)continue;
   if(wide)return {map:m,layer:l,x,y,s:s/R,kind:'島と足場の配置'};
   return {x,y,z,s,a,q,method:'contour929',isolated:true,confidence:Math.min(.89,.57+.32*q)}
  }
 }

 function index926(){
  const byFloor=new Map(stacked.map(z=>[z.map+'/'+z.layer,z]));
  const zones=atlas.filter(z=>z.map===36||z.map===37||z.map===2&&z.layer&&z.r.y+z.r.h< -4490);
  const selected=z=>z.map===36||z.map===37||z.map===2&&z.r.y+z.r.h< -4490;
  const list=[],cells=new Set();
  function put(z,x,y,kind){
   const key=[z.map,z.layer,Math.round(x/20),Math.round(y/20)].join('/');
   if(cells.has(key))return;
   cells.add(key);list.push({z:byFloor.get(z.map+'/'+z.layer)||z,x,y,kind})
  }
  for(const p of ways)if(p.z.map===36||p.z.map===37||p.z.map===2&&p.region===16)put(p.z,p.x,p.y,0);
  // A small room may have no warp of its own.
  for(const z of zones)if(z.layer&&selected(z)){
   put(z,z.r.x+z.r.w/2,z.r.y+z.r.h/2,1)
  }
  for(const p of landmarks)if(p.z.map===36||p.z.map===37||p.z.map===2&&p.region===16)put(p.z,p.x,p.y,2);
  focus926=list
 }
 // Secondary match for snow, greyed-out margins and light shafts. Signed
 // two-axis differences are compared on two disjoint groups of pixels.
 // This is a search centred near a forecast, never a snap to that centre.
 function relief31(pic,w,h,c,seeds){
  if(!c||c.r<60||!seeds?.length||seed90)return;
  const R=c.r,D=Math.max(3,Math.round(.044*R)),sample=[],mask=occlusion(pic,w,h,c);
  const lum=(p,i)=>(p[i]+2*p[i+1]+p[i+2])*.25;
  for(let j=0;j<1850;j++){
   const t=j*2.39996323,r=R*Math.sqrt(.067+.56*(.754877666*j%1));
   const x=Math.floor(c.x+r*Math.cos(t)),y=Math.floor(c.y+r*Math.sin(t));
   if(x<D||x>=w-D||y<D||y>=h-D)continue;
   const k=x+y*w,delta=j%2?D:w*D,f=4*(k-delta),g=4*(k+delta);
   if(mask?.[k-delta]||mask?.[k+delta]||mask?.[k])continue;
   const a=lum(pic,f),b=lum(pic,g);
   if(Math.min(a,b)<22||Math.max(a,b)>223)continue;
   sample.push([(x+.5-c.x)/R,(y+.5-c.y)/R,j%2?D/R:0,j%2?0:D/R,a,b,(x>c.x?1:0)+(y>c.y?2:0)])
  }
  if(sample.length<810)return;
  function similarity(z,x,y,s,start,end,check=false){
   const p=z.data,W=z.W,H=z.H,ux=(x-z.r.x)/z.dx,uy=(y-z.r.y)/z.dy,ax=s/z.dx,ay=s/z.dy;
   let aa=0,bb=0,ab=0,n=0,err=0,active=0;
   const bins=check?new Float64Array(12):null;
   for(let j=start;j<end;j++){
    const v=sample[j],X=ux+v[0]*ax,Y=uy+v[1]*ay,dx=v[2]*ax,dy=v[3]*ay;
    if(X<dx||Y<dy||X+dx>=W||Y+dy>=H)continue;
    const i=((X-dx)|0)+W*((Y-dy)|0),k=((X+dx)|0)+W*((Y+dy)|0);
    if(p[i*4+3]<160||p[k*4+3]<160)continue;
    const a=lum(p,i*4),b=lum(p,k*4),f=Math.tanh((v[4]-v[5])/31),g=Math.tanh((a-b)/31);
    aa+=f*f;bb+=g*g;ab+=f*g;n++;err+=Math.min(110,Math.abs(a-v[4])+Math.abs(b-v[5]));
    if(!z.mask||z.mask[i]&&z.mask[k])active++;
    if(check){const j=v[6]*3;bins[j]+=f*f;bins[j+1]+=g*g;bins[j+2]+=f*g}
   }
   if(n<(end-start)*.87||active<n*.19||aa<n*.026||bb<n*.031||err>n*85)return -1;
   if(check){
    let good=0;for(let j=0;j<12;j+=3)if(bins[j]>.95&&bins[j+1]>.95&&bins[j+2]>.48*Math.sqrt(bins[j]*bins[j+1]))good++;
    if(good<3)return -1
   }
   return ab/Math.sqrt(aa*bb)
  }
  let choices=[];
  for(const [m,l,x,y] of seeds.slice(0,2)){
   if(!Number.isFinite(x+y)||!validMap(m,l))continue;
   const layers=stacked.filter(z=>z.map===m&&z.layer&&validMap(m,z.layer)&&x>=z.r.x&&y>=z.r.y&&x<z.r.x+z.dx*z.W&&y<z.r.y+z.dy*z.H);
   const base=!l&&detail?.map===m&&Math.hypot(detail.cx-x,detail.cy-y)<135?detail:atlas.find(z=>z.map===m&&!z.layer);
   if(validMap(m,0)&&base)layers.unshift(base);
   if(layers.length>6)continue;
   for(const z of layers){
    let best={q:.37};
    for(const s of [178,89,60,121,147,105])for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
     const X=x+i*s*.058,Y=y+j*s*.058,q=similarity(z,X,Y,s,0,124);
     if(q>best.q)best={x:X,y:Y,z,s,q}
    }
    if(!best.z)continue;
    for(const step of [.036,.018,.009]){
     const a=best;best={q:-2};
     for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++){
      const X=a.x+i*a.s*step,Y=a.y+j*a.s*step,s=a.s*(1+k*step),q=similarity(z,X,Y,s,0,340);
      if(q>best.q)best={x:X,y:Y,z,s,q}
     }
    }
    const t=best;
    if(t.q<.53)continue;
    const q=similarity(z,t.x,t.y,t.s,340,sample.length,true);
    if(q>.52)choices.push({...t,q})
   }
  }
  choices.sort((a,b)=>b.q-a.q);
  const t=choices[0];
  if(!t||t.q<.64||choices.some(v=>(v.z!==t.z||Math.hypot(v.x-t.x,v.y-t.y)>17)&&v.q>t.q-.095))return;
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4;
   if(similarity(t.z,t.x+.135*t.s*Math.cos(a),t.y+.135*t.s*Math.sin(a),t.s,340,sample.length)>t.q-.12)return
  }
  return {...t,a:0,method:'relief31',isolated:true,confidence:Math.min(.86,.5+.45*t.q)}
 }

 // When already walking away from the landing site the waypoint may sit
 // near the rim. The symbol proposes an offset only. A second independent
 // terrain search must reproduce this displacement, orientation and scale.
 function offset31(pic,w,h,c,seeds){
  if(c.r<68||seed90||!seeds?.length)return;
  const marks=symbols(pic,w,h,c).filter(t=>t.r>.008&&Math.hypot(t.x,t.y)>.33);
  const [m,l,x,y]=seeds[0];if(!marks.length||!Number.isFinite(x+y)||!validMap(m,l))return;
  const z=stacked.find(t=>t.map===m&&t.layer===l)||atlas.find(t=>t.map===m&&t.layer===l);
  if(!z)return;
  const v=query(pic,w,h,c);if(!v)return;
  const proposals=[];
  for(const mark of marks)for(const s of [60,89,178,120,105,145,166]){
   const u=x-mark.x*s,b=y-mark.y*s;
   if(Math.hypot(u-x,b-y)>112)continue;
   const q=score(v,z,u,b,s,0,110);
   if(q>.18)proposals.push({u,b,q})
  }
  const best=proposals.sort((a,b)=>b.q-a.q).slice(0,2);
  if(!best.length)return;
  const hit=terrain926(pic,w,h,c,null,{project30:best.map(t=>[m,l,t.u,t.b])});
  if(!hit||hit.ambiguous31||hit.q<.655||hit.z.map!==m||hit.z.layer!==l||Math.cos(hit.a)<.98)return;
  if(!marks.some(icon=>{
   const co=hit.s*Math.cos(hit.a),si=hit.s*Math.sin(hit.a);
   return Math.hypot(hit.x+co*icon.x-si*icon.y-x,hit.y+si*icon.x+co*icon.y-y)<Math.min(13,6+hit.s*.045)
  }))return;
  return hit
 }

 function local926(pic,w,h,c){
  if(!(locked?.terrain926||locked?.drift31||locked?.reuse31)||empty||seq||seed90||performance.now()-locked.at>1700)return;
  if(!locked.z?.data||!validMap(locked.z.map,locked.z.layer))return;
  const t=terrain926(pic,w,h,c,null,locked);
  if(t)return t;
  if(locked.drift31){
   const q=terrain926(pic,w,h,c,null,{project30:[[locked.z.map,0,locked.x,locked.y]],drift31:true,close31:true});
   if(q&&Math.hypot(q.x-locked.x,q.y-locked.y)<Math.min(35,locked.s*.28))return q
  }
  if(!locked.relief31)return;
  return relief31(pic,w,h,c,[[locked.z.map,locked.z.layer,locked.x,locked.y]])
 }
 function terrain926(pic,w,h,c,wide,seed){
  const ridge=seed?.ridge929;
  const R=c.r,icons=wide?[]:symbols(pic,w,h,c).filter(t=>t.r>.008);
  const mask=wide?null:occlusion(pic,w,h,c);
  // The undiscovered side of a snowfield is flat dark blue. It is absent
  // from the atlas. Mask it only when the same HUD also contains bright ice.
  const ice=(a,b,c)=>a<69&&b<130&&c<152&&c>b+9&&b>a+32;
  let rim=0,white=0;
  if(!wide)for(let i=0;i<160;i++){
   const a=i*2.39996323,r=R*(.29+.55*(i*.754877666%1));
   const x=Math.floor(c.x+r*Math.cos(a)),y=Math.floor(c.y+r*Math.sin(a));
   if(x<0||y<0||x>=w||y>=h)continue;
   const j=4*(x+w*y),A=pic[j],B=pic[j+1],C=pic[j+2];
   if(ice(A,B,C))rim++;
   if(A>125&&C>190&&C>A+16&&B>A+9)white++
  }
  const fog=rim>=6&&white>=58;
  const d=[],L=wide?3400:1910;
  let red=0,green=0,blue=0,bright=0,energy=0,cyan=0;
  for(let i=0;i<L;i++){
   const a=i*2.39996323,f=(i*.754877666)%1,r=wide?.12+.88*f:Math.sqrt(.054+.70*f);
   const x=Math.floor(c.x+R*r*Math.cos(a)),y=Math.floor(c.y+R*r*Math.sin(a));
   if(x<2||y<2||x>w-3||y>h-3)continue;
   const k=x+w*y,j=k*4,u=(x+.5-c.x)/R,v=(y+.5-c.y)/R;
   const A=pic[j],B=pic[j+1],C=pic[j+2];
   if(fog&&(ice(A,B,C)||B>C+12||A>C+15||A<65&&B>130))continue;
   if(mask?.[k]||Math.min(A,B,C)>220||Math.max(A,B,C)<20||A<60&&C>226&&B>203)continue;
   if(icons.some(t=>(t.x-u)**2+(t.y-v)**2<.021))continue;
   const light=(A+B*2+C)*.25;
   red+=A;green+=B;blue+=C;bright+=light;energy+=light*light;
   if(B>A+39&&B>113&&B>C-24)cyan++;
   d.push(u,v,A,B,C)
  }
  const n=d.length/5;
  if(n<L*.46||energy/n-(bright/n)**2<50)return;
  red/=n;green/=n;blue/=n;
  const sky=wide?wide.map===37:cyan>n*.045||green>red+7&&blue>red+4;
  const snow=wide?wide.map===2:blue>red+13&&blue>green+4;
  const dark=bright/n<144;
  const mountain=wide?wide.map===36:red>green+6&&red>blue+12||green>red+10&&green>blue+3||dark&&green>blue-7;
  if(!mountain&&(!sky&&!snow&&!dark&&!seed||!wide&&!seed&&red>green+22&&red>blue+30))return;
  const glare=!wide&&snow&&white>98&&bright/n>162&&energy/n-(bright/n)**2<670;
  const data=new Float32Array(d);
  // Signed local contrasts suppress broad lighting gradients and camera cones.
  const edge=new Float32Array(n*3),span=Math.max(3,Math.round(.072*R));
  for(let i=0;i<n;i++){
   const dx=i&1?span:0,dy=dx?0:span;
   const x=Math.floor(c.x+R*data[5*i])+dx,y=Math.floor(c.y+R*data[5*i+1])+dy;
   if(x>=w||y>=h||mask?.[x+y*w])continue;
   const j=(x+w*y)*4;
   if(Math.min(pic[j],pic[j+1],pic[j+2])>219)continue;
   if(fog&&ice(pic[j],pic[j+1],pic[j+2]))continue;
   edge[3*i]=dx/R;edge[3*i+1]=dy/R;
   edge[3*i+2]=.25*(pic[j]+2*pic[j+1]+pic[j+2])
  }
  // Bounded-influence correlation. A change in illumination is permitted,
  // a different palette or an unrelated layer is not.
  function contrast(z,x,y,s,a,N,start){
   const p=z.data,W=z.W,H=z.H,co=s*Math.cos(a),si=s*Math.sin(a);
   let aa=0,bb=0,ab=0,m=0;
   const ax=co/z.dx,bx=si/z.dx,ay=si/z.dy,by=co/z.dy;
   const X=(x-z.r.x)/z.dx,Y=(y-z.r.y)/z.dy;
   for(let k=start;k<start+N;k++){
    const i=k*5,l=k*3;
    if(!edge[l+2])continue;
    const u=data[i],v=data[i+1],j=X+ax*u-bx*v,t=Y+ay*u+by*v;
    const J=j+ax*edge[l]-bx*edge[l+1],T=t+ay*edge[l]+by*edge[l+1];
    if(j<0||j>=W||t<0||t>=H||J<0||J>=W||T<0||T>=H)continue;
    const b=4*((j|0)+W*(t|0)),h=4*((J|0)+W*(T|0));
    if(!p[b+3]||!p[h+3])continue;
    const f=data[i+2]+2*data[i+3]+data[i+4],g=p[b]+2*p[b+1]+p[b+2];
    const A=Math.max(-148,Math.min(148,f-4*edge[l+2]));
    const B=Math.max(-148,Math.min(148,g-p[h]-2*p[h+1]-p[h+2]));
    const q=1/(1+((f-g)/236)**2);
    aa+=q*A*A;bb+=q*B*B;ab+=q*A*B;m+=q
   }
   return aa<m*180||bb<m*180?0:ab/(Math.sqrt(aa*bb)||1)
  }
  function fit(z,x,y,s,a,N,start=0,check=false){
   const p=z.data,W=z.W,H=z.H,co=s*Math.cos(a),si=s*Math.sin(a);
   let A=0,B=0,C=0,D=0,E=0,F=0,count=0,fg=0,err=0;
   const bins=check?new Float64Array(64):null;
   const ux=(x-z.r.x)/z.dx,uy=(y-z.r.y)/z.dy,ax=co/z.dx,bx=si/z.dx,ay=si/z.dy,by=co/z.dy;
   for(let i=start*5;i<(N+start)*5;i+=5){
    const u=data[i],t=data[i+1],X=ux+ax*u-bx*t,Y=uy+ay*u+by*t;
    if(X<0||X>=W||Y<0||Y>=H)continue;
    const k=(X|0)+W*(Y|0),j=k*4;
    if(p[j+3]<100)continue;
    const r=data[i+2],g=data[i+3],b=data[i+4],l=.25*(r+2*g+b),m=.25*(p[j]+2*p[j+1]+p[j+2]);
    const delta=l-m,ch=(r-b)-(p[j]-p[j+2]),ch2=g-l-p[j+1]+m;
    const e=delta*delta*.55+ch*ch+ch2*ch2*3;
    const weight=1/(1+e/2600),active=!z.mask||z.mask[k];
    A+=weight*l;B+=weight*m;C+=weight*l*l;D+=weight*m*m;E+=weight*l*m;F+=weight;
    count++;if(active)fg++;
    err+=Math.min(e,8000);
    if(check){
     const h=8*(Math.floor(Math.atan2(t,u)*4/Math.PI+8)&7);
     bins[h]+=weight;bins[h+1]+=weight*l;bins[h+2]+=weight*m;
     bins[h+3]+=weight*l*l;bins[h+4]+=weight*m*m;bins[h+5]+=weight*l*m;
     if(active)bins[h+6]++;
    }
   }
   if(count<N*.78||F<count*.48||fg<N*(check?.059:.025))return -1;
   const xx=C-A*A/F,yy=D-B*B/F;
   if(xx<32*F||yy<32*F)return -1;
   const corr=(E-A*B/F)/Math.sqrt(xx*yy);
   const q=corr-.17*err/(count*8000)-.3*(1-count/N);
   const sparse=cyan>n*.44&&z.map===37&&!z.layer;
   if(!check){
    if(q<.1)return q;
    if(sparse)return .31*q+.69*contrast(z,x,y,s,a,N,start);
    return q>.30?.74*q+.26*contrast(z,x,y,s,a,N,start):q
   }
   let pos=0,u=0,t=0,r=0,fgBins=0;
   for(let k=0;k<64;k+=8){
    const m=bins[k];if(m<10)continue;
    const a=bins[k+3]-bins[k+1]**2/m,b=bins[k+4]-bins[k+2]**2/m,f=bins[k+5]-bins[k+1]*bins[k+2]/m;
    u+=a;t+=b;r+=f;
    if(a>18*m&&b>18*m&&f>.42*Math.sqrt(a*b)){pos++;if(bins[k+6]>N*.009)fgBins++}
   }
   const within=r/(Math.sqrt(u*t)||1);
   const detail=contrast(z,x,y,s,a,N,start);
   // Parallel island edges can occupy only two wedges. Require a
   // strong signed edge match and a constrained local peak on that path.
   if(sparse&&detail>.585&&within>.63&&pos>=2&&corr>.25&&err/count<2100)
    return .31*q+.69*detail;
   // A battle flash shifts the luminance of the whole ice field.
   // At the peak, cross-check the projected waypoint and its darker
   // surround before relying on local contrasts rather than absolute RGB.
   if(ridge&&glare&&z.map===2&&!z.layer&&Math.hypot(x+6829.5,y+6342.25)<72&&
      pos>=4&&fgBins>=4&&within>.55&&corr>.48&&detail>.39&&err/count<3280){
    const u=(-6829.5-x)/s,v=(-6342.25-y)/s;
    const X=c.x+R*(u*co+v*si)/s,Y=c.y+R*(v*co-u*si)/s;
    const D=Math.ceil(R*.125);
    if(X>D&&Y>D&&X+D<w&&Y+D<h&&Math.hypot(u,v)>.11){
     let bright=0,outer=0,inside=0,seen=0,out=0;
     for(let j=-D;j<=D;j++)for(let i=-D;i<=D;i++){
      const k=4*(Math.floor(X+i)+w*Math.floor(Y+j)),r=pic[k],g=pic[k+1],b=pic[k+2];
      const d=(i*i+j*j)/(D*D);
      if(d<.25){inside+=r;seen++;if(r>216&&g>222&&b>218)bright++}
      if(d>.64&&d<1){outer+=r;out++}
     }
     if(bright>seen*.14&&inside/seen-outer/out>21){
      const before=contrast(z,x,y,s,a,480,0);
      if(before>.32){
       waypoint929=true;
       return Math.max(q,.66*within+.17*(detail+before))
      }
     }
    }
   }
   if(glare&&z.map===2&&!z.layer&&detail>.34&&within>.46&&corr>.53&&pos>=5&&err/count<1520){
    const before=contrast(z,x,y,s,a,480,0);
    if(before>.34&&q>.49)return .68*q+.32*Math.min(detail,before)
   }
   if(fog&&z.map===2&&!z.layer&&detail>.51&&within>.48&&corr>.565&&pos>=5&&err/count<1850)return .74*q+.26*detail;
   if(moving&&z===seed.z&&Math.hypot(x-seed.x,y-seed.y)<Math.min(18,s*.18)&&
     Math.abs(s/seed.s-1)<.08&&pos>=4&&fgBins>=3&&within>.55&&corr>.48&&detail>.54&&err/count<2600){
    const echo=contrast(z,x,y,s,a,450,0);
    if(echo>.48)return .42*q+.58*Math.min(echo,detail)
   }
   if(pos<(detail>.47?3:4)||fgBins<(z.mask?2:3)||within<.54||corr<.57||err/count>3300||detail<.19)return -1;
   return sparse?.31*q+.69*detail:.74*q+.26*detail
  }
  const snowline=[],seeds=[],warm=seed&&Number.isFinite(seed.x+seed.y);
  const sizes=wide?[.37,.44,.52,.62,.74,.88,1.04,1.23,1.46,1.72,2.03,2.41,2.85,3.36,3.97].map(s=>s*R):[60,89,171,74,105,121,147,51,201];
  const moving=warm&&seed.z;
  // Route and last-good fixes bound a search, never the result.
  const candidates=seed?.project30?.slice();
  if(candidates){
   const extra=[],has=(m,l,x,y)=>candidates.some(v=>v[0]===m&&v[1]===l&&Math.hypot(v[2]-x,v[3]-y)<12);
   for(const [m,l,x,y] of candidates.slice(0,2)){
    if(!Number.isFinite(x+y))continue;
    if(l&&validMap(m,0)&&!has(m,0,x,y))extra.push([1,m,0,x,y]);
    for(const z of stacked){
     if(!z.mask||z.map!==m||z.layer===l||!validMap(m,z.layer)||has(m,z.layer,x,y))continue;
     const i=Math.floor((x-z.r.x)/z.dx),j=Math.floor((y-z.r.y)/z.dy);
     if(i<0||i>=z.W||j<0||j>=z.H)continue;
     let count=0;
     for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
      const u=i+a*4,v=j+b*4;
      if(u>=0&&u<z.W&&v>=0&&v<z.H&&z.mask[u+v*z.W])count++
     }
     if(count>=8)extra.push([count/82,m,z.layer,x,y])
    }
   }
   for(const [,m,l,x,y] of extra.sort((a,b)=>b[0]-a[0]).slice(0,3))if(!has(m,l,x,y))candidates.push([m,l,x,y])
  }
  const choices=candidates?candidates.flatMap(([m,l,x,y])=>{
   const hd30=!l&&detail?.map===m&&Math.hypot(detail.cx-x,detail.cy-y)<135;
   const z=hd30?detail:stacked.find(t=>t.map===m&&t.layer===l)||atlas.find(t=>t.map===m&&t.layer===l);
   return z&&validMap(m,l)&&Number.isFinite(x+y)?[{z,x,y,kind:0}]:[]
  }):moving?[seed]:warm?focus926.filter(p=>p.z.map===seed.map&&p.z.layer===seed.layer).slice(0,1):focus926;
  function add(z,x,y,s,a){
   const q=fit(z,x,y,s,a,68);
   if(q>.23&&(seeds.length<145||q>seeds[0].q))heap(seeds,{x,y,z,s,a,q},145)
  }
  // Retain local alternatives on both sides of the snow line. This
  // search is independent of the route and its active waypoint.
  if(ridge){
   if(!snow||white<32)return;
   const z=focus926.find(t=>t.z.map===2&&!t.z.layer)?.z;
   if(!z)return;
   for(const [x,y] of [[-6820,-6346],[-8951,-6171],[-8844,-6215],[-8798,-6216]]){
    for(const s of [178,159,89,60]){
     for(let i=0;i<40;i++){
      const a=i*tau/40;
      add(z,x,y,s,a);
      if(s>=159)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)
       if(j||k)add(z,x+j*16,y+k*16,s,a)
     }
    }
   }
  }
  const sig=!ridge&&!wide&&!moving&&query(pic,w,h,c);
  const coarse=sig?pool({...sig,R:red,G:green,B:blue}):null;
  for(const p of ridge?[]:choices){
   const z=p.z;
   if(!validMap(z.map,z.layer)||wide&&(p.kind===2||z.map!==wide.map||z.layer!==wide.layer))continue;
   if(!wide&&!warm&&!candidates){
    if(z.map===36&&!mountain||z.map!==36&&(!sky&&!snow&&!dark||red>green+22&&red>blue+30))continue;
    if(z.layer&&!dark&&blue>172)continue;
    if(z.map===2&&!z.layer&&(!snow||cyan>n*.52))continue;
    if(z.map===37&&snow&&blue>green+15&&!dark||z.map===2&&green>blue-12&&cyan>n*.36)continue;
   }
   const x=warm?seed.x:p.x,y=warm?seed.y:p.y;
   if(seed?.drift31){
    if(z.layer||z.map!==2||p!==choices[0])continue;
    // Inspect a wider neighbourhood when the HUD has already moved
    // beyond the landing point. Proposals still require independent fit.
    for(const s of [178,89])for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){
     if(seed.close31?i*i+j*j>9:i*i+j*j>144||i*i+j*j<4)continue;
     add(z,x+i*s*.101,y+j*s*.101,s,0)
    }
    continue
   }
   if(candidates){
    for(const s of [60,89,178,120,147,74,105,52,165,201]){
     for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)add(z,x+.078*s*i,y+.078*s*j,s,0);
     for(let i=1;i<32;i++)add(z,x,y,s,i*tau/32);

     if(coarse)coarse.scan(z,s,x,y,Math.min(32,s*.26),'terrain926')
    }
    continue
   }
   if(moving){
    // Never extrapolate a map reading. Align this frame independently,
    // with the prior transform only defining a bounded search window.
    for(const a of [seed.a,seed.a-.13,seed.a+.13,seed.a-.29,seed.a+.29,seed.a-.49,seed.a+.49]){
     for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)
      add(z,x+i*seed.s*.072,y+j*seed.s*.072,seed.s,a)
    }
    continue
   }
   if(glare&&!warm&&z.map===2&&!z.layer){
    // Keep the strongest ice-edge alignment per cell. Do not let many
    // smooth lookalike candidates at small scales evict the snow ridges.
    let best=.28,pt;
    for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
     const X=x+8*i,Y=y+8*j;
     const val=fit(z,X,Y,178,0,142);
     if(val>best){best=val;pt={z,x:X,y:Y,s:178,a:0,q:val}}
    }
    if(pt)heap(snowline,pt,16)
   }
   if(!wide&&p.kind===0){
    // Keep a centred proposal as well as the visible landmark hypotheses.
    for(const s of z.map===36&&z.layer===221?[60,89,178,121,160]:[60,89,178,121]){
     for(let i=0;i<(z.map===37?64:40);i++){
      const a=tau*i/(z.map===37?64:40);
      add(z,x,y,s,a);
      if(z.map===37||z.layer)for(const b of icons)add(z,x-s*(b.x*Math.cos(a)-b.y*Math.sin(a)),y-s*(b.y*Math.cos(a)+b.x*Math.sin(a)),s,a)
     }
    }
   }
   if(!wide&&p.kind===2){
    for(const s of (z.layer?[86,170]:z.map===37?[168,85]:[178,60])){
     const width=!z.layer&&(z.map===37||fog)?2:1;
     for(let i=-width;i<=width;i++)for(let j=-width;j<=width;j++)add(z,x+i*s*(width===1?.085:.08),y+j*s*(width===1?.085:.08),s,0)
    }
   }
   if(!wide&&!warm&&z.map===37&&!z.layer&&icons.length&&p.kind!==1){
    // A narrow bridge or plaza can be offset from the encounter marker.
    // Keep one proposal per neighbourhood for each north-up scale.
    for(const s of [85,168]){
     let best=.35,bx,by;
     for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){
      const X=x+s*i/35,Y=y+s*j/35;
      const q=fit(z,X,Y,s,0,68);
      if(q>best){best=q;bx=X;by=Y}
     }
     if(bx!==undefined)add(z,bx,by,s,0)
    }
   }
   if(wide){
    for(const s of sizes){
     if(z.layer&&s>Math.max(z.W*z.dx,z.H*z.dy)*.84)continue;
     for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)add(z,x+j*.097*s,y+k*.097*s,s,0)
    }
   }else if(coarse){
    const floor=z.layer||z.map===37;
    for(const s of (p.kind===2&&!warm?(floor?[60,85,170]:[60,89,178]):sizes)){
     const rad=warm?.31:p.kind===2?.15:floor?.45:.21;
     coarse.scan(z,s,x,y,rad*s,'terrain926')
    }
   }else if(!p.kind){
    for(const s of [60,89,171])for(let i=0;i<16;i++)add(z,x,y,s,i*turn)
   }
  }
  if(!candidates&&!ridge&&!wide&&!warm&&cyan>n*.44&&validMap(37,0)&&icons.length){
   for(const p of choices)if(p.z.map===37&&!p.z.layer&&!p.kind)
    for(const s of [60,89,120,178])for(const b of icons)for(let i=0;i<48;i++){
     const a=tau*i/48,co=Math.cos(a),si=Math.sin(a);
     for(const shift of [-.035,.035])add(p.z,p.x-s*(co*(b.x+shift)-si*b.y),p.y-s*(co*b.y+si*(b.x+shift)),s,a)
    }
  }
  if(coarse)for(const p of coarse.queue){
   for(const da of [0,-.126,.126,-p.a])add(p.z,p.x,p.y,p.s,p.a+da)
  }

  if(!seeds.length&&!snowline.length)return;
  let active=seeds.concat(snowline).sort(rank);if(moving)active=active.slice(0,18);
  for(const [step,N,limit] of [[.063,104,52],[.032,180,20],[.016,340,12],[.008,480,8]]){
   const next=[];
   for(const p of active){
    const {x,y,a,s,z}=p;
    let q=-1,t;
    const da=wide?0:1;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-da;k<=da;k++){
     const X=x+i*step*s,Y=y+j*step*s,A=a+k*step*1.62,val=fit(z,X,Y,s,A,N);
     if(val>q){q=val;t={x:X,y:Y,s,z,a:A,q}}
    }
    if(!t)continue;
    for(const scale of [s*(1-step),s*(1+step)]){
     const val=fit(z,t.x,t.y,scale,t.a,N);if(val>t.q){t.s=scale;t.q=val}
    }
    next.push(t)
   }
   active=[];
   for(const t of next.sort(rank)){
    if(active.some(p=>p.z===t.z&&Math.hypot(p.x-t.x,p.y-t.y)<t.s*step*1.6&&Math.abs(p.s-t.s)<t.s*.075&&Math.cos(p.a-t.a)>.99))continue;
    active.push(t);if(active.length>=limit)break
   }
  }
  if(!active.length)return;
  if(seed?.drift31){
   // Fit the boundary lines on the search portion only. Reserve all
   // remaining samples for validation. No distance bonus is applied.
   for(const p of active){
    for(const d of [.023,.012]){
     const {x,y,s,a,z}=p;
     let top=-1;
     for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++){
      const X=x+i*d*s,Y=y+j*d*s,S=s*(1+d*k);
      const v=contrast(z,X,Y,S,a,480,0);
      if(v>top){p.x=X;p.y=Y;p.s=S;top=v}
     }
    }
   }
  }
  let waypoint929=false;
  for(const p of active){
   waypoint929=false;
   p.q=fit(p.z,p.x,p.y,p.s,p.a,n-480,480,true);
   if(waypoint929)p.iceIcon929=true
  }
  if(seed?.drift31)for(const t of active){
   t.q=fit(t.z,t.x,t.y,t.s,t.a,n-480,480)
  }
  const best=active.sort(rank)[0],{x,y,z,s,a,q}=best;
  const alt=active.find(t=>t.z!==z||Math.hypot(t.x-x,t.y-y)>s*.16);
  // Corroborate narrow halls against other floors with independent, finer
  // horizontal and vertical edge samples. The split must survive small shifts.
  function outline(p){
   const z=p.z,ref=z.data,W=z.W,H=z.H,co=p.s*Math.cos(p.a),si=p.s*Math.sin(p.a);
   let aa=0,bb=0,ab=0,m=0,fg=0;
   for(let i=0;i<1777;i++){
    const a=1+i*2.39996323,r=R*Math.sqrt(.052+.685*(i*.618033989%1));
    const dx=i%2?0:Math.max(2,Math.round(.041*R)),dy=dx?0:Math.max(2,Math.round(.041*R));
    const u=Math.floor(c.x+r*Math.cos(a)),v=Math.floor(c.y+r*Math.sin(a));
    if(u<0||v<0||u+dx>=w||v+dy>=h)continue;
    const k=u+w*v,h2=k+dx+w*dy;
    if(mask?.[k]||mask?.[h2])continue;
    const x=(u+.5-c.x)/R,y=(v+.5-c.y)/R;
    const X=(p.x-z.r.x+x*co-y*si)/z.dx,Y=(p.y-z.r.y+x*si+y*co)/z.dy;
    const j=X+(dx*co-dy*si)/(R*z.dx),l=Y+(dx*si+dy*co)/(R*z.dy);
    if(Math.min(X,Y,j,l)<0||Math.max(X,j)>=W||Math.max(Y,l)>=H)continue;
    const t=(X|0)+W*(Y|0),b=(j|0)+W*(l|0);
    const light=(d,i)=>.25*(d[4*i]+2*d[4*i+1]+d[4*i+2]);
    const A=light(pic,k),B=light(ref,t),C=light(pic,h2),D=light(ref,b);
    const f=Math.max(-34,Math.min(34,A-C)),g=Math.max(-34,Math.min(34,B-D));
    const weight=1/(1+((A-B)/56)**2+((C-D)/56)**2);
    aa+=f*f*weight;bb+=g*g*weight;ab+=f*g*weight;m+=weight;
    if(z.mask?.[t])fg+=weight
   }
   if(p.iceIcon929&&m>490&&aa>m*18&&bb>m*36)return ab/Math.sqrt(aa*bb);
   return m>680&&(fg>80||(ridge||candidates)&&!z.layer)&&aa>m*36&&bb>m*36?ab/Math.sqrt(aa*bb):-1
  }
  if(!wide&&dark&&red+blue<166&&green>red){
   // The light corridor and its darker rug must agree independently.
   // Use a denser grid than the texture search and compare every finalist.
   function runner(p){
    if(p.z.map!==37||!p.z.mask||p.q<.61||p.s<70||p.s>105)return 0;
    const {z,x,y,s,a}=p,co=s*Math.cos(a),si=s*Math.sin(a);
    const redBand=(d,j)=>{
     const A=d[j],B=d[j+1],C=d[j+2];
     return A-B>28&&A>128&&A<186&&C>84&&C<B+8&&C>B-14
    };
    let seen=0,shared=0,small=1,large=-1;
    for(let j=-40;j<=40;j++)for(let i=-40;i<=40;i++){
     if(i*i+j*j<108||i*i+j*j>1570)continue;
     const X=Math.floor(c.x+R*i/46),Y=Math.floor(c.y+R*j/46);
     if(X<0||X>=w||Y<0||Y>=h||!redBand(pic,4*(X+w*Y)))continue;
     seen++;
     const u=Math.floor((x+(co*i-si*j)/46-z.r.x)/z.dx);
     const v=Math.floor((y+(si*i+co*j)/46-z.r.y)/z.dy);
     if(u<0||v<0||u>=z.W||v>=z.H)continue;
     const k=u+v*z.W;
     if(z.mask[k]&&redBand(z.data,4*k)){
      shared++;const t=(i*Math.cos(a)-j*Math.sin(a))/46;small=Math.min(small,t);large=Math.max(large,t)
     }
    }
    return seen>24&&shared>=17&&large-small>.17?shared/seen:0
   }
   const rugs=active.map(p=>({p,v:runner(p)})).sort((a,b)=>b.v-a.v);
   const t=rugs[0].p,u=rugs.find(r=>r.p.z!==t.z||Math.hypot(t.x-r.p.x,t.y-r.p.y)>t.s*.18);
   if(rugs[0].v>.67&&rugs[0].v-(u?.v||0)>.30&&outline(t)>.21&&(!warm||Math.hypot(t.x-seed.x,t.y-seed.y)<t.s*.27)){
    let edge=0;
    for(let i=0;i<8;i++)edge=Math.max(edge,fit(t.z,t.x+t.s*.14*Math.cos(i*tau/8),t.y+t.s*.14*Math.sin(i*tau/8),t.s,t.a,n-480,480));
    if(t.q-edge>.022)return {...t,method:'terrain926',confidence:.79,isolated:true}
   }
  }
  if(seed?.drift31){
   if(Math.cos(a)<.99||z.layer||q<.48)return;
   // Coloured fog near a boundary can distort the mean brightness.
   // Require the road and cliff edges on disjoint samples, then check
   // the neighbourhood, including the footprint of every underground floor.
   const edgeA=contrast(z,x,y,s,a,480,0),edgeB=contrast(z,x,y,s,a,n-480,480),fresh=outline(best);
   if(edgeA<.5||edgeB<.5||fresh<.42||alt&&alt.q>q-.07)return;
   for(const f of stacked){
    if(f.map!==z.map||!f.layer||x<f.r.x||y<f.r.y||x>=f.r.x+f.dx*f.W||y>=f.r.y+f.dy*f.H)continue;
    const X=Math.floor((x-f.r.x)/f.dx),Y=Math.floor((y-f.r.y)/f.dy);
    if(f.mask?.[X+f.W*Y]||fit(f,x,y,s,a,n-480,480)>.39)return
   }
   for(let i=0;i<8;i++){
    const X=x+s*.14*Math.cos(i*tau/8),Y=y+s*.14*Math.sin(i*tau/8);
    if(contrast(z,X,Y,s,a,n-480,480)>edgeB-.17)return
   }
   return {...best,method:'drift31',isolated:true,confidence:.79}
  }
  if(ridge&&(q<.53||outline(best)<(best.iceIcon929?.32:.20)))return;
  if(q<(wide?.59:glare&&z.map===2&&!z.layer?.465:.53))return;
  let hall=false;
  if(!wide&&z.map===37&&z.mask&&dark&&q>.72&&alt&&q-alt.q>.032&&q-alt.q<.069){
   const e=outline(best);
   hall=e>.38&&e>outline(alt)+.12;
  }
  if(candidates&&q>.58&&alt&&alt.z.map===z.map&&alt.z.layer!==z.layer&&q-alt.q<.035&&Math.hypot(alt.x-x,alt.y-y)<32)return {ambiguous31:true};
  if(!hall&&alt&&q-alt.q<(q>.79?.044:.069)){
   const e=contrast(z,x,y,s,a,n-480,480);
   if(!z.mask||q<.72||q-alt.q<.035||e<.5||e-contrast(alt.z,alt.x,alt.y,alt.s,alt.a,n-480,480)<.16)return
  }
  const side=[];
  for(let i=0;i<8;i++)side.push(fit(z,x+s*.14*Math.cos(i*tau/8),y+s*.14*Math.sin(i*tau/8),s,a,n-480,480));
  side.sort((a,b)=>b-a);
  if(q-side[0]<.047||q-side[3]<.117)return;
  if(warm&&Math.hypot(x-seed.x,y-seed.y)>Math.min(42,s*.32))return;
  if(candidates){
   if(!candidates.some(([m,l,u,v])=>m===z.map&&l===z.layer&&Math.hypot(u-x,v-y)<=Math.min(40,.32*s)))return;
   if(q<.59||outline(best)<.21)return;
   for(const t of choices){
    const f=t.z;
    if(z.map!==f.map||z.layer===f.layer||Math.hypot(x-t.x,y-t.y)>60)continue;
    const rival=fit(f,x,y,s,a,n-480,480,true);
    if(rival>.52&&q-rival<.055&&outline(best)-outline({...best,z:f})<.12)return {ambiguous31:true}
   }
  }
  if(wide)return {map:z.map,layer:z.layer,x,y,s:s/R,kind:z.layer?'階層の輪郭':'ワープ周辺の地形'};
  if(moving&&!seed.terrain926&&(q<.61||Math.hypot(x-seed.x,y-seed.y)>Math.min(27,s*.25)))return;
  const stableIce=glare&&moving&&z.map===2&&!z.layer&&q-side[0]>.125&&Math.hypot(x-seed.x,y-seed.y)<s*.12;
  return {...best,method:'terrain926',isolated:true,confidence:Math.min(.88,.44+q*.60+(stableIce?.044:0))}
 }

 function sector117(v,pic,w,h,c,track=false){
  if(v.featurePoor||v.n<530||v.sd<10||Math.min(v.R,v.G,v.B)<48)return;
  const icons=symbols(pic,w,h,c).filter(e=>e.r>=.005&&e.r<=.92).sort((a,b)=>a.r-b.r).slice(0,3);
  const pool117=[];
  const prev=locked||confirmed;
  if(track&&prev?.sector117&&performance.now()-prev.at<2500){
   const {x,y,z,s,a}=prev;
   if(validMap(z.map,z.layer))for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(const da of [0,.12,-.12,.26,-.26]){
    const X=x+i*s*.055,Y=y+j*s*.055,q=score(v,z,X,Y,s,a+da,120);
    if(q>.22)heap(pool117,{x:X,y:Y,z,q,s,a:a+da,method:'sector117'},82)
   }
  }
  if(!track)for(const p of ways){
   const z=p.z,m=z.map;
   if(m!==34&&m!==36||!validMap(m,z.layer)||m===34&&(v.R>138||v.G<v.R+8||v.B<v.R+12))continue;
   // A pin can sit under the player arrow, leaving no usable symbol.
   if(!icons.length){
    for(const s of [178,88,60]){
     for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
      const x=p.x+i*s*.093,y=p.y+j*s*.093;
      for(let k=0;k<24;k++){
       const a=tau*k/24,q=score(v,z,x,y,s,a,92);
       if(q>.18)heap(pool117,{x,y,z,q,s,a,method:'sector117'},82)
      }
     }
    }
   }
   for(const icon of icons){
    for(const s of [178,88,60,105,151]){
     for(let k=0;k<32;k++){
      const a=tau*k/32,co=Math.cos(a),si=Math.sin(a),x=p.x-s*(co*icon.x-si*icon.y),y=p.y-s*(co*icon.y+si*icon.x);
      const q=score(v,z,x,y,s,a,92);
      if(q>.22)heap(pool117,{x,y,z,q,s,a,method:'sector117'},82)
     }
    }
   }
  }
  if(!pool117.length)return;
  const best=polish(v,pool117,track);
  if(!best||!best.isolated||best.q<.51)return;
  const {z,x,y,s,a}=best;
  const [r,pos,n,weight,area]=metrics89(v,z,x,y,s,a);
  if(r<.5||pos<4||n<6||weight<.51||area<.40)return;
  const ring=query(pic,w,h,c,true);
  if(!ring||ring.n<500||score(ring,z,x,y,s,a,1250)<.39)return;
  if(!icons.length){
   if(r<.625||pos<6||weight<.56||n<7||!ways.some(u=>u.z===z&&Math.hypot(u.x-x,u.y-y)<s*.24))return
  }else if(!icons.some(b=>ways.some(u=>u.z===z&&Math.hypot(u.x-x-s*(b.x*Math.cos(a)-b.y*Math.sin(a)),u.y-y-s*(b.x*Math.sin(a)+b.y*Math.cos(a)))<Math.max(7,.08*s))))return;
  const repeats=track&&prev?.z===z&&pos>=6&&r>.61&&Math.hypot(prev.x-x,prev.y-y)<.12*s&&Math.abs(s-prev.s)<s*.1;
  best.confidence=Math.min(repeats?.795:.86,.35+.7*(repeats?(best.q+r)/2:best.q*.65+r*.35));return best
 }
 // Warm-coloured platforms can be surrounded by a translucent sky instead
 // of the neutral background in the atlas. Match the footprint, then require
 // independent confirmation at projected warp positions on the same floor.
 // Where the HUD shows the scene through the sky, compare the land silhouette
 // instead of matching the background. Treat pale indoor floors separately.
 function shape928(pic,w,h,c,track=false){
  const R=c.r,prev=locked;
  if(R<46||track&&(!prev?.shape928||seq||empty||performance.now()-prev.at>1900))return;
  let dim=0,warm=0,teal=0,plain=0;
  const cloud=[];
  for(let i=0;i<2010;i++){
   const a=i*2.39996323,r=R*Math.sqrt(.031+.734*(i*.754877666%1));
   const x=Math.floor(c.x+r*Math.cos(a)),y=Math.floor(c.y+r*Math.sin(a));
   if(x<0||y<0||x>=w||y>=h)continue;
   const k=4*(x+w*y),A=pic[k],B=pic[k+1],C=pic[k+2];
   if(Math.min(A,B,C)>209||C>178&&B>157&&A<75||Math.max(A,B,C)<14)continue;
   if(A<90&&B<105&&C<90)dim++;
   if(A>106&&A>B+9&&A>C+36)warm++;
   if(B>A+20&&B>C+4&&B>80)teal++;
   if(Math.max(A,B,C)-Math.min(A,B,C)<36)plain++;
   cloud.push((x+.5-c.x)/R,(y+.5-c.y)/R,A,B,C)
  }
  const n=cloud.length/5;
  if(n<1520)return;
  const hall=dim>.42*n,peak=warm>.087*n||teal>.043*n,span=plain>n*.60;
  if(!hall&&!peak&&!span)return;
  const d=new Float32Array(cloud);
  function tone(M,r,g,b){
   if(M===1)return r>108&&g>85&&b>63&&r+8>g&&b<r+7?1:0;
   if(M===2)return r>109&&r>g+6&&r>b+39?1:g>r+21&&g>b+2&&g>81?2:0;
   return r>92&&r>b+20&&g>b+5?1:g>r+29&&b>r+31&&g>99?2:0
  }
  const probes=[];
  for(const mode of [1,2,3]){
   if(mode===1&&!hall||mode===2&&(hall||!peak)||mode===3&&(hall||!span))continue;
   const tag=new Uint8Array(n);
   let N=0;
   for(let i=0;i<n;i++){tag[i]=tone(mode,d[5*i+2],d[5*i+3],d[5*i+4]);if(tag[i])N++}
   if(N<n*.042||N>n*.82)continue;
   probes.push({mode,tag})
  }
  function measure(p,count,start=0,check=false){
   const {x,y,z,s,a,probe}=p,{mode,tag}=probe;
   const q=z.deck928||z.data,W=z.W,H=z.H,co=s*Math.cos(a),si=s*Math.sin(a);
   const X=(x-z.r.x)/z.dx,Y=(y-z.r.y)/z.dy,C=co/z.dx,D=si/z.dx,E=si/z.dy,F=co/z.dy;
   let seen=0,ref=0,both=0,color=0,coverage=0,hit=0,ochre=0,sea=0;
   for(let i=start;i<start+count;i++){
    const k=i*5,u=d[k],v=d[k+1],f=tag[i];
    if(f)seen++;
    const j=X+C*u-D*v,l=Y+E*u+F*v;
    if(j<0||l<0||j>=W||l>=H)continue;
    coverage++;
    const h=(j|0)+W*(l|0),t=4*h;
    if(q[t+3]<100||z.mask&&!z.mask[h])continue;
    const b=tone(mode,q[t],q[t+1],q[t+2]);if(!b)continue;
    ref++;
    if(f!==b)continue;
    both++;
    if(check){if(b===1)ochre++;else sea++}
    color+=1/(1+((q[t]-d[k+2])**2+(q[t+1]-d[k+3])**2+(q[t+2]-d[k+4])**2)/4400);
    if(check)hit|=1<<(Math.floor(Math.atan2(v,u)*4/Math.PI+8)&7)
   }
   if(coverage<count*.93||both<count*.018)return 0;
   if(check){
    p.twoTone=ochre>=10&&sea>=10;p.cover=both/seen;p.prec=both/ref;p.color=color/both;
    p.bins=0;for(;hit;hit&=hit-1)p.bins++
   }
   return (1.55*both+.45*color)/(seen+ref)
  }
  const seeds=[];
  function add(p){
   const q=measure(p,156);
   if(q>.40)heap(seeds,{...p,q},46)
  }
  for(const probe of probes){
   const {mode}=probe;
   for(const t of track?[prev]:focus926){
    const z=t.z;
    if((mode===2?z.map!==36||z.layer:z.map!==37||!!z.layer!==(mode===1))||!validMap(z.map,z.layer))continue;
    const angles=track?[t.a,t.a-.15,t.a+.15]:[0];
    for(const a of angles)for(const s of track?[prev.s]:mode===1?[86,66]:mode===2?[178,188]:[167,85]){
     const range=track?2:mode===1?4:3;
     const step=track?.05:mode===1?.082:.115;
     let best=.33,p;
     for(let i=-range;i<=range;i++)for(let j=-range;j<=range;j++){
      const pt={z,probe,x:t.x+i*s*step,y:t.y+j*s*step,a,s};
      const q=measure(pt,83);
      if(q>best){best=q;p=pt}
     }
     if(p)add(p)
    }
   }
  }
  let candidates=seeds.sort(rank);
  for(const [step,N,limit] of [[.055,200,18],[.027,310,12],[.013,460,8],[.006,560,6]]){
   const next=[];
   for(const p of candidates){
    let best=p,q=0;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
     const b={...p,x:p.x+i*step*p.s,y:p.y+j*step*p.s,s:p.s*(1+k*step)},m=measure(b,N);
     if(m>q){best=b;q=m}
    }
    next.push({...best,q})
   }
   candidates=[];
   for(const t of next.sort(rank)){
    if(!candidates.some(b=>b.z===t.z&&Math.hypot(b.x-t.x,b.y-t.y)<t.s*Math.max(.082,step*1.8)))candidates.push(t);
    if(candidates.length===limit)break
   }
  }
  if(!candidates.length)return;
  for(const p of candidates)p.q=measure(p,n-560,560,true);
  const b=candidates.sort(rank)[0],{z,x,y,s,a,q,probe}=b;
  const rival=candidates.find(p=>p.z!==z||Math.hypot(p.x-x,p.y-y)>s*.16);
  let side=0;
  for(let i=0;i<8;i++)side=Math.max(side,measure({...b,x:x+s*.145*Math.cos(i*tau/8),y:y+s*.145*Math.sin(i*tau/8)},n-560,560));
  // On a thin bridge, require agreement on both the stone and the
  // blue landing, plus a distinct spatial peak and a second frame.
  const bridge=probe.mode===3&&b.twoTone&&q>.658&&b.color>.70&&b.cover>.623&&b.prec>.73&&b.bins>=5&&q-side>.22&&(!rival||q-rival.q>.165);
  const isolated=probe.mode===2&&q>.92&&b.color>.78&&b.cover>.91&&b.prec>.90&&b.bins>=6;
  if(!bridge&&(q<.74||rival&&q-rival.q<.08||q-side<(isolated?.062:.085)||b.cover<.65||b.prec<.64||b.color<.56||b.bins<3))return;
  const rechecked=bridge&&track&&prev.z===z&&Math.hypot(x-prev.x,y-prev.y)<s*.11;
  return {x,y,s,a,z,q,method:'shape928',confidence:Math.min(.86,Math.max(q+.02,rechecked?.77:0)),isolated:true}
 }

 function terrace927(pic,w,h,c){
  if(!validMap(37,0)||c.r<43)return;
  const z=atlas.find(b=>b.map===37&&!b.layer);if(!z)return;
  const R=c.r,clamp=f=>Math.max(0,Math.min(1,f));
  function warmth(r,g,b){return clamp((r-b-12)/36)*clamp((r-77)/52)*clamp((g-b+2)/23)}
  const cloud=[],warps=ways.filter(p=>p.z===z);
  let count=0;
  for(let i=0;i<2160;i++){
   const a=i*2.39996323,r=R*Math.sqrt(.032+.734*(i*.75487766%1));
   const x=Math.floor(c.x+r*Math.cos(a)),y=Math.floor(c.y+r*Math.sin(a));
   if(x<0||x>=w||y<0||y>=h)continue;
   const k=4*(x+w*y),A=pic[k],B=pic[k+1],C=pic[k+2];
   if(Math.min(A,B,C)>195||C>A+36&&B>A+30&&C>165)continue;
   const v=warmth(A,B,C);
   count+=v;cloud.push((x+.5-c.x)/R,(y+.5-c.y)/R,v,A,B,C);
   if(i===199&&(count<11||count>106))return
  }
  const n=cloud.length/6;
  if(n<1390||count<n*.09||count>n*.54)return;
  const d=new Float32Array(cloud),ref=z.data;
  function match(x,y,s,N,start=0){
   let a=0,b=0,f=0,q=0;
   const u=(x-z.r.x)/z.dx,v=(y-z.r.y)/z.dy,sx=s/z.dx,sy=s/z.dy;
   for(let i=start*6;i<(start+N)*6;i+=6){
    const X=Math.floor(u+sx*d[i]),Y=Math.floor(v+sy*d[i+1]);
    if(X<0||Y<0||X>=z.W||Y>=z.H)continue;
    const k=(X+Y*z.W)*4;
    const A=d[i+2],B=warmth(ref[k],ref[k+1],ref[k+2]);
    const t=A*B;
    a+=A*A;b+=B*B;f+=t;
    if(t>.05){
     const e=(ref[k]-d[i+3])**2+(ref[k+1]-d[i+4])**2+(ref[k+2]-d[i+5])**2;
     q+=t/(1+e/4200)
    }
   }
   return (1.35*f+.65*q)/(a+b||1)
  }
  const seeds=[];
  for(const b of warps){
   if(!warps.some(t=>t!==b&&Math.hypot(b.x-t.x,b.y-t.y)<135))continue;
   for(const s of [168,86])for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){
    const x=b.x+s*i*.126,y=b.y+s*j*.126,q=match(x,y,s,128);
    if(q>.51)heap(seeds,{x,y,s,q},18)
   }
  }
  if(!seeds.length)return;
  let rows=seeds;
  for(const step of [.064,.032,.016]){
   const next=[];
   for(const p of rows){
    let best=p,q=0;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
     const x=p.x+i*step*p.s,y=p.y+j*step*p.s,s=p.s*(1+k*step),m=match(x,y,s,384);
     if(m>q){q=m;best={x,y,s,q}}
    }
    next.push(best)
   }
   rows=[];
   for(const p of next.sort(rank))if(!rows.some(t=>Math.hypot(t.x-p.x,t.y-p.y)<step*p.s*1.7&&Math.abs(p.s-t.s)<p.s*.08))rows.push(p)
  }
  for(const p of rows)p.q=match(p.x,p.y,p.s,n-384,384);
  const {x,y,s,q}=rows.sort(rank)[0];
  const rival=rows.find(p=>Math.hypot(p.x-x,p.y-y)>s*.19);
  let peak=0;
  for(let i=0;i<8;i++)peak=Math.max(peak,match(x+.15*s*Math.cos(i*tau/8),y+.15*s*Math.sin(i*tau/8),s,n-384,384));
  let marks=0;
  for(const t of warps){
   const u=(t.x-x)/s,v=(t.y-y)/s;
   if(Math.hypot(u,v)>.85||Math.hypot(u,v)<.15)continue;
   let blue=0,light=0;
   for(let i=-6;i<=6;i++)for(let j=-7;j<=7;j++){
    const X=Math.floor(c.x+R*(u+i*.014)),Y=Math.floor(c.y+R*(v+j*.014));
    if(X<0||Y<0||X>=w||Y>=h)continue;
    const k=4*(X+w*Y),A=pic[k],B=pic[k+1],C=pic[k+2];
    if(C>A+22&&B>A+12&&C>142&&B>118)blue++;
    if(A>186&&B>190&&C>185)light++
   }
   if(blue>=3&&light>=12)marks++
  }
  if(q<.75||rival&&q-rival.q<.085||q-peak<.088||marks<2)return;
  return {x,y,s,z,a:0,q,method:'terrace927',confidence:Math.min(.86,q+.018),isolated:true}
 }

 function search(pic,w,h,c,local=false){
  if(!local&&(!locked||seq||empty||locked.terrace927)){
   const deck=terrace927(pic,w,h,c);
   if(deck)return deck
  }
  if(!local&&!seed90&&locked?.shape928){const p=shape928(pic,w,h,c,true);if(p)return p}
  const recovered926=local926(pic,w,h,c);
  if(recovered926)return recovered926;
  if(locked?.color107&&!empty&&!seq&&performance.now()-locked.at<2000){
   const match=recover107(pic,w,h,c,locked);
   if(match)return match
  }
  const v=query(pic,w,h,c);if(!v)return local?undefined:terrain926(pic,w,h,c,null,seed90)||!seed90&&shape928(pic,w,h,c)||rimSearch86(pic,w,h,c);
  if(!local&&validMap(2,0)&&v.R>140&&v.G>100&&v.R>v.B+48&&(!locked||seq>0)){
   const hit=shortlist(v,pic,w,h,c,true);
   if(hit&&hit.q>.64&&hit.confidence>=.76)return hit
  }
  const now=performance.now();
  if(confirmed&&now-confirmed.at>55000)confirmed=null;
  if(locked&&seq>1&&now-locked.at>5000)locked=null;
  if(locked&&now-locked.at>15000)locked=null;
  const p=locked||confirmed;
  if(!local&&p?.sector117&&!seed90&&!v.featurePoor&&now-p.at<2500){
   const visible117=sector117(v,pic,w,h,c,true);
   if(visible117)return visible117
  }
  if(seed90&&!local&&!locked){
   const t=resume90(seed90,pic,w,h,c,v);if(t)return t
  }
  if(!local&&p?.z&&validMap(p.z.map,p.z.layer)&&now-p.at<18000&&
     !v.featurePoor&&v.n>520&&(empty||seq||now-p.at>940)&&seq%2===0){
   const {x,y,z,s,a}=p,seeds=[];
   for(let k=0;k<32;k++)for(const [i,j] of [[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
    const X=x+.097*s*i,Y=y+.097*s*j,A=a+k*tau/32,q=score(v,z,X,Y,s,A,112);
    if(q>.39)seeds.push({z,x:X,y:Y,s,a:A,q,method:'relock117'})
   }
   const fix=seeds.length&&polish(v,seeds,true);
   if(fix&&fix.isolated&&fix.q>.66&&Math.hypot(fix.x-x,fix.y-y)<.225*s){
    const [corr,good,total,weight,area]=metrics89(v,z,fix.x,fix.y,fix.s,fix.a);
    if(corr>.56&&good>=5&&total>=6&&weight>.58&&area>.48)return fix
   }
  }
  const resume89=locked?.terrain89&&!empty&&!seq&&performance.now()-locked.at<1350;
  if(resume89){
   const current=match89(pic,w,h,c,v);
   if(current)return current
  }
  const resume88=locked?.moon88&&!empty&&!seq&&validMap(40,0)&&!v.featurePoor;
  if(resume88){
   const current=moon88(pic,w,h,c,v);
   if(current)return current
  }
  // Keep the camera lock on outer terrain when the map centre stays covered.
  if(locked?.rim86&&now-locked.at<960&&!seq){
   const ring=query(pic,w,h,c,true);
   if(ring&&!ring.featurePoor&&ring.n>=530){
    const {z,x,y,a,s}=locked;
    const seeds=[];
    for(const turn of [0,.12,-.12,.28,-.28])for(const [i,j] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){
     const u=x+s*.056*i,t=y+s*.056*j,q=score(ring,z,u,t,s,a+turn,160);
     if(q>.32)seeds.push({z,x:u,y:t,s,a:a+turn,q,method:'rim86'})
    }
    if(seeds.length){
     const h=polish(ring,seeds,true);
     if(h&&h.q>.64&&h.isolated&&Math.hypot(h.x-x,h.y-y)<.13*s&&score(v,z,h.x,h.y,h.s,h.a,1100)>.34)return h
    }
   }
  }
  if(locked&&now-locked.at<960&&!seq){
   const {z,s,x,y,a,vx=0,vy=0,va=0}=locked;
   const dt=Math.min(320,now-locked.at,.22*s/(Math.hypot(vx,vy)||.001));
   const seeds=[];
   for(const lead of (Math.hypot(vx,vy)*dt>s*.045?[0,dt*.5,dt]:[0,dt]))for(const ang of [0,.083,-.083,.19,-.19,.32,-.32,.46,-.46])for(const [i,j] of [[0,0],[-1,0],[1,0],[0,-1],[0,1]]){
    const u=x+vx*lead+i*.036*s,b=y+vy*lead+j*.036*s,r=a+va*lead+ang;
    const q=score(v,z,u,b,s,r,127);
    if(q>.37)seeds.push({z,x:u,y:b,s,a:r,q,method:'follow'})
   }
   if(seeds.length){
    const best=polish(v,seeds.sort(rank).slice(0,8),true);
    if(best&&best.q>.59){if(locked.sector117)best.method="sector117";return best}
   }
  }
 // A motion forecast only seeds image matching. Re-score current terrain
 // after every turn, including after an interrupted local lock.
 if(p?.arc84&&!empty&&!seq&&now-p.at<950&&v.B-v.R>35&&v.G>130&&!v.featurePoor){
   const buf=new Float32Array(v.data.length);
   let n=0;
   for(let k=0;k<v.n*5;k+=5)if(v.data[k+1]<.015)for(let j=0;j<5;j++)buf[n++]=v.data[k+j];
   if(n>=1750){
    const arc={...v,n:n/5,data:buf.subarray(0,n)};
    const h=polish(arc,[{...p,method:'arc84',q:1}],true);
    if(h&&h.q>.625&&h.isolated&&Math.hypot(h.x-p.x,h.y-p.y)<.087*p.s&&score(v,h.z,h.x,h.y,h.s,h.a,1250)>.41){
     h.confidence=Math.min(.84,h.confidence);return h
    }
   }
  }
 if(p&&!empty&&seq<=1&&now-p.at<1850&&!v.featurePoor){
  const {x,y,vx=0,vy=0,va=0,a,s}=p;
  const dt=Math.min(500,now-p.at,.46*s/(Math.hypot(vx,vy)||.001));
  const seeds=[],refs=[p.z];
  const adjacent=atlas.find(z=>z.map===p.z.map&&z.layer===p.z.layer);
  if(adjacent&&adjacent!==p.z)refs.push(adjacent);
  if(detail&&detail.map===p.z.map&&!p.z.layer&&!refs.includes(detail))refs.push(detail);
  for(const z of refs)for(const lead of Math.hypot(vx,vy)*dt>.05*s?[dt,0]:[0]){
   const ox=x+vx*lead,oy=y+vy*lead;
   for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){
    const u=ox+s*.091*i,t=oy+s*.091*j;
    const n=Math.abs(i)+Math.abs(j)<3?48:24;
    for(let k=0;k<n;k++){
     const r=a+va*lead+tau*k/n,q=score(v,z,u,t,s,r,96);
     if(q>.29)seeds.push({z,x:u,y:t,s,a:r,q,method:'turn84'})
    }
   }
  }
  if(seeds.length){
   const hit=polish(v,seeds,true);
   if(hit&&hit.q>.605&&hit.isolated&&Math.abs(hit.s/s-1)<.10)return hit
  }
 }
 // Sprint, mounts and combat can change minimap zoom abruptly. Confirm
 // at the new scale around the last measured position before a global pass.
 if(p&&!empty&&seq<=2&&now-p.at<4300&&!v.featurePoor){
  const z=detail&&detail.map===p.z.map&&!p.z.layer?detail:p.z;
  const seeds=[];
  for(const s of [59,72,82,91,103,118,135,149,161,173]){
   if(Math.abs(s/p.s-1)<.09)continue;
   const step=s*.070,limit=Math.min(14,Math.ceil(105/step));
   for(let j=-limit;j<=limit;j++)for(let i=-limit;i<=limit;i++){
    const x=p.x+step*i,y=p.y+step*j;
    for(const a of [p.a,0,p.a+.13,p.a-.13,p.a+.29,p.a-.29]){
     const q=score(v,z,x,y,s,a,112);
     if(q>.20)seeds.push({z,x,y,s,a,q,method:'scale84'})
    }
   }
  }
  if(seeds.length){
   const hit=polish(v,seeds,true);
   if(hit&&hit.q>.585&&hit.isolated)return hit
  }
 }
 // White combat effects often sweep across only the lower minimap.
 // Match the clear arc independently, then check the full terrain again.
 if(p&&!empty&&now-p.at<6800&&seq<4&&v.B>v.R+35&&v.G>130&&!v.featurePoor){
  const z=detail&&detail.map===p.z.map&&!p.z.layer?detail:p.z;
  const buf=new Float32Array(v.data.length);
  let n=0;
  for(let k=0;k<v.n*5;k+=5)if(v.data[k+1]<.015){
   for(let j=0;j<5;j++)buf[n++]=v.data[k+j]
  }
  if(n>=1750){
   const arc={...v,n:n/5,data:buf.subarray(0,n)},seeds=[];
   for(const s of new Set([p.s,59,89,119,149,172])){
    const step=s*.065,limit=Math.min(11,Math.ceil(90/step));
    for(let j=-limit;j<=limit;j++)for(let i=-limit;i<=limit;i++){
     const x=p.x+step*i,y=p.y+step*j;
     for(const a of [p.a,0,p.a+.19,p.a-.19]){
      const q=score(arc,z,x,y,s,a,160);
      if(q>.34)seeds.push({z,x,y,s,a,q,method:'arc84'})
     }
    }
   }
   const best=polish(arc,seeds,true);
   if(best&&best.q>.61&&best.isolated&&score(v,z,best.x,best.y,best.s,best.a,1250)>.40){
    best.confidence=Math.min(.84,best.confidence);return best
   }
  }
 }
  if(p&&!empty&&seq<=1){
   const moving=snow107(pic,w,h,c,v,p)||motion107(pic,w,h,c,v,p);
   if(moving)return moving
  }
  // An abrupt scale change can hide one frame. Give a recently
  // confirmed moving player a short local retry before the global scan.
  if(!local&&locked&&confirmed&&!empty&&!seq&&!failures&&performance.now()-locked.at<800&&
     (v.B>v.R+32&&v.G>125||v.R>v.B+40&&v.R>122)){
   return
  }
  if(!local&&pairs.length){
   let hit=validMap(2,0)&&landmarkPair(pic,w,h,c,v);
   if(!hit&&v.R>105&&v.B>160&&v.B-v.R>25&&c.r>=70&&c.r<=120&&validMap(2,0)){
    // Template correlation is sensitive to subpixel resampling.
    for(const [dx,dy] of [[0,0],[-1,0],[1,0],[0,-1],[0,1]]){
     hit=landmarkPair(pic,w,h,{...c,x:c.x+dx,y:c.y+dy,pad:true},v);
     if(hit)break
    }
   }
   if(hit)return hit
  }
  if(p&&!empty&&(seq===0||seq<3&&now-p.at<1700)){
   const hit=around(v,p);if(hit)return hit
  }
  if(!empty&&p&&now-p.at>=3000&&now-p.at<5000&&seq%3===1){
   const expanded=pool(v);
   expanded.scan(p.z,p.s,p.x,p.y,1.8*p.s,'follow');
   const candidate=expanded.finish();
   if(candidate&&candidate.q>.65&&candidate.isolated)return candidate
  }
  if(p&&seq<2&&!empty){
   const range=pool(v);
   const adjacent=atlas.find(z=>z.map===p.z.map&&z.layer===p.z.layer);
   for(const z of new Set([p.z,adjacent]))if(z)range.scan(z,p.s,p.x,p.y,1.16*p.s,'follow');
   const hit=range.finish();if(hit&&hit.q>.54)return hit
  }
  if(local)return;
  if(!resume88&&validMap(40,0)&&!v.featurePoor){
   const moon=moon88(pic,w,h,c,v);
   if(moon)return moon
  }
  if(seq%2===0||v.featurePoor){
   const hit926=terrain926(pic,w,h,c,null,seed90);if(hit926)return hit926;
   if(!seed90){const f=shape928(pic,w,h,c);if(f)return f}
  }
  if(v.featurePoor)return rimSearch86(pic,w,h,c);
  if((seq%2===0||p?.sector117)&&(validMap(34,0)||validMap(36,0)||mode.map===34||mode.map===36)){
   const extra117=sector117(v,pic,w,h,c);if(extra117)return extra117
  }
  const round=seq++;
  if(routeHints80.length&&(!p||empty||round>0)&&round%3!==2){
   const q80=pool(v);
   for(const [m,l,x,y] of routeHints80){
    const z=atlas.find(z=>z.map===m&&z.layer===l);
    if(!z||!Number.isFinite(x+y)||mode.mode!=='auto'&&(m!==mode.map||mode.mode==='pin'&&l!==mode.layer))continue;
    for(const scale of new Set([p?.s||60,...(m===36?[87,164,178,60]:round%3?[73,103,150]:[60,90,178])]))
     q80.scan(z,scale,x,y,Math.min(40,.34*scale),'returnWarp')
   }
   const candidate=q80.finish();
   if(candidate&&candidate.q>.77&&candidate.isolated)return candidate
  }
  if((round>0||empty)&&trail.length&&round%4<2){
   const range=pool(v);
   for(const t of trail){
    if(now-t.at>90000)continue;
    const {x,y,s,z,vx=0,vy=0}=t;
    const lead=Math.min(420,s*.38/(Math.hypot(vx,vy)||.001));
    range.scan(z,s,x+vx*lead,y+vy*lead,s*.34,'trail')
   }
   const t=trail[0];
   if(now-t.at<90000){
    const near=ways.filter(q=>q.z.map===t.z.map&&q.z.layer===t.z.layer).sort((a,b)=>dist(a,t)-dist(b,t)).slice(0,10);
    for(const q of near)range.scan(q.z,t.s,q.x,q.y,t.s*.36,'returnWarp')
   }
   const hit=range.finish();
   if(hit&&hit.q>.69&&hit.isolated)return hit
  }
  if((returns.length||saved.length)&&round%2===0){const again=revisit(v);if(again)return again}
  if(round%2===0&&bank.length){
   const place=shortlist(v,pic,w,h,c);
   if(place&&place.confidence>=.75)return place;
   const rim=rimSearch86(pic,w,h,c);
   if(rim)return rim;
   if(!resume89&&floors89?.length){
    const second=match89(pic,w,h,c,v);
    if(second)return second
   }
   if(place)return place
  }
  if(round%2===0&&floorBank88.length&&(v.B>v.R+8||mode.map===40)){
   const floor=floor88(pic,w,h,c,v);if(floor)return floor
  }
  if(fast){
   if(mode.hints)postMessage({hint:'地形を照合中 ・ ミニマップの向きと倍率を確認しています'});
   v.beacons=symbols(pic,w,h,c);
   if(round%4===0&&v.R>135&&v.B>164&&v.beacons.length){
    const nearby=bySymbol(v,v.beacons.slice(0,2),[52,60,73,85,95,103,119,150,165,178,194],true);
    if(nearby&&nearby.q>.66&&nearby.isolated)return nearby
   }
   if(detail&&round%2===0){
    const q=pool(v);
    for(const s of [60,89,103,178])q.scan(detail,s,detail.cx,detail.cy,Math.min(158,detail.half-.9*s),'detailSpin');
    const hit=q.finish();
    if(hit&&hit.q>.66)return hit
   }
   return round%2?recovery(v,round,p):indexed(v,round);
  }
  if(detail&&(round%3===0||empty)){
   const quick=pool(v);
   const scales=[...new Set([p?.s||60,60,90,178,73,118])];
   for(const s of scales)quick.scan(detail,s,detail.cx,detail.cy,Math.min(190,detail.half-.9*s),'detailSpin');
   const hot=quick.finish();if(hot&&hot.q>.61)return hot
  }
  if(stacked.length){
   v.beacons=symbols(pic,w,h,c);
   const rooms=pool(v);
   for(const z of stacked)for(const s of (round%2?[48,72,107,157]:[60,72,87,178]))rooms.scan(z,s,0,0,0,'room');
   const room=rooms.finish();if(room&&room.q>.51)return room
  }
  // After a loading screen or an abrupt terrain change, compare destinations
  // across maps before spending time on the previous region's dense references.
  if(!p&&round===0&&landmarks.length){
   const matched=pool(v);
   for(const {z,x,y} of landmarks){
    matched.scan(z,z.map===7||z.map===9?178:60,x,y,(z.map===7||z.map===9?28:13),'sites')
   }
   const best=matched.finish();if(best&&best.q>.665)return best
  }
  if(mode.mode==='auto'){
   if(mode.hints)postMessage({hint:empty||confirmed?'移動先を探索中 ・ テイワットと独立マップを照合中…':'ワープ地点と周辺の地形を照合中…'});
   const sizes=round%2?[51,72,117,152,205]:[60,90,178];
   if(confirmed&&round===0&&!sizes.some(s=>Math.abs(confirmed.s-s)<s*.08))sizes.push(Math.round(confirmed.s));
   const fast=pool(v);
   for(const p of ways)for(const s of sizes)fast.scan(p.z,s,p.x,p.y,s*.31,'arrival');
   const hit=fast.finish();if(hit&&hit.q>.52)return hit;
   const point=bySymbol(v,[{x:0,y:0}],sizes);
   if(point&&point.q>.61)return point;
   if((!confirmed||confirmed.z.map===2||round>0)&&round%2===0){
    const islands=pool(v);
    for(const z of atlas)if(z.map!==2)for(const s of sizes)islands.scan(z,s,0,0,0,'island');
    const next=islands.finish();if(next&&next.q>.56)return next
   }
  }
  const scales=[[60,178],[90,151,198],[70,120,225],[51,164],[83,105,135],[55,65,190]][round%6];
  if(mode.hints)postMessage({hint:confirmed&&round===0?'直前の地形とワープ地点を照合中…':'ミニマップの向きとワープの印を照合中…'});
  if(confirmed&&round===0&&!empty){
   const {z,x,y,s}=confirmed;
   const near=pool(v);
   for(const pt of ways)if(pt.z.map===z.map&&Math.hypot(pt.x-x,pt.y-y)<1600)near.scan(pt.z,s,pt.x,pt.y,.31*s,'nearWarp');
   const close=near.finish();if(close)return close
  }
  if(ways.length){
   const icons=symbols(pic,w,h,c);
   if(!icons.length||empty)icons.push({x:0,y:0});
   if(icons.length){
    const hit=bySymbol(v,icons,scales);
    if(hit&&hit.q>.62)return hit
   }
  }
  if((empty||confirmed||round===0)&&round%3===0&&ways.length){
   const warp=pool(v),sizes=confirmed?[confirmed.s,...scales]:scales;
   for(const p of ways)for(const s of sizes)warp.scan(p.z,s,p.x,p.y,s*.225,'warp');
   const hit=warp.finish();if(hit)return hit
  }
  if(localRefs.length){
   const close=pool(v);
   for(const z of localRefs){
    if(z.W>500)continue;
    for(const s of scales)close.scan(z,s,z.ox+208,z.oy+208,Math.min(.74*s,58),'detailSpin')
   }
   const hit=close.finish();if(hit&&hit.q>.76)return hit
  }
  const details=localRefs.filter(z=>z.W>500);
  if(details.length&&round%4===0){
   const focus=pool(v);
   for(const z of details)for(const s of [60,178])focus.scan(z,s,0,0,0,'detailSpin');
   const hit=focus.finish();if(hit&&hit.q>.64)return hit
  }
  if(mode.hints)postMessage({hint:mode.mode==='auto'?'広域を探索中 ・ 独立マップと各階層を含みます':'指定した地図の中で向きと地形を照合中…'});
  if(landmarks.length&&round%2===0){
   const field=pool(v);
   for(const {z,x,y} of landmarks)for(const s of scales)field.scan(z,s,x,y,.115*s,'spin');
   const hit=field.finish();if(hit&&hit.q>.565)return hit
  }
  const global=pool(v);
  for(const z of atlas)for(const s of scales)global.scan(z,s,0,0,0,'spin');
  for(const z of localRefs)if(z.W>500&&round%4!==0)for(const s of scales)global.scan(z,s,0,0,0,'spin');
  const result=global.finish();return result&&result.q>=.56?result:undefined
 }
// North-up world map. The cursor is only the origin of the image transform.
// Do not use route targets as a match, or put these frames in terrain history.
function wide90({pic,w,h,map,layer,cx,cy}){
 const z=atlas.find(t=>t.map===map&&t.layer===layer);
 if(!z)return {msg:'このマップ・階層は追従範囲外です。追従範囲を確認してください。'};
 if(cx<76||cx>w-76||cy<76||cy>h-76)return {msg:'自分の矢印を中央に寄せてから、撮り直してください。'};
 const xy=(x,y)=>4*((x|0)+(y|0)*w);
 const points=[],water=[];let land=[];
 let r=0,g=0,b=0,ss=0;
 for(let i=0;i<5500;i++){
  const a=i*2.39996323,d=26+Math.sqrt(((i*7919)%5501)/5501)*235;
  const u=d*Math.cos(a),v=d*Math.sin(a),X=cx+u,Y=cy+v;
  if(X<3||Y<3||X>=w-3||Y>=h-3)continue;
  const j=xy(X,Y),R=pic[j],G=pic[j+1],B=pic[j+2];
  if(Math.min(R,G,B)>191||Math.max(R,G,B)<28||B>226&&G>178&&R<85)continue;
  points.push([u,v,R,G,B]);r+=R;g+=G;b+=B;ss+=R*R+G*G+B*B;
  if(G>R+20&&B>R+34&&R<116&&B>G-14)water.push([u,v]);
 }
 if(map===2||map===36||map===37){
  const coast=contour929(pic,w,h,{x:cx,y:cy,r:250},{map,layer});
  if(coast)return coast;
  const match=terrain926(pic,w,h,{x:cx,y:cy,r:layer?125:250},{map,layer});
  if(match)return match
  if(layer){
   const close=terrain926(pic,w,h,{x:cx,y:cy,r:83},{map,layer});
   if(close)return close
  }
 }
 const n=points.length;
 if(n<1800)return {};
 // For sparse offshore terrain, independently measure the long straight
 // edge, island footprint and open water, then solve scale and translation.
 if(map===2&&!layer&&island71&&water.length>n*.66){
  const ref=island71,m=.3613,edge=[];
  const wet=j=>pic[j+1]>pic[j]+20&&pic[j+2]>pic[j]+30&&pic[j]<125;
  for(let x=3;x<w-3;x+=2)for(let y=6;y<h-6;y++){
   const j=xy(x,y),R=pic[j],G=pic[j+1],B=pic[j+2],u=x-cx,v=y-cy;
   if(u*u+v*v<16*16)continue;
   if(R>66&&G>54&&B<R+8&&R>=G-12&&G>B-12&&R+G+B<689&&u*u+v*v<157**2)land.push([u,v]);
   if(R>132&&R>G+16&&G>B+15&&y<h-20&&wet(j+72*w)||R>42&&G-R<57&&B-R<64&&wet(j-20*w)&&wet(j+20*w)&&2*R-pic[j-20*w]-pic[j+20*w]>32)
    edge.push([u,v])
  }
  if(edge.length>=55&&land.length>36&&land.length<17000){
   const hist=new Uint16Array(h+600);
   for(const [u,v] of edge){const k=Math.round(v-m*u)+h;for(let i=-2;i<=2;i++)hist[k+i]++}
   let k=h-45;for(let i=0;i<h-45;i++)if(hist[i]>hist[k])k=i;
   const line=k-h,inliers=edge.filter(([u,v])=>Math.abs(v-m*u-line)<3);
   const cols=new Set(inliers.map(q=>q[0]));
   if(cols.size>46&&new Set(inliers.map(q=>Math.floor(q[0]/37))).size>=4){
    land=land.filter(([x,y])=>y-m*x-line>18&&Math.hypot(x,y)<Math.min(155,-line*.65));
    let U=0,V=0;
    for(const [u,v]of land){U+=u;V+=v}U/=land.length;V/=land.length;
    const size=(161-m*167+46.54)/(V-m*U-line);
    let fit,other=[];
    if(size>.28&&size<3.6){
     const sample=land.filter((_,i)=>!(i%Math.ceil(land.length/350)));
     const test=water.filter(([u,v])=>Math.hypot(u-U,v-V)*size<62);
     for(let s=size*.76;s<size*1.24;s+=size*.015)
      for(let x=Math.round(167-U*s)-25;x<=167-U*s+25;x+=1.5){
       const y=m*x-46.54-s*line;
       if(Math.hypot(x-168,y-168)>69)continue;
       let ok=0,bad=0;
       function island(u,v){
        const i=Math.floor(x+s*u),j=Math.floor(y+s*v),a=4*(i+j*336);
        return i>=0&&i<336&&j>=0&&j<336&&ref.data[a]>ref.data[a+2]-6&&ref.data[a]>70
       }
       for(const p of sample)if(island(p[0],p[1]))ok++;
       for(const p of test)if(island(p[0],p[1]))bad++;
       const q=ok/sample.length-bad/Math.max(12,test.length*.12);
       const t={x,y,s,q};other.push(t);if(!fit||q>fit.q)fit=t
      }
     if(fit&&fit.q>.64&&test.length>=25&&land.length*2*fit.s**2>265&&land.length*2*fit.s**2<2470&&
       !other.some(t=>t.q>fit.q-.12&&Math.hypot(t.x-fit.x,t.y-fit.y)>12))
      return {x:ref.r.x+fit.x,y:ref.r.y+fit.y,s:fit.s,map,layer,kind:'島の輪郭と境界線'}
    }
   }
  }
 }
 const sd=Math.sqrt(Math.max(0,(ss/n-(r*r+g*g+b*b)/(n*n))/3));
 if(sd<12||water.length>n*.91)return {};
 // Coarse search at several zoom levels. Reject empty or transparent space
 // early. Multiple competing regions survive until dense verification.
 const W=z.W,H=z.H,P=z.data,bank=[];
 const M=24,off=new Int32Array(M*2),rgb=new Uint8Array(M*3);
 for(let j=0;j<M;j++)rgb.set(points[j].slice(2),j*3);
 for(let s=.40;s<=3.4;s*=1.19){
  const keep=[],step=Math.max(5,Math.round(26*s/z.dx));
  for(let j=0;j<M;j++){off[j*2]=Math.round(points[j][0]*s/z.dx);off[j*2+1]=Math.round(points[j][1]*s/z.dy)}
  for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step){
   if(P[4*(x+y*W)+3]<108)continue;
   let err=0,lim=keep.length<70?M*105:-keep[0].q;
   for(let j=0;j<M&&err<lim;j++){
    const X=x+off[2*j],Y=y+off[2*j+1],k=(X+W*Y)*4;
    if(X<0||Y<0||X>=W||Y>=H||P[k+3]<108){err+=158;continue}
    err+=Math.min(158,Math.abs(P[k]-rgb[3*j])+Math.abs(P[k+1]-rgb[3*j+1])+Math.abs(P[k+2]-rgb[3*j+2]))
   }
   if(err<lim)heap(keep,{x:(x+.5)*z.dx,y:(y+.5)*z.dy,s,q:-err},70)
  }
  bank.push(...keep)
 }
 function fit(x,y,s,count,report=false){
  let cost=0,A=0,B=0,C=0,D=0,E=0,F=0,hits=0;
  for(let i=0;i<count;i++){
   const p=points[i],X=Math.floor((x+s*p[0])/z.dx),Y=Math.floor((y+s*p[1])/z.dy),k=4*(X+W*Y);
   if(X<0||Y<0||X>=W||Y>=H||P[k+3]<108){cost+=119;continue}
   const d=Math.abs(p[2]-P[k])+Math.abs(p[3]-P[k+1])+Math.abs(p[4]-P[k+2]);
   cost+=Math.min(119,d);
   if(report){
    if(d<72)hits++;
    const a=p[2]+2*p[3]+p[4],b=P[k]+2*P[k+1]+P[k+2],v=1/(1+(d/97)**2);
    A+=v*a;B+=v*b;C+=v*a*a;D+=v*b*b;E+=v*a*b;F+=v
   }
  }
  if(report)return {hit:hits/count,corr:(E*F-A*B)/Math.sqrt((C*F-A*A)*(D*F-B*B))};
  return 1-cost/(count*119)
 }
 let pool90=bank;
 for(const [step,N,K]of [[14,79,80],[7,185,30],[3.5,370,15],[1.75,744,10],[.65,1500,8]]){
  const hits=[];
  for(let p of pool90){
   let t={q:0};
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
    const x=p.x+i*step*p.s,y=p.y+j*step*p.s,s=p.s*(1+k*step/162),q=fit(x,y,s,N);
    if(q>t.q)t={x,y,s,q}
   }
   if(t.q)hits.push(t)
  }
  pool90=[];
  for(const p of hits.sort(rank)){
   if(!pool90.some(t=>Math.hypot(t.x-p.x,t.y-p.y)<Math.max(8,step*1.8)*p.s))pool90.push(p);
   if(pool90.length>=K)break
  }
 }
 const t=pool90[0];if(!t)return {};
 const {x,y,s}=t,q=fit(x,y,s,n),{hit,corr}=fit(x,y,s,n,true);
 const second=pool90.find(p=>Math.hypot(p.x-x,p.y-y)>Math.max(14,20*s));
 const side=Array.from({length:8},(_,i)=>fit(x+27*s*Math.cos(i*tau/8),y+27*s*Math.sin(i*tau/8),s,880)).sort((a,b)=>b-a);
 if(q>.53&&hit>.62&&corr>.73&&q-side[0]>.048&&q-side[3]>.093&&(!second||q-second.q>.077))
  return {map,layer,x:z.r.x+x,y:z.r.y+y,s,kind:'周辺の地形'};
 return {}
}
function resume90(d,pic,w,h,c,v){
 const z=atlas.find(t=>t.map===d.map&&t.layer===d.layer);
 if(!z||!validMap(d.map,d.layer)||!v||v.featurePoor)return;
 const p=pool(v);
 for(const ref of [z,...stacked.filter(t=>t.map===d.map&&t.layer===d.layer)])
  for(const s of [46,52,61,73,86,103,120,145,168,190,216])
   p.scan(ref,s,d.x,d.y,Math.min(47,.32*s),'manual');
 const t=p.finish();
 if(t&&t.isolated&&t.confidence>=.75&&t.q>.65&&Math.hypot(t.x-d.x,t.y-d.y)<Math.min(48,t.s*.38))
  return {...t,method:'wide90'}
}

 // First compare compact rings around every eligible surface warp. Only
 // a distinct cross-map winner can request a fresh full-resolution fit.
 // Try the already resident base at north-up orientation while the broad
// search has no starting point. No downloads or new atlas are required.
// This only nominates a search region for verify33 on the following frame.
async function visibleSurface(v,alive,job){
 const peaks=[];
 for(const z of refs){
  if(z.layer||!validMap(z.map,0))continue;
  const {W,H,data,dx,dy}=z;
  const bands=z.map===40?[103,56,85,178]:z.map===37||z.map===34?[85,56,178]:[178,89,60];
  let started=performance.now();
  for(const s of bands){
   if(!alive())return;
   const edge=Math.ceil(s*.73/Math.min(dx,dy))+1;
   if(Math.min(W,H)<=2*edge)continue;
   const gap=Math.max(2,Math.round(s*.106/dx));
   const batch=[],n=24,delta=new Int32Array(n),r=new Int32Array(n),g=new Int32Array(n),b=new Int32Array(n);
   for(let k=0;k<n;k++){
    const t=5*k;
    delta[k]=4*(Math.round(s*v.data[t]/dx)+W*Math.round(s*v.data[t+1]/dy));
    r[k]=v.data[t+2];g[k]=v.data[t+3];b[k]=v.data[t+4]
   }
   for(let j=edge;j<H-edge;j+=gap){
    if(performance.now()-started>=12){
     await new Promise(res=>setTimeout(res,12*job.duty));if(!alive())return;
     started=performance.now()
    }
    for(let i=edge;i<W-edge;i+=gap){
     const at=4*(i+j*W);if(data[at+3]<114)continue;
     const limit=batch.length<380?n*94:-batch[0].q;
     let cost=0;
     for(let k=0;k<n;k++){
      const p=at+delta[k];
      cost+=Math.min(149,Math.abs(data[p]-r[k])+Math.abs(data[p+1]-g[k])+Math.abs(data[p+2]-b[k]));
      if(cost>=limit)break
     }
     if(cost<limit)heap(batch,{z,x:z.r.x+(i+.5)*dx,y:z.r.y+(j+.5)*dy,s,a:0,q:-cost,method:'index'},380)
    }
   }
   for(const t of batch)t.q=score(v,z,t.x,t.y,t.s,0,180);
   const ranked=batch.sort(rank).slice(0,20);
   if(!(ranked[0]?.q>.31))continue;
   const hit=polish(v,ranked,false);
   if(hit)peaks.push({map:z.map,layer:0,x:hit.x,y:hit.y,a:hit.a,s:hit.s,q:hit.q})
  }
 }
 const [p,other]=peaks.sort(rank);
 if(p&&p.q>.65&&p.q-(other?.q??-1)>.09)return p
}

// Warp anchors on non-surface maps are kept in separate, transparent
// textures. Compare them in the original coordinate frame with a margin.
// Only propose a region. Never display a position from this pass.
async function roomWarps(v,alive){
 const root=assets32,groups=new Map(),rows=[];
 for(const [m,l,x,y] of root.ways){
  if(!l||!validMap(m,l))continue;
  const key=m+'/'+l;
  if(!root.images[key])continue;
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push([x,y])
 }
 if(!groups.size)return;
 const keys=[...groups.keys()].sort(),paths=keys.map(k=>root.images[k]),read=sweepAssets(paths,mode.mode==='auto');
 const cv=new OffscreenCanvas(1,1),g=cv.getContext('2d',{willReadFrequently:true});
 let ts=performance.now();
 try{
  for(let i=0;i<keys.length;i++){
   if(!alive())return;
   const key=keys[i],[map,layer]=key.split('/').map(Number);
   const r=root.maps[map].layers[layer],dx=map===2?2.5:1.75,pad=135;
   const src=await read(paths[i],i);if(!alive())return;
   const im=await createImageBitmap(src);
   try{
    for(const [x,y] of groups.get(key)){
     const W=Math.ceil(2*pad/dx),H=W;
     if(cv.width!==W)cv.width=cv.height=W;
     g.clearRect(0,0,W,H);
     g.drawImage(im,(r.x-x+pad)/dx,(r.y-y+pad)/dx,r.w/dx,r.h/dx);
     const data=g.getImageData(0,0,W,H).data,mask=new Uint8Array(W*H);
     for(let b=0;b<mask.length;b++){
      const j=b*4;mask[b]=data[j+3]>114?1:0;
      if(!mask[b]){data[j]=data[j+1]=data[j+2]=24;data[j+3]=255}
     }
     const z={map,layer,W,H,r:{x:x-pad,y:y-pad},dx,dy:dx,data,mask};
     const p=pool(v);
     for(const s of map===40?[103,56,85,178]:[85,60,178])p.scan(z,s,x,y,Math.min(46,s*.5),'room');
     const batch=[];
     for(const q of p.queue){
      let best=.26,a;
      for(const ang of [q.a,q.a-.122,q.a+.122,0]){
       const value=score(v,z,q.x,q.y,q.s,ang,82);
       if(value>best){best=value;a=ang}
      }
      if(a!=null)batch.push({...q,q:best,a})
     }
     if(!batch.length)continue;
     const t=polish(v,batch.sort(rank).slice(0,12),false);
     if(t)rows.push({map,layer,x:t.x,y:t.y,s:t.s,a:t.a,q:t.q})
    }
   }finally{im.close()}
   if(performance.now()-ts>=14){await new Promise(r=>setTimeout(r,10));ts=performance.now()}
  }
 }finally{cv.width=cv.height=1}
 const [p,q]=rows.sort(rank);
 if(p&&p.q>.59&&p.q-(q?.q??-1)>.09)return p
}

 async function anchors33(v,alive){
  const root=assets32,rows=[];
  const cv=new OffscreenCanvas(1,1),g=cv.getContext('2d',{willReadFrequently:true});
  try{
   const surfaces=Object.entries(root.images).filter(([k])=>k.endsWith('/0')&&!refs.some(z=>z.key===k)).map(([,src])=>src);
   sourceT1.ahead(surfaces);
   for(const [key,src] of Object.entries(root.images)){
    const [m,l]=key.split('/').map(Number);
    if(l||!validMap(m,l)||!alive())continue;
    const points=root.ways.filter(t=>t[0]===m&&!t[1]);
    if(!points.length)continue;
    let z=refs.find(a=>a.key===key);
    if(!z){
     const r=root.maps[m].layers[0],unit=m===2?6:m===40?5:3;
     const W=Math.ceil(r.w/unit),H=Math.ceil(r.h/unit);
     if(W*H>3600000)continue;


     const im=await createImageBitmap(await sourceT1.read(src),{resizeWidth:W,resizeHeight:H,resizeQuality:'low'});
     try{cv.width=W;cv.height=H;g.drawImage(im,0,0)}finally{im.close()}
     z={map:m,layer:0,r,W,H,dx:r.w/W,dy:r.h/H,data:g.getImageData(0,0,W,H).data}
     cv.width=cv.height=1
    }
    const p=pool(v);
    const scales=m===40?[103,52,85,178]:m===34||m===37?[85,60,178]:[178,89,60];
    let ts=performance.now();
    for(const [,l,x,y] of points){
     for(const s of scales)p.scan(z,s,x,y,Math.min(45,s*.44),'arrival');
     if(performance.now()-ts>=12){
      await new Promise(r=>setTimeout(r,12));
      if(!alive())return;ts=performance.now()
     }
    }
    const batch=[];
    for(const pnt of p.queue){
     let best=.18,angle;
     for(const a of [pnt.a,pnt.a-.122,pnt.a+.122]){
      const q=score(v,z,pnt.x,pnt.y,pnt.s,a,82);
      if(q>best){best=q;angle=a}
     }
     if(angle!=null)batch.push({...pnt,q:best,a:angle})
    }
    const t=polish(v,batch.sort(rank).slice(0,26),false);
    if(t)rows.push({map:m,layer:0,x:t.x,y:t.y,s:t.s,a:t.a,q:t.q});
    await new Promise(r=>setTimeout(r,12));
    if(!alive())return
   }
  }finally{cv.width=cv.height=1}
  const [p,q]=rows.sort(rank);
  if(p&&p.q>.59&&p.q-(q?.q??-1)>.09)return p
 }
 // One reusable WASM arena. No decoded image or index is kept by the shortlist.
 function start33(){
  if(fast)return;
   const bin=Uint8Array.from(atob('AGFzbQEAAAABLANgCX9/f39/f39/fwF/YAt/f39/f39/f39/fwBgDH9/f39/fX19fX19fwF9AwQDAAECBQMBABAGCQF/AUGAgMAACwcjBAZtZW1vcnkCAAhpbmRleG1hcAAABXF1ZXJ5AAEDZml0AAIK9BIDlQQBEX8jgICAgABBwAFrIgkkgICAgABBACEKAkAgAiAEayILIARMDQAgASAEayEMQQAhCiAEIQ0CQANAAkAgDCAETA0AIA0gAWwhDiAEIQ8DQAJAIAAgDyAOaiICQQJ0aiIQQQNqLQAAQdoASQ0AAkAgCEUNACAIIAJqLQAARQ0BC0GACCERQQAhEkEAIRNBACEUQQAhFUEAIRYDQCAJIBJqIBAgBSASaigCAGoiAi0AASIXQQF0IAItAAAiGGogAi0AAiIZaiICNgIAIAIgESACIBFIGyERIAIgEyACIBNKGyETIBYgGWohFiAVIBdqIRUgFCAYaiEUIBJBBGoiEkHAAUcNAAsgEyARayIZQStIDQBBACECIAkhEkEAIRFBACETA0BBASACdCIXQQAgEigCACASQcAAaigCACIYShsgE3IhEyAXQQAgGCACQRBxIAJBA2pBD3FyQQJ0IAlqQcAAaigCAEobIBFyIREgEkEEaiESIAJBAWoiAkEgRw0ACyAKIAdODQQgBiAKQQR0aiICIBlBAnY6AA8gAiAWQRhqQTBuOgAOIAIgFUEYakEwbjoADSACIBRBGGpBMG46AAwgAiANOwEKIAIgDzsBCCACIBE2AgQgAiATNgIAIApBAWohCgsgDyADaiIPIAxIDQALCyANIANqIg0gC0gNAAwCCwtBfyEKCyAJQcABaiSAgICAACAKC7AGCAR/AX0CfwF9An8CfQJ/AX0CQCABQQFIDQBBACELA0ACQCAAIAtBBHRqIgwtAAwiDSAEayIOsiIPiyAMLQANIhAgBWsiEbIiEouSIAwtAA4iEyAGayIUsiIVi5IiFkEgIBFBAXQgDmogFGoiF0EEbSIYQWAgGEFgShsgF0GDAUobIheyi0P2KFw/lCAUIBdrsosgDiAXa7KLIBEgF2uyi5KSkiIZIBYgGV0bIhYgDyANs0OamRk+lJNDAABAQJKLIBIgELNDmpkZPpSTQwAAgECSi5IgFSATs0OamRk+lJNDAADAQJKLkkMAAEBAkiIPIBYgD10bIg9DAADKQl4NACAMLwEKIRMgDC8BCCEYIAwoAgQhDSAMKAIAIRBB0AAhDkEAIRcgAyEMQQAhEQJAA0AgDEGAAWooAgAgDXMgDEHAAWooAgBxaSAMKAIAIBBzIAxBwABqKAIAcWlqIhQgDiAUIA5IIhQbIQ4gFyARIBQbIREgCg0BIAxBBGohDCAXQQ9JIRQgF0EBaiEXIBQNAAsLIA9DcT0KPpQgDrKSIQ8CQAJAIAgoAgAiDCAJSA0AIA8gByoCAF1FDQJBACEXIAxBAkgNAUEAIRRBASEOQQAhDQNAAkACQCAUQQJqIhQgDEgNACAOIRcMAQsgDiEXIAcgFEEUbGoqAgAgByAOQRRsaioCAF5FDQAgFCEXCwJAIAcgF0EUbGoiDioCACAPX0UNACANIRcMAwsgByANQRRsaiIUIA4pAgA3AgAgFEEQaiAOQRBqKAIANgIAIBRBCGogDkEIaikCADcCACAXIQ0gF0EBdCIUQQFyIg4gDEgNAAwCCwsgCCAMQQFqNgIAAkAgDEEBTg0AIAwhFwwBCwJAA0AgByAMQX9qIhRBAXYiF0EUbGoiDioCACAPYA0BIAcgDEEUbGoiDCAOKQIANwIAIAxBEGogDkEQaigCADYCACAMQQhqIA5BCGopAgA3AgAgFyEMIBRBAkkNAgwACwsgDCEXCyAHIBdBFGxqIgwgETYCECAMIBM2AgwgDCAYNgIIIAwgAjYCBCAMIA84AgALIAtBAWoiCyABRw0ACwsLqAgHDX0BfwN9AX8BfQJ/Cn0CQAJAIAFBAU4NAEMAAAAAIQxDAAAAACENQwAAAAAhDkMAAAAAIQ9DAAAAACEQQwAAAAAhEUMAAAAAIRJDAAAAACETQwAAAAAhFEMAAAAAIRVDAAAAACEWQwAAAAAhF0MAAAAAIRgMAQsgAUEFbCEZIASyIRogA7IhGyAIjCEcQQAhHUMAAAAAIRhDAAAAACEXQwAAAAAhFkMAAAAAIRVDAAAAACEUQwAAAAAhE0MAAAAAIRJDAAAAACERQwAAAAAhEEMAAAAAIQ9DAAAAACEOQwAAAAAhDUEAIQQDQAJAIBwgAEEEaioCACIMlCAHIAAqAgAiHpQgBZKSIgggG2ANACAIQwAAAABdDQAgCiAMlCAJIB6UIAaSkiIMQwAAAABdDQAgDCAaYA0AAkACQCAMi0MAAABPXUUNACAMqCEfDAELQYCAgIB4IR8LIB8gA2whHwJAAkAgCItDAAAAT11FDQAgCKghIAwBC0GAgICAeCEgCyACIB8gIGpBAnRqIh8tAANB2gBJDQAgHy0AAbMiCCAIkiAfLQAAsyIhkiAfLQACsyIikiIMIAyUQ7geBT5DZmbmPkMAAIA/IABBCGoqAgAiIyAhkyIkiyAAQQxqKgIAIh4gCJMiJYuSIABBEGoqAgAiJiAikyIni5IiKEMAACjCQwAAKEIgHiAekiAjkiAmkiIeIAyTQwAAgD6UIgggCEMAAChCXhsiCCAIQwAAKMJdGyIIi0N7FG4/lCAnIAiTiyAkIAiTiyAlIAiTi5KSkiIIICggCF0bIiRDAAC8Ql4bICRDAAARQ14bIgiUISUgHiAMlCAIlCEnIB4gHpQgCJQhKCAMIAiUISkgHiAIlCEqAkAgC0UNACAjICaTIgwgISAikyIelCAIlCAOkiEOIB4gCJQgEJIhECAMIAiUIBGSIREgHiAelCAIlCANkiENIAwgDJQgCJQgD5IhDwsgEiAIkiESICUgFpIhFiAnIBeSIRcgKCAYkiEYICkgFJIhFCAqIBWSIRUgHUEBaiEdIBMgJEMAAAdDICRDAAAHQ10bkiETCyAAQRRqIQAgBEEFaiIEIBlIDQALIB2yQwCAgUOUIQwLQwAAAMAhCAJAIBIgAbIiHkNI4fo+lF0NACAYIBUgFZQgEpWTIgUgEkMAALRClCIHXQ0AIBYgFCAUlCASlZMiGyAHXQ0AIBcgFCAVlCASlZMgGyAFlJGVIQgCQCALRQ0AIA8gESARlCASlZMiBSASQwAA8EKUIgdeRQ0AIA0gECAQlCASlZMiGyAHXkUNACAIIAhDCtejPpQgDiAQIBGUIBKVkyAFIBuUkZVDexQuP5SSQ+xROL2SIgcgCCAHXhshCAtDAACAPyASIB6Vk0NI4fq+lCAIIBMgDJWTkiEICyAICw=='),c=>c.charCodeAt(0));
   fast=new WebAssembly.Instance(new WebAssembly.Module(bin)).exports;

  fast.memory.grow((12582912-fast.memory.buffer.byteLength)/65536)
 }
 function block33(v,z,top){
  if(!fast){
   const p=pool(v);
   for(const s of z.map===40?[103,52,85,60,178]:[178,89,60])p.scan(z,s,0,0,0,'index');
   const hit=p.finish();
   if(hit)insert33(hit,z,top);
   return
  }
  const buf=fast.memory.buffer,at=4194304;
  const flags=new Int32Array(buf,tableAddr,64),count=new Int32Array(buf,tableAddr+256,1);
  const shapes=z.sky?[178,89]:z.map===40?[103,56,85,178]:z.map===37||z.map===34?[85,56,178]:[178,89,60];
  for(const s of shapes){
   const edge=Math.ceil(.65*s/Math.min(z.dx,z.dy));
   if(Math.min(z.W,z.H)<=2*edge)continue;

   const step=Math.max(2,Math.round(s*(z.layer?.15:z.map!==2&&s>=85?.102:s>100?.144:s>70?.183:.205)/z.dx));
   for(let i=0;i<48;i++){
    const r=[.285,.467,.646][i>>4]*s;
    flags[i]=4*(Math.round(r*Math.cos(i*turn)/z.dx)+z.W*Math.round(r*Math.sin(i*turn)/z.dy))
   }
   const n=fast.indexmap(z.addr,z.W,z.H,step,edge,tableAddr,at,(buf.byteLength-at)/16,z.mask?.byteOffset||0);
   if(n<0)throw Error('tile capacity');
   if(!n)continue;
   flags.set(v.sig);flags.set(v.mask,16);flags.set(v.sig2,32);flags.set(v.mask2,48);
   const seeds=[];
   for(let north=0;north<2;north++){
    count[0]=0;
    fast.query(at,n,0,tableAddr,v.R,v.G,v.B,topAddr,tableAddr+256,north?10:40,north);
    const spots=new Int32Array(buf,topAddr,5*count[0]);
    for(let i=0;i<spots.length;i+=5){
     const x=z.r.x+(spots[i+2]+.5)*z.dx,y=z.r.y+(spots[i+3]+.5)*z.dy;
     let a=spots[i+4]*turn,best=-2,angle;
     for(let j=-1+north;j<=1-north;j++){
      const t=a+j*.122,q=score(v,z,x,y,s,t,84);
      if(q>best){best=q;angle=t}
     }
     if(best>.28)seeds.push({z,x,y,s,a:angle,q:best,method:'index'})
    }
   }
   if(!seeds.length)continue;
   const ranked=seeds.sort(rank).slice(0,6);
   for(const p of ranked)p.q=score(v,z,p.x,p.y,p.s,p.a,244);
   const best=ranked.sort(rank)[0];
   if(best.q<.365||best.q<top.q-.24)continue;
   // Only carry numerical candidates into the final pass. Dense fitting
   // hundreds of lookalikes is expensive even on very small layers.
   if(best.q<top.floor)continue;
   top.peaks.push(best.q);
   if(top.peaks.length>16){top.peaks.sort((a,b)=>b-a);top.peaks.length=16;top.floor=top.peaks[15]}
   const hit=polish(v,ranked,false);
   if(!hit)continue;
   insert33(hit,z,top)
  }
 }
 function insert33(hit,z,top){
   const {x,y,a,q,s}=hit;
   // Neighbouring overlapping windows can describe a single alignment.
   const same=p=>p.map===z.map&&p.layer===z.layer&&Math.hypot(p.x-x,p.y-y)<.19*s;
   const twin=top.list.find(same);
   if(twin&&twin.q>=q)return;
   top.list=top.list.filter(p=>!same(p));
   top.list.push({map:z.map,layer:z.layer,x,y,s:hit.s,a,q});
   top.list.sort(rank);top.list.length=Math.min(top.list.length,12);top.q=top.list[0].q
 }
 async function sweep33(v,job,alive){
  if(!job.exhaustive){
   let warp;
   try{warp=await anchors33(v,alive)}catch{}
   if(!alive())return;
   if(warp)return {...warp,warp:true}
   job.status='地下・室内のワープ地点を照合中…';
   const room=await roomWarps(v,alive);
   if(!alive())return;
   if(room)return {...room,warp:true}
   job.status='表示中の地図で現在地を探索中…';
   const surface=await visibleSurface(v,alive,job);
   if(!alive())return;
   if(surface)return {...surface,warp:true}
  }
  try{start33()}catch{fast=null}
  const root=assets32,cv=new OffscreenCanvas(512,512),g=cv.getContext('2d',{willReadFrequently:true});
  const top={q:0,list:[],floor:0,peaks:[]},buf=fast?.memory.buffer||new ArrayBuffer(4194304),addr=2097152;
  const now=()=>performance.now();
  let start=now();
  // Work in short bursts to leave room for foreground matching and the game.
  const yield33=async()=>{
   const used=now()-start;
   await new Promise(r=>setTimeout(r,Math.min(90,Math.max(6,used*job.duty))));
   start=now()
  };
  const maps=Object.keys(root.images).map(key=>[key,...key.split('/').map(Number)]);
  maps.sort((a,b)=>Number(!!a[2])-Number(!!b[2])||Number(b[1]===mode.map)-Number(a[1]===mode.map));
  const work=maps.concat((root.zones||[]).map(([m,l,x,y,id,src])=>[null,m,l,{x,y,w:416,h:416},src]));
  if(validMap(2,0)&&(root.resort||mode.resort32))work.push([null,2,0,{x:-16271,y:229,w:2304,h:2816}]);
  try{
   const paths=work.map(([key,,,box,src])=>src||root.images[key]);
   const read=sweepAssets(paths,mode.mode==='auto');
   let seq=-1;
   for(const [key,map,layer,box,src] of work){
    ++seq;
    job.status=box?'周辺の地形を詳しく照合中…':layer?'階層を照合中 ・ '+(seq+1)+' / '+maps.length:'広域を照合中 ・ '+(root.maps[map]?.name||'基本図');
    if(!alive())return;
    if(!validMap(map,layer))continue;
    let im;
    try{
     const r=box||root.maps[map].layers[layer];
     const ref=key&&refs.find(t=>t.key===key);
     const unit=box?3.5:layer?3.6:map===2?4:4.5;
     const width=ref?.W||Math.ceil(r.w/unit),height=ref?.H||Math.ceil(r.h/unit);
     if(Math.min(width,height)<10)continue;
     const dx=r.w/width,dy=r.h/height;
     if(!ref){
      if(!key&&!src){
       const raw=root.resort||await resort33();
       if(!raw||!alive())continue;
       im=await createImageBitmap(new ImageData(raw,2304,2816),{resizeWidth:width,resizeHeight:height})
      }else{


       im=await createImageBitmap(await read(src||root.images[key],seq),{resizeWidth:width,resizeHeight:height,resizeQuality:'low'})
      }
     }
     // Each pixel is at least one sampling radius from an interior tile seam.
     const pad=layer?Math.ceil(150/Math.min(dx,dy)):0;
     const step=Math.max(90,512-2*Math.ceil(178/Math.min(dx,dy)));
     for(let y=-pad;y<height+pad;y+=step){
      for(let x=-pad;x<width+pad;x+=step){
       if(now()-start>=10)await yield33();
       if(!alive())return;
       const W=Math.min(512,width+pad-x),H=Math.min(512,height+pad-y);
       const data=new Uint8ClampedArray(buf,addr,W*H*4);
       const z={map,layer,r:{x:r.x+x*dx,y:r.y+y*dy},dx,dy,W,H,data,addr};
       if(ref&&!pad){
        for(let j=0;j<H;j++){
         const p=4*((y+j)*width+x);
         data.set(ref.data.subarray(p,p+4*W),j*4*W)
        }
       }else{
        if(ref){
         data.fill(0);
         const a=Math.max(0,x),b=Math.min(width,x+W);
         for(let j=Math.max(0,y);j<Math.min(y+H,height)&&a<b;j++){
          data.set(ref.data.subarray(4*(j*width+a),4*(j*width+b)),4*((j-y)*W+a-x))
         }
        }else{
         g.clearRect(0,0,W,H);g.drawImage(im,-x,-y);
         data.set(g.getImageData(0,0,W,H).data)
        }
       }
       if(pad){
        const mask=z.mask=new Uint8Array(buf,3145728,W*H);
        for(let i=0;i<mask.length;i++){
         const j=i*4;mask[i]=data[j+3]>114?1:0;
         if(!mask[i]){data[j]=data[j+1]=data[j+2]=24;data[j+3]=255}
        }
       }
       block33(v,z,top);
       if(map===36&&!layer&&!box){
        data.set(variant36(z).data);z.sky=true;block33(v,z,top)
       }
       if(x+W>=width+pad)break
      }
      if(y+512>=height+pad)break
     }
    }catch(e){job.skipped++}finally{im?.close()}
    if(now()-start>=10)await yield33()
   }
   const [p,other]=top.list;
   if(p&&p.q>=.54&&p.q-(other?.q??-1)>(p.q>.66?.065:.085))return p
  }finally{uploaded=null;cv.width=cv.height=1}
 }
 // Re-match the proposal with current pixels on the full regional reference.
 function verify33(p,pic,w,h,c){
  const v=query(pic,w,h,c);
  if(!v)return;
  const seeds=[];
  for(const z of [...atlas,...stacked]){
   if(z.map!==p.map||z.layer!==p.layer)continue;
   for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(const da of [0,.18,-.18]){
    const x=p.x+i*.082*p.s,y=p.y+j*.082*p.s,a=p.a+da;
    const q=score(v,z,x,y,p.s,a,150);
    if(q>.22)seeds.push({z,x,y,s:p.s,a,q,method:'index'})
   }
  }
  const hit=polish(v,seeds.sort(rank).slice(0,14),false);
  if(hit?.confidence>=.76&&hit.q>=.59)return hit
 }
 // In the Sacred Mountain the sky behind pale stone changes hue with
 // gameplay. Use both the outline and the marks inside the stone. A sky
 // colour by itself is never a position, a floor, or a waypoint hit.
 let skyLayer33;
 async function sky33(pic,w,h,c){
  if(!validMap(36,223)||!assets32.images['36/223']||c.r<50)return;
  const red=(r,g,b)=>r>g+27&&b>g-4&&g<116&&b<145;
  const stone=(r,g,b)=>g>98&&r>g-15&&r>b-12&&r<g+34&&r<226;
  let sky=0,land=0;
  for(let i=0;i<256;i++){
   const a=i*2.39996323,r=c.r*Math.sqrt(.05+.7*(i*.754877666%1));
   const j=4*(Math.floor(c.x+r*Math.cos(a))+w*Math.floor(c.y+r*Math.sin(a)));
   if(red(pic[j],pic[j+1],pic[j+2]))sky++;
   if(stone(pic[j],pic[j+1],pic[j+2]))land++
  }
  if(sky<62||land<32)return;
  if(!skyLayer33){
   const r=assets32.maps[36].layers[223],W=Math.ceil(r.w/2),H=Math.ceil(r.h/2);

   const im=await createImageBitmap(await sourceT1.read(assets32.images['36/223']));
   const cv=new OffscreenCanvas(W,H),g=cv.getContext('2d',{willReadFrequently:true});
   try{g.drawImage(im,0,0,W,H)}finally{im.close()}
   const data=g.getImageData(0,0,W,H).data;cv.width=cv.height=1;
   for(let j=0;j<data.length;j+=4){
    if(data[j+2]>data[j]+26||data[j+3]<100){data[j]=50;data[j+1]=79;data[j+2]=118}
    data[j+3]=255
   }
   skyLayer33={map:36,layer:223,W,H,r,dx:r.w/W,dy:r.h/H,data}
  }
  const z=skyLayer33,norm=pic.slice();
  for(let y=Math.max(0,Math.floor(c.y-c.r));y<Math.min(h,c.y+c.r);y++)
   for(let x=Math.max(0,Math.floor(c.x-c.r));x<Math.min(w,c.x+c.r);x++){
    const i=4*(x+w*y);
    if(red(pic[i],pic[i+1],pic[i+2])){norm[i]=50;norm[i+1]=79;norm[i+2]=118}
   }
  const v=query(norm,w,h,c);if(!v||v.featurePoor)return;
  // Rank ambiguous centres against an independent outer band. Skylight
  // effects are ignored. Require both stone and negative space.
  const rim=[];
  for(let i=0;i<590;i++){
   const a=i*2.39996323,r=.706+.151*(i*.754877666%1);
   const dx=r*Math.cos(a),dy=r*Math.sin(a);
   const x=Math.floor(c.x+c.r*dx),y=Math.floor(c.y+c.r*dy);
   if(x<0||y<0||x>=w||y>=h)continue;
   const k=4*(x+w*y),R=pic[k],G=pic[k+1],B=pic[k+2];
   if(red(R,G,B)||stone(R,G,B))rim.push([dx,dy,stone(R,G,B)])
  }
  if(rim.length<365)return;
  v.sky33=p=>{
   const co=Math.cos(p.a)*p.s,si=Math.sin(p.a)*p.s;
   let seen=0,ref=0,both=0;
   for(const [u,t,bright] of rim){
    const x=Math.floor((p.x+u*co-t*si-z.r.x)/z.dx),y=Math.floor((p.y+u*si+t*co-z.r.y)/z.dy);
    const k=4*(x+y*z.W),d=z.data;
    const fg=x>=0&&x<z.W&&y>=0&&y<z.H&&d[k+2]<d[k]+25&&d[k+1]>97;
    if(fg)ref++;if(bright)seen++;if(fg&&bright)both++
   }
   const q=2*both/(seen+ref||1);
   return seen>=36&&seen<rim.length*.89&&q>=.62&&p.q>=.56?.40*p.q+.60*q:-2
  };
  let match;
  if(locked?.z===z&&!seq&&!empty&&performance.now()-locked.at<1700){
   const {x,y,s,a}=locked,near=[];
   const q=score(v,z,x,y,s,a,1250),supported=v.sky33({x,y,s,a,q});
   if(q>.73&&supported>.824){
    let edge=-2;
    for(let i=0;i<8;i++)edge=Math.max(edge,score(v,z,x+.105*s*Math.cos(i*tau/8),y+.105*s*Math.sin(i*tau/8),s,a,480));
    if(q-edge>.063)return {x,y,s,a,z,q,confidence:Math.min(.93,.35+.70*q),method:'terrain926'}
   }
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const u=x+i*.075*s,t=y+j*.075*s;
    near.push({x:u,y:t,s,a,z,q:score(v,z,u,t,s,a,190)})
   }
   match=polish(v,near,false)
  }
  if(!match){
   const p=pool(v);
   for(const s of [89,60,178])p.scan(z,s,0,0,0,'terrain926');
   match=p.finish()
  }
  if(match&&match.q>=.64&&match.confidence>=.79)return {...match,method:'terrain926'}
 }
 return {position33:()=>locked?.z.map===40?[[40,0,locked.x,locked.y]]:null,atSky33:()=>!!skyLayer33&&locked?.z===skyLayer33,sky33,query33:query,sweep33,verify33,resume32:(d,p,w,h,c)=>resume90(d,p,w,h,c,query(p,w,h,c)),offset31,relief31,edges30,contour929,shape928,local926,terrain926,wide90:wide90,seed90(p){seed90=p},pad89,recover107,setGoals80(a){routeHints80=a||[]},search,rimSearch86,init,train,restore,correct,get totalKeys(){return totalKeys},reset,remember,lost,setDetail,
    enhance(p,pic,w,h,c){const v=detail&&query(pic,w,h,c);return v?sharpen(v,p):p},
    get accelerated(){return !!fast},get indexInfo(){return [index.length,index.reduce((n,a)=>n+a.n,0),fast?.memory.buffer.byteLength]},get active(){return !!locked||!!confirmed},get empty(){return empty}}
})();

 let refs=[],previous=null,mode,round=0;
 let hd={},fineBox=null,goal=null;
 const cacheHD=new Map();
 async function neighborhood(map,x,y){
  const z=refs.find(z=>z.map===map&&!z.layer);
  if(!z||!Object.keys(hd).length)return;
  if(fineBox&&fineBox.map===map&&Math.abs(fineBox.cx-x)<110&&Math.abs(fineBox.cy-y)<110)return;
  const dx=1,W=824,half=W*dx/2,span=768*dx;
  const ax=Math.round((x-z.r.x-half)/dx)*dx,ay=Math.round((y-z.r.y-half)/dx)*dx;
  const surf=new OffscreenCanvas(W,W),g=surf.getContext('2d',{willReadFrequently:true});
  let loaded=0;
  const activeT1=[];
  for(let i=Math.floor(ax/span);i*span<ax+W*dx;i++)for(let j=Math.floor(ay/span);j*span<ay+W*dx;j++){
   const key=map+'/'+i+'/'+j,src=hd[key];if(!src)continue;
   activeT1.push([i,j,key,src])
  }
  const pathsT1=activeT1.map(t=>t[3]);let nearT1=0;
  for(const [i,j,key,src] of activeT1){
   sourceT1.ahead(pathsT1,nearT1++);
   let im=cacheHD.get(key);
   if(!im){

    im=await createImageBitmap(await sourceT1.read(src));
    if(cacheHD.size>=10){let k=cacheHD.keys().next().value;cacheHD.get(k).close();cacheHD.delete(k)}
    cacheHD.set(key,im)
   }
   g.drawImage(im,(i*span-ax)/dx,(j*span-ay)/dx);loaded++
  }
  if(loaded){
   const r={x:z.r.x+ax,y:z.r.y+ay,w:W*dx,h:W*dx};
   fineBox={W,H:W,dx,dy:dx,map,layer:0,r,cx:r.x+half,cy:r.y+half,half,data:g.getImageData(0,0,W,W).data};
   spin.setDetail(fineBox)
  }
  surf.width=surf.height=1
 }
 let zones=[],resort=null,focus=null,previousFine=null,retries=0,skip=0;
 function validMap(m,l){return mode.mode==='auto'||mode.map===m&&(mode.mode!=='pin'||mode.layer===l)}
 async function loadFine(d){
  if(validMap(2,0)&&(d.config.resort32||d.resort)){
   const pixels=d.resort||await new Promise(r=>{provide32=r;deliver32({resort32:true})});
   if(pixels)resort={map:2,layer:0,ox:-16271,oy:229,W:2304,H:2816,data:pixels}
  }
  const cv=new OffscreenCanvas(416,416),g=cv.getContext('2d',{willReadFrequently:true});
  const all=d.zones.filter(z=>validMap(z[0],z[1])).sort((a,b)=>Number(b[4]===mode.target)-Number(a[4]===mode.target));
  for(let i=0;i<all.length;i+=8){
    if(!compact)await breathe32();
   const ready=await Promise.all(all.slice(i,i+8).map(async ([map,layer,ox,oy,id,src])=>{

    const bmp=await createImageBitmap(await sourceT1.read(src));
    g.clearRect(0,0,416,416);g.drawImage(bmp,0,0);bmp.close();
    return {id,map,layer,ox,oy,W:416,H:416,data:g.getImageData(0,0,416,416).data}
   }));
   zones.push(...ready)
  }
  focus=zones.find(z=>z.id===mode.target);
 }
 const fine=(()=>{
 let MW,MH,ref;
 function kernel(v,scale,n){
 let a=new Int32Array(Math.min(n,v.length)*4);
 for(let i=0;i<a.length;i+=4){
  const p=v[i>>2];
  a[i]=4*(Math.round(p.x*scale)+MW*Math.round(p.y*scale));a[i+1]=p.R;a[i+2]=p.G;a[i+3]=p.B
 }
 return a
}
function score(x,y,a,limit=1e8){
 const idx=(x+MW*y)*4;let sum=0;
 for(let j=0;j<a.length;j+=4){
  let p=idx+a[j],d=Math.abs(ref[p]-a[j+1])+Math.abs(ref[p+1]-a[j+2])+Math.abs(ref[p+2]-a[j+3]);
  sum+=Math.min(114,d);
  if(sum>limit)return 120
 }
 return sum*4/a.length
}
function coarse(v,scales,prev){
 let keep=[];
 const bins=new Float32Array(64*80),at=new Int32Array(bins.length);
 for(let s of scales){
  const a=kernel(v,s,46),step=prev?2:s>100?6:4;
  const l=prev?Math.max(155,prev.x-52):155,t=prev?Math.max(155,prev.y-52):155;
  const right=prev?Math.min(MW-155,prev.x+52):MW-155,bottom=prev?Math.min(MH-155,prev.y+52):MH-155;
  bins.fill(78);
  for(let y=t;y<bottom;y+=step){
   let by=(y>>6)*64;
   for(let x=l;x<right;x+=step){
    let b=by+(x>>6),e=score(x,y,a,bins[b]*46);
    if(e<bins[b]){bins[b]=e;at[b]=x+MW*y}
   }
  }
  let list=[];
  for(let i=0;i<bins.length;i++)if(bins[i]<78)list.push({x:at[i]%MW,y:at[i]/MW|0,s,e:bins[i]})
  list.sort((a,b)=>a.e-b.e);keep.push(...list.slice(0,prev?6:24))
 }
 return keep
}
function optimize(v,list,steps){
 for(let [step,ds,n,top] of steps){
  let kernels=new Map();
  for(let j=0;j<list.length;j++){
   const {x,y,s}=list[j];let best={x,y,s,e:120};
   for(let sc=s-ds;sc<=s+ds;sc+=ds){
    if(!kernels.has(sc))kernels.set(sc,kernel(v,sc,n))
    let a=kernels.get(sc)
    for(let i=-step;i<=step;i+=step)for(let k=-step;k<=step;k+=step){
     let e=score(x+i,y+k,a,best.e*a.length/4);
     if(e<best.e)best={x:x+i,y:y+k,s:sc,e}
    }
   }
   list[j]=best
  }
  list.sort((a,b)=>a.e-b.e);
  list=list.filter((p,i)=>!list.slice(0,i).some(q=>dist(p,q)<6)).slice(0,top)
 }
 return list
}
// Fit the position and map scale to pixel centres, rejecting HUD glyphs.
function refine(v,seed){
 let x=seed.x,y=seed.y,s=seed.s;
 function error(x,y,s){
  let total=0;
  for(let k=0;k<v.length;k++){
   const p=v[k],xx=x-.5+s*p.u,yy=y-.5+s*p.v,i=4*((yy|0)*MW+(xx|0)),a=xx-(xx|0),b=yy-(yy|0);
   let acc=0;
   for(let c=0;c<3;c++){
    let j=i+c,up=ref[j]+a*(ref[j+4]-ref[j]);
    j+=4*MW;
    let val=up+b*(ref[j]+a*(ref[j+4]-ref[j])-up);
    let diff=val-(c===0?p.R:c===1?p.G:p.B);
    acc+=diff*diff
   }
   total+=acc/(1400+acc)
  }
  return total
 }
 let best=error(x,y,s);
 for(let step of [1,.5,.25,.125,.0625]){
  for(let dim=0;dim<3;dim++){
   let dx=dim===0?step:0,dy=dim===1?step:0,ds=dim===2?step*2:0;
   const lo=error(x-dx,y-dy,s-ds),hi=error(x+dx,y+dy,s+ds);
   if(Math.min(hi,lo)<best){let dir=hi<lo?1:-1;x+=dir*dx;y+=dir*dy;s+=dir*ds;best=Math.min(lo,hi)}
  }
 }
 return {x,y,s}
}

let lum=null;
function contours(pic,w,h,c,prior){
 // Local contrast between pairs is less sensitive to fog and cone lighting.
 if(!lum){
  lum=new Uint8Array(MW*MH);
  for(let i=0;i<lum.length;i++)lum[i]=(ref[4*i]+2*ref[4*i+1]+ref[4*i+2])>>2
 }
 let v=[];
 const clamp=n=>Math.min(1,Math.max(-1,n)),gray=i=>(pic[i]+2*pic[i+1]+pic[i+2])*.25;
 for(let k=0;k<3450;k++){
  let r=Math.sqrt(.045+.438*((k*.754877666)%1)),a=k*2.39996323;
  let x1=Math.floor(c.x+c.r*r*Math.cos(a)),y1=Math.floor(c.y+c.r*r*Math.sin(a));
  let d=c.r*(.047+.106*((k*.41421356)%1)),x2=Math.round(x1+d*Math.sin(k*1.38)),y2=Math.round(y1+d*Math.cos(k*1.38));
  if(x1<0||x1>=w||x2<0||x2>=w||y1<0||y1>=h||y2<0||y2>=h||Math.hypot(x2-c.x,y2-c.y)>.72*c.r||Math.hypot(x2-c.x,y2-c.y)<.18*c.r)continue;
  let i=4*(y1*w+x1),j=4*(y2*w+x2);
  let l=gray(i),b=gray(j);
  if(Math.max(l,b)>236||Math.min(l,b)<42||Math.abs(l-b)<6)continue;
  v.push([(x1+.5-c.x)/c.r,(y1+.5-c.y)/c.r,(x2+.5-c.x)/c.r,(y2+.5-c.y)/c.r,l>b?1:-1])
 }
 if(v.length<300)return;
 let tables=new Map();
 function table(s){
  if(tables.has(s))return tables.get(s)
  const t=new Int32Array(3*v.length);
  let i=0;
  for(const [a,b,d,e,q] of v){
   t[i++]=Math.floor(a*s)+Math.floor(b*s)*MW;t[i++]=Math.floor(d*s)+Math.floor(e*s)*MW;t[i++]=q;
  }
  tables.set(s,t);return t
 }
 function sim(x,y,t,n){
  const base=x+y*MW;
  let sum=0;
  for(let i=0;i<n;i+=3)sum+=Math.max(-20,Math.min(20,lum[base+t[i]]-lum[base+t[i+1]]))*t[i+2]
  return sum*.15/n
 }
 let peaks=[];
 const cx=prior?prior.x:MW/2,cy=prior?prior.y:MH/2,rad=prior?38:92;
 for(let s of (prior?[prior.s]:[59,90,179,164])){
  const t=table(s),step=s<100?2:4;
  for(let y=Math.max(Math.ceil(.75*s+7),cy-rad);y<Math.min(MH-Math.ceil(.75*s+7),cy+rad);y+=step)
   for(let x=Math.max(Math.ceil(.75*s+7),cx-rad);x<Math.min(MW-Math.ceil(.75*s+7),cx+rad);x+=step){
    const score=sim(x,y,t,3*72);
    if(score>.26)peaks.push({x,y,s,score})
   }
 }
 for(const [delta,ds,n,keep] of [[2,3,220,56],[1,1,780,12]]){
  peaks.sort((a,b)=>b.score-a.score);
  let next=[];
  for(const p of peaks.slice(0,keep)){
   let best={score:-1};
   for(let s=p.s-ds;s<=p.s+ds;s+=ds){
    let t=table(s);
    for(let x=p.x-delta;x<=p.x+delta;x++)for(let y=p.y-delta;y<=p.y+delta;y++){
     let score=sim(x,y,t,Math.min(v.length,n)*3);
     if(score>best.score)best={x,y,s,score}
    }
   }
   next.push(best)
  }
  peaks=next
 }
 if(!peaks.length)return;
 peaks.sort((a,b)=>b.score-a.score);
 let best=peaks[0],alt=peaks.find(p=>dist(p,best)>.13*best.s);
 let q=sim(best.x,best.y,table(best.s),v.length*3);
 const gap=q-(alt?.score||0);
 return {...best,q,gap,n:v.length,edge:true}
}


 function use(z){MW=z.W;MH=z.H;ref=z.data;lum=z.lum||null}
 function result(z,r,confidence,method){
  return {z,x:r.x,y:r.y,s:r.s,confidence,method}
 }
 function verify(z,v,ranks,local=false){
  if(!ranks.length)return;
  const {x,y,s,e}=ranks[0];
  if(e>=(local?64:61)||s<39||s>220||!Number.isFinite(e))return;
  const alt=ranks.find(p=>dist(p,ranks[0])>s*.16),gap=(alt?.e??85)-e;
  const a=kernel(v,s,800),r=Math.round(s*.12),side=[];
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(i||j)side.push(score(x+i*r,y+j*r,a));
  side.sort((a,b)=>a-b);
  if(!(gap>(local?3:6)&&side[3]-e>(local?7:12)&&side[0]-e>(local?2.3:5)))return;
  const fit=refine(v,{x,y,s});
  return result(z,fit,Math.min(.99,1-e/125+Math.min(.14,gap*.004)),local?'local':'fine')
 }
 function track(z,v,prev,scales,rad){
  use(z);let list=[];
  if(!prev&&z===resort)list=coarse(v,scales,null);
  else{
   const cx=prev?Math.round(prev.x):208,cy=prev?Math.round(prev.y):208;
   for(const s of scales){
    const step=prev?2:s>100?6:4,border=Math.ceil(s*.76)+10;
    const l=Math.max(border,cx-rad),t=Math.max(border,cy-rad),u=Math.min(MW-border,cx+rad),b=Math.min(MH-border,cy+rad);
    const k=kernel(v,s,50),bins=new Map();
    for(let y=t;y<=b;y+=step)for(let x=l;x<=u;x+=step){
     const id=(x>>5)+100*(y>>5),best=bins.get(id)?.e??77;
     const e=score(x,y,k,best*50);
     if(e<best)bins.set(id,{x,y,s,e})
    }
    list.push(...Array.from(bins.values()).sort((a,b)=>a.e-b.e).slice(0,8))
   }
  }
  if(!list.length)return;
  const ranks=optimize(v,list,prev?[[1,1,200,5],[1,1,750,4]]:[[3,5,120,30],[2,3,260,12],[1,2,400,10],[1,1,800,8]]);
  return verify(z,v,ranks,!!prev)
 }
 function edges(z,pic,w,h,c,prev){
  use(z);const t=contours(pic,w,h,c,prev?{...prev,x:Math.round(prev.x),y:Math.round(prev.y),s:Math.round(prev.s)}:null);z.lum=lum;
  if(t&&t.q>.47&&t.gap>.13&&t.score>.45)return result(z,t,Math.min(.95,t.q+.16),'edges')
 }
 function seek(v,scales){
  if(!zones.length)return;
  const seeds=[];
  use(zones[0]);
  for(const s of scales){
   const k=kernel(v,s,40),step=s>100?6:4,rad=Math.min(91,Math.floor(189-s*.75));
   for(const z of zones){
    use(z);let best=69,p=null;
    for(let y=208-rad;y<=208+rad;y+=step)for(let x=208-rad;x<=208+rad;x+=step){
     const e=score(x,y,k,best*40);
     if(e<best){p={x,y,s,e};best=e}
    }
    if(p)seeds.push({z,p})
   }
  }
  seeds.sort((a,b)=>a.p.e-b.p.e);
  const results=[];
  for(const {z,p} of seeds.slice(0,34)){
   use(z);const [q]=optimize(v,[p],[[3,5,130,1],[2,3,240,1],[1,2,400,1],[1,1,800,1]]);
   if(q&&q.e<61)results.push({z,q})
  }
  results.sort((a,b)=>a.q.e-b.q.e);
  if(!results.length)return;
  const {z,q}=results[0];
  const other=results.find(a=>a.z.map!==z.map||a.z.layer!==z.layer||Math.hypot(a.z.ox+a.q.x-z.ox-q.x,a.z.oy+a.q.y-z.oy-q.y)>q.s*.16);
  if(other&&other.q.e-q.e<7)return;
  use(z);return verify(z,v,[q])
 }
  // Match the direction of small brightness changes to ignore the blue tint in caves.
 function outline(pic,w,h,c,choices,scales,prior){
  if(!choices.length)return;
  const pairs=[],light=i=>pic[i]+2*pic[i+1]+pic[i+2];
  for(let k=0;k<3100;k++){
   const r=c.r*Math.sqrt(.042+.426*((k*.754877666)%1)),a=k*2.39996323;
   const x=Math.floor(c.x+r*Math.cos(a)),y=Math.floor(c.y+r*Math.sin(a));
   const step=c.r*(.065+.125*((k*.41421356)%1));
   const xx=Math.round(x+step*Math.cos(k*1.38)),yy=Math.round(y+step*Math.sin(k*1.38));
   if(x<0||y<0||xx<0||yy<0||x>=w||y>=h||xx>=w||yy>=h)continue;
   const rad=Math.hypot(xx-c.x,yy-c.y)/c.r;
   if(rad>.71||rad<.19)continue;
   const i=(x+y*w)*4,j=(xx+yy*w)*4,l=light(i),t=light(j);
   if(Math.min(l,t)<130||Math.max(l,t)>910||Math.abs(l-t)<33)continue;
   const p=[(x+.5-c.x)/c.r,(y+.5-c.y)/c.r],q=[(xx+.5-c.x)/c.r,(yy+.5-c.y)/c.r];
   pairs.push(l>t?[...p,...q]:[...q,...p]);
  }
  if(pairs.length<180)return;
  const tables=new Map();
  function table(s){
   if(tables.has(s))return tables.get(s);
   const t=new Int32Array(2*pairs.length);let i=0;
   for(const [a,b,u,v] of pairs){
    t[i++]=Math.floor(a*s)+Math.floor(b*s)*416;t[i++]=Math.floor(u*s)+Math.floor(v*s)*416
   }
   tables.set(s,t);return t
  }
  function corr(plane,at,t,n){
   let sum=0;for(let k=0;k<n;k+=2){
    const d=plane[at+t[k]]-plane[at+t[k+1]];
    sum+=d>16?16:d< -16?-16:d
   }
   return sum/(n*8)
  }
  const hits=[];
  for(const z of choices){
   if(!z.lum){
    const a=z.data,g=z.lum=new Uint8Array(416*416);
    for(let i=0,j=0;i<g.length;i++,j+=4)g[i]=(a[j]+2*a[j+1]+a[j+2])>>2
   }
   const g=z.lum;
   for(const s of scales){
    const t=table(s),step=s<100?3:5,rad=prior?34:Math.min(71,Math.floor(193-s*.74));
    const cx=prior?Math.round(prior.x):208,cy=prior?Math.round(prior.y):208;
    const b=Math.ceil(s*.72)+12;
    let best=.22,peak;
    for(let y=Math.max(b,cy-rad);y<=Math.min(415-b,cy+rad);y+=step)
     for(let x=Math.max(b,cx-rad);x<=Math.min(415-b,cx+rad);x+=step){
      const q=corr(g,x+416*y,t,104);
      if(q>best){best=q;peak={z,x,y,s,q}}
     }
    if(peak)hits.push(peak)
   }
  }
  hits.sort((a,b)=>b.q-a.q);
  const final=[];
  for(const seed of hits.slice(0,26)){
   let best=seed;const z=seed.z;
   for(const [step,ds,n] of [[2,4,185],[1,1,490]]){
    const {x,y,s}=best;let max=-1;
    for(let q=s-ds;q<=s+ds;q+=ds){
     const t=table(q);
     for(let u=x-step;u<=x+step;u+=step)for(let v=y-step;v<=y+step;v+=step){
      const score=corr(z.lum,u+416*v,t,2*Math.min(n,pairs.length));
      if(score>max){max=score;best={z,x:u,y:v,s:q,q:score}}
     }
    }
   }
   best.q=corr(z.lum,best.x+416*best.y,table(best.s),pairs.length*2);
   final.push(best)
  }
  final.sort((a,b)=>b.q-a.q);
  const best=final[0];if(!best)return;
  const {z,x,y,s,q}=best;
  const next=final.find(a=>a.z.map!==z.map||a.z.layer!==z.layer||Math.hypot(a.z.ox+a.x-z.ox-x,a.z.oy+a.y-z.oy-y)>s*.17);
  const t=table(s),score=(u,v)=>corr(z.lum,u+416*v,t,t.length);
  const radius=Math.round(.15*s);
  const edge=[score(x-radius,y),score(x+radius,y),score(x,y-radius),score(x,y+radius)].sort((a,b)=>b-a);
  if(q<(prior?.37:.44)||q-(next?.q||0)<(prior?.075:.105)||q-edge[1]<.10||q-edge[0]<.035)return;
  return result(z,best,Math.min(.97,.31+q*.83),'contrast')
 }

 return {track,edges,seek,outline}
 })();
 function precise(v,pic,w,h,c){
  const old=previousFine;
  if(old){
   const s=Math.round(old.s);
   let q=fine.track(old.z,v,old,[s],retries?86:48);
   if(!q&&old.z===resort)q=fine.edges(old.z,pic,w,h,c,old);
   if(!q&&old.z!==resort)q=fine.outline(pic,w,h,c,[old.z],[s],old)||fine.edges(old.z,pic,w,h,c,old);
   if(q){retries=0;return q}
   if(++retries<2)return;
   previousFine=null;retries=0
  }
  const scales=failures%2?[59,90,179,164,51,70,140,200]:[59,179,164,90];
  if(focus){
   const q=fine.track(focus,v,null,scales,134)||fine.edges(focus,pic,w,h,c,null);
   if(q)return q
  }
  const preferResort=mode.map===2&&!mode.prefer;
  if(resort&&preferResort){
   const q=fine.track(resort,v,null,scales);if(q)return q
  }
  const hit=fine.seek(v,scales);if(hit)return hit;
  if(resort&&!preferResort){const q=fine.track(resort,v,null,scales);if(q)return q}
  return fine.outline(pic,w,h,c,zones,[59,90,179,164],null)
 }

 let keys32=new Set(),recent32=null,expiry32=0;
 // On large regional surfaces, decode high-detail tiles only within
 // reach of the forecast or the most recent verified measurement.
 async function tileDetail33(seeds){
  const z=refs.find(t=>t.map===40&&!t.layer);
  if(!z)return;
  const rows=seeds.filter(p=>p[0]===40);
  if(!rows.length)return;
  const {r,W,H,data}=z,span=768,seen=z.ready33??=new Set();
   const selectedT1=[];
  for(let i=0;i*span<r.w;i++)for(let j=0;j*span<r.h;j++){
   const id='40/'+i+'/'+j;
   if(seen.has(id)||!hd[id])continue;
   if(!rows.some(([,l,x,y])=>!Number.isFinite(x+y)||
      Math.abs(x-r.x-(i+.5)*span)<span/2+590&&Math.abs(y-r.y-(j+.5)*span)<span/2+590))continue;
    selectedT1.push([i,j,hd[id]])
   }
   const urlsT1=selectedT1.map(t=>t[2]);let nextT1=0;
   for(const [i,j,pathT1] of selectedT1){
    sourceT1.ahead(urlsT1,nextT1++);
    const id='40/'+i+'/'+j;
   const im=await createImageBitmap(await sourceT1.read(pathT1));
   const X=i*span*W/r.w,Y=j*span*H/r.h,dx=span*W/r.w,dy=span*H/r.h;
   const x=Math.floor(X),y=Math.floor(Y),w=Math.min(W,Math.ceil(X+dx))-x,h=Math.min(H,Math.ceil(Y+dy))-y;
   const cv=new OffscreenCanvas(w,h),g=cv.getContext('2d',{willReadFrequently:true});
   try{
    const block=g.createImageData(w,h);
    for(let v=0;v<h;v++)block.data.set(data.subarray(4*((y+v)*W+x),4*((y+v)*W+x+w)),v*w*4);
    g.putImageData(block,0,0);g.imageSmoothingQuality='high';
    g.drawImage(im,X-x,Y-y,dx,dy);
    const tile=g.getImageData(0,0,w,h).data;
    for(let v=0;v<h;v++)data.set(tile.subarray(4*v*w,4*(v+1)*w),4*((y+v)*W+x));
    seen.add(id)
   }finally{im.close();cv.width=cv.height=1}
  }
 }
 async function region32(frame){
  const d=assets32;
  const seeds=frame.project30?.slice(0,4)||[];
  if(!seeds.length&&keys32.size&&!frame.expand32){const last=spin.position33();if(last)await tileDetail33(last);return}
  const required=new Set();
  const need=(m,l)=>{if(validMap(m,l)&&d.images[m+'/'+l])required.add(m+'/'+l)};
  if(!seeds.length){
   need(mode.map,0);if(mode.layer>0)need(mode.map,mode.layer);
   if(frame.expand32){
    need(2,0);need(36,0);need(36,223);need(37,0);
    for(const k of keys32)required.add(k)
   }
  }
  for(const [m,l,x,y]of seeds){
   need(m,0);need(m,l);
   // Include all layers whose padded footprint can vote against a
   // forecast. Also cover the wider post-teleport surface scan.
   for(const [id,r]of Object.entries(d.maps[m]?.layers||{})){
    if(+id&&x>=r.x-420&&y>=r.y-420&&x<=r.x+r.w+420&&y<=r.y+r.h+420)need(m,+id)
   }
  }
  if(!required.size||[...required].every(k=>keys32.has(k)))return tileDetail33(seeds);
  // Keep the active surface searchable when an independent small map
  // is added. It would otherwise spend the same time in the cold cache.
  if(frame.wide33&&keys32.has('2/0')&&seeds.length&&seeds.every(([m,l])=>{
   const r=d.maps[m]?.layers[0];return !l&&r&&r.w*r.h<24000000
  }))required.add('2/0');
  const keep=refs.filter(z=>required.has(z.key));
  if(recent32&&required.has(recent32.key)&&!keys32.has(recent32.key)){
   keep.push(recent32);clearTimeout(expiry32);recent32=null
  }
  const prev=refs.find(z=>z.map===2&&!z.layer&&!required.has(z.key));
  if(prev){
   recent32=prev;clearTimeout(expiry32);expiry32=setTimeout(()=>{recent32=null},45000)
  }
  refs=keep;keys32=new Set(keep.map(z=>z.key));
  const add=Object.fromEntries(Object.entries(d.images).filter(([k])=>required.has(k)&&!keys32.has(k)));
  await prepare({...d,images:add,tileHints33:seeds});
  keys32=required
 }
 async function prepare(d){
  hd=d.hd||{};mode=d.config;const zonesReady=compact?null:d;const order=Object.entries(d.images).sort(([a],[b])=>Number(b.startsWith(mode.map+'/'))-Number(a.startsWith(mode.map+'/')));
  const surface=new OffscreenCanvas(1,1),c=surface.getContext('2d',{willReadFrequently:true});
  const basesT1=order.map(pair=>pair[1]);let indexT1=0;
  for(const [key,src] of order){
   const [map,layer]=key.split('/').map(Number);
   if(mode.mode!=='auto'&&map!==mode.map||mode.mode==='pin'&&mode.layer!==layer)continue;
   const r=d.maps[map].layers[layer],unit=layer?(map===2?2.25:1.45):map===2?4:map===40?2.5:1.6;
   const W=Math.ceil(r.w/unit),H=Math.ceil(r.h/unit);
   if(W<12||H<12)continue;
   if(!compact)await breathe32();
   sourceT1.ahead(basesT1,indexT1++);
   const im=await createImageBitmap(await sourceT1.read(src));
   let sharp107;
   if(!compact&&layer&&d.study?.layers?.some(([m,l,,,f])=>f&&m===map&&l===layer)&&im.width*im.height<1500000){
    surface.width=im.width;surface.height=im.height;c.drawImage(im,0,0);
    sharp107={r,W:im.width,H:im.height,dx:r.w/im.width,dy:r.h/im.height,data:c.getImageData(0,0,im.width,im.height).data}
   }
   surface.width=W;surface.height=H;c.drawImage(im,0,0,W,H);im.close();
   // Keep the base palette for island outlines. HD tile seams and fine
   // strokes should not separate neighbouring parts of a narrow bridge.
   const deck928=map===37&&!layer?c.getImageData(0,0,W,H).data:null;
   if(!layer&&map!==2&&(!compact||map!==40)){
    const span=768;c.imageSmoothingQuality='high';
   const selectedT1=[];
    for(let i=0;i*span<r.w;i++)for(let j=0;j*span<r.h;j++){
     const source=hd[map+'/'+i+'/'+j];if(!source)continue;
    if(!compact)await breathe32();
    selectedT1.push([i,j,source])
   }
   const urlsT1=selectedT1.map(t=>t[2]);let nextT1=0;
   for(const [i,j,source] of selectedT1){
    sourceT1.ahead(urlsT1,nextT1++);

     const tile=await createImageBitmap(await sourceT1.read(source));
     c.drawImage(tile,i*span*W/r.w,j*span*H/r.h,span*W/r.w,span*H/r.h);tile.close()
    }
   }
   refs.push({deck928,sharp107,key,map,layer,W,H,r,dx:r.w/W,dy:r.h/H,data:c.getImageData(0,0,W,H).data})
  }
  surface.width=surface.height=1;if(zonesReady)await loadFine(zonesReady);
  if(compact)await tileDetail33(d.tileHints33?.length?d.tileHints33:[[mode.map,0]]);
  const detail=[resort,...zones].filter(Boolean);
  for(const z of detail){z.r={x:z.ox,y:z.oy};z.dx=z.dy=1}
  await spin.init(refs,d.ways,detail,d.hints);
  if(compact){spin.restore(d.scenes||[]);return}
  await spin.train(d.study);spin.restore(d.scenes||[]);postMessage({keys:spin.totalKeys,loaded:refs.length,index:spin.indexInfo})
 }
 function compare(ref,x,y,v,s,count,cut){
  const {data,W,H,dx,dy}=ref;let sum=0;
  for(let j=0;j<count;j++){
   const a=v[j],ix=Math.round(x+a.u*s/dx),iy=Math.round(y+a.v*s/dy);
   if(ix<0||ix>=W||iy<0||iy>=H){sum+=108}
   else{
    const p=(ix+iy*W)*4;
    sum+=data[p+3]<85?108:Math.min(108,Math.abs(a.R-data[p])+Math.abs(a.G-data[p+1])+Math.abs(a.B-data[p+2]))
   }
   if(sum>cut*count)return 120
  }
  return sum/count
 }
 function locate(v,prior){
  const hits=[];
  function add(ref,x,y,s,err){
   if(err>=60)return;
   if(hits.length>=86&&err>=hits[85].e)return;
   const i=hits.findIndex(p=>p.ref===ref&&Math.abs(p.x-x)+Math.abs(p.y-y)<8&&Math.abs(p.s-s)<20);
   if(i>=0){if(hits[i].e<=err)return;hits.splice(i,1)}
   let lo=0,hi=hits.length;while(lo<hi){let m=(lo+hi)>>1;if(hits[m].e<err)lo=m+1;else hi=m}
   hits.splice(lo,0,{ref,x,y,s,e:err});if(hits.length>86)hits.pop()
  }
  if(prior){
   const {ref,x,y,s}=prior;
   for(let u=Math.round(x)-Math.ceil(44/ref.dx);u<=x+44/ref.dx;u++)
   for(let t=Math.round(y)-Math.ceil(44/ref.dy);t<=y+44/ref.dy;t++)
    add(ref,u,t,s,compare(ref,u,t,v,s,70,60))
  }else{
   const scales=[[60],[90,179],[164,200],[51,70,140]][round++%4];
   for(const ref of refs){
    const {W,H,dx,dy,data}=ref;
    for(const s of scales){
     const step=Math.max(1,Math.round(.16*s/dx)),border=Math.max(1,Math.floor(s*.38/dx));
     if(W<=border*2||H<=border*2)continue;
     const offsets=new Int32Array(28);
     for(let j=0;j<offsets.length;j++)offsets[j]=4*(Math.round(v[j].u*s/dx)+W*Math.round(v[j].v*s/dy));
     let threshold=60;
     for(let y=border;y<H-border;y+=step)for(let x=border;x<W-border;x+=step){
      const base=(x+y*W)*4;if(data[base+3]<100)continue;
      let sum=0,limit=threshold*28;
      for(let j=0;j<28;j++){
       const p=base+offsets[j],a=v[j];
       sum+=!data[p+3]?108:Math.min(108,Math.abs(a.R-data[p])+Math.abs(a.G-data[p+1])+Math.abs(a.B-data[p+2]));
       if(sum>limit)break
      }
      if(sum<limit){
       const e=compare(ref,x,y,v,s,58,threshold+5);
       add(ref,x,y,s,e);
       if(hits.length>=86)threshold=Math.min(60,hits[85].e+4)
      }
     }
    }
   }
  }
  if(!hits.length)return;
  let pool=hits;
  for(const [step,ds,n,keep] of prior?[[.5,1,170,8],[.25,.5,370,5]]:[[1,5,90,30],[.5,2,200,14],[.25,1,400,10]]){
   for(let i=0;i<pool.length;i++){
    const {ref,x,y,s}=pool[i];let best={ref,x,y,s,e:110};
    const rad=step===1?Math.max(1,Math.round(.08*s/ref.dx)):step;
    const delta=step===1?Math.max(1,Math.floor(rad/2)):step;
    for(let q=s-ds;q<=s+ds;q+=ds)for(let u=x-rad;u<=x+rad;u+=delta)for(let t=y-rad;t<=y+rad;t+=delta){
     const e=compare(ref,u,t,v,q,n,best.e);
     if(e<best.e)best={ref,x:u,y:t,s:q,e}
    }
    pool[i]=best
   }
   pool.sort((a,b)=>a.e-b.e);pool=pool.filter((a,i)=>!pool.slice(0,i).some(b=>a.ref===b.ref&&dist(a,b)*a.ref.dx<.13*a.s)).slice(0,keep)
  }
  const best=pool[0],{ref,x,y,s}=best;
  const e=compare(ref,x,y,v,s,Math.min(v.length,690),80),alt=pool.find(a=>a.ref!==ref||dist(a,best)*ref.dx>s*.18);
  const gap=(alt?.e??65)-e;
  let edges=[];
  for(let i=0;i<8;i++){let a=i*Math.PI/4;edges.push(compare(ref,x+.18*s*Math.cos(a)/ref.dx,y+.18*s*Math.sin(a)/ref.dy,v,s,300,110)-e)}
  edges.sort((a,b)=>a-b);
  const clearShape=edges[3]>17&&edges[0]>9&&gap>12;
  const flat=e<8&&edges[3]>6&&edges[0]>3.5;
  if(e>(prior?49:clearShape?47:42)||!flat&&edges[3]<(prior?7:10)||edges[0]<2||!prior&&gap<(flat?4.5:6))return;
  return {...best,e,confidence:Math.min(.99,Math.max(.01,1-e/105+Math.min(12,edges[3])/180)),gap}
 }
 return async d=>{
  if(d.scenes&&!d.images){spin.restore(d.scenes);if(d.forget)spin.reset();return}
  if(compact&&(d.survey90||d.manualFix))await region32({project30:[[d.map,d.layer,d.x,d.y]]});
  if(d.survey90){
   try{postMessage({survey90:d.survey90,candidate:spin.wide90(d)})}
   catch{postMessage({survey90:d.survey90,candidate:null})}
   return
  }
  spin.seed90(d.seed90||null);
  if(d.manualFix){try{postMessage({fix:d.manualFix,...spin.correct(d)})}catch{postMessage({fix:d.manualFix,error:'照合に失敗しました。範囲調整を確認してください。'})}return}
  if(d.images){
   if(compact){
    hd=d.hd||{};mode=d.config;await region32({});
    // Keep the small open-water boundary reference available before
    // any expensive search. No full atlas or training pass on boot.
    const mark=d.study?.weather71?.find(v=>v[1]===-9941);
    if(mark&&validMap(mark[0],0)){
     const [map,x,y,src]=mark;
     const im=await createImageBitmap(new Blob([Uint8Array.from(atob(src),ch=>ch.charCodeAt(0))],{type:'image/webp'}));
     const canvas=new OffscreenCanvas(336,336),g=canvas.getContext('2d',{willReadFrequently:true});
     g.drawImage(im,0,0);im.close();
     island71={map,layer:0,W:336,H:336,dx:1,dy:1,r:{x:x-168,y:y-168},data:g.getImageData(0,0,336,336).data};
    }
    return
   }
   await prepare(d);return
  }
  if(d.target!=null){mode.target=d.target;focus=zones.find(z=>z.id===d.target);return}
  if(d.clear||d.fresh){fineBox=goal=null;spin.setDetail(null);spin.reset();hud=anchor=previous=previousFine=null;failures=round=retries=0}
  const {pic,w,h,pad,aim}=d;
  // Decode only the suggested surface tile. All tests still use the new frame.
  if(compact)await region32(d.seed90?{project30:[[d.seed90.map,d.seed90.layer,d.seed90.x,d.seed90.y]]}:d);
  const t0=performance.now();
  // Reopen the reference only. No saved position is emitted or
  // counted as a new observation.
  if(d.recall33)await region32({project30:[d.recall33]});
  const top30=d.project30?.[0];
  if(top30&&!top30[1]&&top30[0]===2&&!d.seed90&&validMap(2,0)){
   try{await neighborhood(top30[0],top30[2],top30[3])}catch{}
  }
  if(d.targetId!=null&&mode.target!==d.targetId){mode.target=d.targetId;focus=zones.find(z=>z.id===d.targetId)}
  let c=findCenter(pic,w,h,aim,pad),observed31=null;
  // The arrow may split into several small blobs over a teleport icon.
  // Check for its cyan core at the usual centres even if no intact
  // component remains. The terrain match is still required.
  if(!aim&&w===508&&h===443){
   function core107(x,y,strict=false){
    let n=0,outer=0;
    for(let i=-16;i<=16;i+=2)for(let j=-16;j<=16;j+=2){
     const p=4*((x+i|0)+(y+j|0)*w),R=pic[p],G=pic[p+1],B=pic[p+2];
     if(B>180&&G>128&&G-R>64&&B-R>91&&B-G<79){
      if(i*i+j*j<115)n++;else outer++
     }
    }
    return strict?n>=44&&outer<n*.62:n>=12&&outer<n*1.45
   }
   const near=(x,y,d)=>!c||Math.hypot(c.x-x,c.y-y)<d;
   // Do not use a smaller cyan landmark as the HUD when the actual
   // player arrow has a strong core in the normalized desktop frame.
   if(c&&!c.pad&&c.r<72&&core107(168,124,!near(168,124,49)))c={x:168,y:124,r:106};
   else if(near(168,124,28)&&(!c||Math.abs(c.r-106)>9||Math.abs(c.y-124)>8)&&core107(168,124))c={x:168,y:124,r:106};
   else if(near(277,182,22)&&(!c||Math.abs(c.r-111)>12)&&core107(277,182))c={x:277,y:182,r:111};
   // Wide touch HUD in captured phone clips. Ignore the nearby blue
   // HUD buttons if the actual arrow and the left menu glyph both agree.
   if(core107(302,158,!near(302,158,26))){
    let rim=0;
    for(let y=43;y<=88;y+=2)for(let x=138;x<=187;x+=2){
     const j=4*(x+y*w);
     if(pic[j]>205&&pic[j+1]>204&&pic[j+2]>190)rim++
    }
    if(rim>53&&(!c||!near(168,124,17)||!core107(168,124))){
     if(c&&near(302,158,14)&&c.r>=102&&c.r<=133)observed31=c;
     c={x:302,y:158,r:142}
    }
   }
   if(hud&&hud.w===w&&hud.h===h&&t0-hud.at<5200&&failures<3&&core107(hud.x,hud.y)&&(!c||dist(c,hud)>hud.r*.095||Math.abs(c.r-hud.r)>hud.r*.125))c={x:hud.x,y:hud.y,r:hud.r}
  }
  // A small blue quest-list glyph below the HUD is not a map.
  if(!aim&&w===508&&h===443&&c&&c.y>202&&c.x<.86*c.y&&c.r<.32*c.y)c=null;
  const measured85=c;
  if(aim?.pad&&failures>0&&failures%3!==0)c=findCenter(pic,w,h,null,null)||c;
  // A game can change HUD scale without changing capture dimensions.
  if(c?.pad&&anchor&&dist(c,anchor)>.16*c.r){
   spin.reset();hud=anchor=previous=previousFine=null;failures=round=retries=0
  }
  if(anchor&&!aim&&!retries&&failures===0&&anchor.w===w&&anchor.h===h&&(!c||dist(c,anchor)>c.r*.18))c=anchor;
  
  // Loading invalidates world coordinates, but screen-space HUD geometry
  // survives. Require a fresh arrow near the remembered centre to reuse it.
  if(!aim&&hud&&hud.w===w&&hud.h===h&&t0-hud.at<45000&&failures<7&&
     (failures||!c||c.wide||dist(c,hud)>.12*hud.r)){
   const near=p=>dist(p,hud)<.105*hud.r;
   const same=arrow(pic,w,h,false).find(near)||arrow(pic,w,h,true).find(near);
   if(same)c={x:hud.x,y:hud.y,r:hud.r};
  }
  // Animation and overlaps change the arrow, not the HUD radius.
  if(!aim&&hud&&hud.w===w&&hud.h===h&&t0-hud.at<2300&&failures<2&&c&&dist(c,hud)<.14*hud.r&&Math.abs(c.r/hud.r-1)>.14)c={x:hud.x,y:hud.y,r:hud.r};
  let boundarySeen87=false;
  if(validMap(2,0)&&island71){
   const options=[];
   function tryCircle(q){
    if(!q||options.some(p=>dist(p,q)<2&&Math.abs(p.r-q.r)<2))return;
    options.push(q)
   }
   // The cyan player's apparent size varies with bloom and overlapping icons.
   // Try both measured and standard geometry, but honour manual calibration.
   if(!aim||aim.pad){
    if(anchor&&anchor.w===w&&anchor.h===h&&c&&dist(c,anchor)<anchor.r*.08&&Math.abs(c.r-anchor.r)<anchor.r*.11)tryCircle(anchor);
    if(pad)tryCircle(pad);
    if(w===508&&h===443)tryCircle({x:168,y:124,r:106});
    if(pad?.ratio82>1.035)tryCircle({x:pad.x*pad.ratio82,y:pad.y*pad.ratio82,r:pad.r*pad.ratio82,pad:true})
   }
   tryCircle(c);
   if(!aim)tryCircle(measured85);
   for(const circle of options){
    const line=boundary87(pic,w,h,circle);
    if(!line)continue;
    boundarySeen87=true;
    const fix=shore87(pic,w,h,circle,line);
    if(!fix)continue;
    hud=null;spin.reset();anchor={...circle,w,h};failures=round=retries=0;previous=previousFine=null;
    postMessage({...fix,c:circle,reason:'',ms:performance.now()-t0});return
   }
  }
  // A line alone never confirms a position. The selected pin determines
  // only whether to show the more specific recovery instruction.
  const borderHint87=boundarySeen87&&[79729,80030].includes(Number(d.targetId??mode.target));
  if(!aim&&pad){
   const fallback=spin.pad89(pic,w,h,c,pad);
   if(fallback)c={...pad}
  }
  // A clipped circle is not a valid HUD for general tracking. Only
  // allow the visible arena with its three corroborating markers.
  if((!c||c.x<92)&&!aim&&!d.seed90&&w===508&&h===443&&validMap(37,0)){
   // A teammate or combat flash may touch the edge of the arrow.
   // Use its compact cyan core without requiring a closed contour.
   const cores=[];
   for(let y=85;y<176;y++)for(let x=6;x<102;x++){
    const k=4*(x+w*y),r=pic[k],g=pic[k+1],b=pic[k+2];
    if(b>187&&g>155&&r<108&&b-r>104&&g-r>80&&b-g<67&&b>=g-7)cores.push(x,y)
   }
   if(cores.length>=96&&cores.length<1480){
    let bx=0,by=0,peak=0;
    for(let u=16;u<=90;u+=5)for(let v=95;v<=166;v+=5){
     let n=0,X=0,Y=0;
     for(let i=0;i<cores.length;i+=2){
      const x=cores[i],y=cores[i+1];
      if((x-u)**2+(y-v)**2<150){n++;X+=x;Y+=y}
     }
     if(n>peak){peak=n;bx=X/n+.5;by=Y/n+.5}
    }
    if(peak>=48&&peak<373){
    const partial={x:bx,y:by,r:116,clipped929:true};
    const hit=spin.contour929(pic,w,h,partial);
    if(hit){
    const result={c:partial,reason:'',x:hit.x,y:hit.y,s:hit.s,angle:hit.a,map_id:37,layer_id:0,confidence:hit.confidence,method:hit.method,ms:performance.now()-t0};
    anchor=hud=previousFine=previous=null;failures=retries=round=0;
    spin.remember(result,hit.z,pic,w,h);postMessage(result);return
    }
    }
   }
  }
  if(!c&&!aim&&hud&&hud.w===w&&hud.h===h&&t0-hud.at<1350&&failures<2){
   // An occluded arrow is not proof of a location. Permit a short display-only
   // bridge when the previously fixed terrain matches the current pixels.
   const probe=spin.local926(pic,w,h,hud)||spin.contour929(pic,w,h,hud);
   if(probe&&probe.confidence>=.79&&anchor&&Math.hypot(hud.x-anchor.x,hud.y-anchor.y)<5){
    failures++;postMessage({reason:'obscured30',preview30:[probe.z.map,probe.z.layer,probe.x,probe.y],ms:performance.now()-t0});return
   }
  }
  if(!c){spin.lost();previous=previousFine=null;retries=0;if(++failures>3)anchor=null;postMessage({reason:borderHint87?'boundary87':'arrow'});return}
  if(!aim&&w===508&&h===443){
   let light=0,dark=0,detail30=0;
   for(let y=6;y<240;y+=3)for(let x=6;x<348;x+=3){
    const i=(x+y*w)*4;
    if(Math.min(pic[i],pic[i+1],pic[i+2])>191)light++;
    if(Math.max(pic[i],pic[i+1],pic[i+2])<90)dark++;
    if(Math.abs(pic[i+1]-pic[i+9])+Math.abs(pic[i+1]-pic[i+8*w+1])>38)detail30++
   }
   if(detail30<45&&(!dark||light<24||detail30<15)){
    spin.lost();previous=previousFine=null;retries=0;if(++failures>3)anchor=null;postMessage({reason:'blank'});return
   }
  }
  if(validMap(2,0)){
   // On controller -> mouse changes the previous HUD may still be locked.
   let coast=reef85(pic,w,h,c);
   if(!coast&&!aim&&measured85&&dist(measured85,c)>.18*c.r){
    coast=reef85(pic,w,h,measured85);
    if(coast)c=measured85
   }
   coast=coast||reef71(pic,w,h,c);
   if(coast){
    hud=null;spin.reset();anchor={...c,w,h};failures=round=retries=0;previous=previousFine=null;
    postMessage({...coast,c,reason:'',ms:performance.now()-t0});return
   }
  }
  if(borderHint87){
   spin.lost();previous=previousFine=null;retries=0;if(++failures>3)anchor=null;
   postMessage({c,reason:'boundary87'});return
  }
  if(!d.seed90){
   const seeds=d.project30?.slice(0,4)||[];
   for(const [m,l,x,y] of d.project30?[...seeds,...(d.goals80||[])]:[]){
    if(m!==2)continue;
    const gate=l===195&&Math.hypot(x+9095,y-4993)<35?[2,195,-9067,4919]:
     l===141&&Math.hypot(x+4676,y+97)<35?[2,140,-4625,-121]:null;
    if(gate&&seeds.length<4&&!seeds.some(v=>v[1]===gate[1]&&Math.hypot(v[2]-gate[2],v[3]-gate[3])<20))seeds.push(gate)
   }
   const atSky=!seeds.length&&spin.atSky33();
   let p=seeds.length?spin.terrain926(pic,w,h,c,null,{project30:seeds}):atSky?null:spin.local926(pic,w,h,c);
   if(!p&&observed31&&seeds.length){
    p=spin.terrain926(pic,w,h,observed31,null,{project30:seeds});
    if(p)c=observed31
   }
   if(p?.ambiguous31){
    spin.lost();previous=previousFine=null;postMessage({reason:'floor31',c,ms:performance.now()-t0});return
   }
   if(!p&&seeds.length)p=spin.relief31(pic,w,h,c,seeds)||spin.offset31(pic,w,h,c,seeds);
   if(!p&&seeds[0]?.[0]===2&&!seeds[0][1]&&performance.now()-t0<620)
    p=spin.terrain926(pic,w,h,c,null,{project30:seeds.slice(0,1),drift31:true});
   if(!p&&!seeds.length&&d.recentFit33){
    p=spin.verify33(d.recentFit33,pic,w,h,c)
   }
   if(!p&&!d.only31)try{p=await spin.sky33(pic,w,h,c)}catch{}
   if(p)p.method=p.method==='drift31'||p.method==='relief31'?p.method:seeds.length?'approach30':'terrain926';
   else p=spin.edges30(pic,w,h,c)||spin.contour929(pic,w,h,c);
   if(compact&&!p&&seeds.length){
    p=spin.local926(pic,w,h,c);
    if(!p&&seeds.some(([m,l])=>l||m===36||m===37)){
     const alt=spin.terrain926(pic,w,h,c);
     if(alt&&alt.confidence>=.78&&seeds.some(([m,l,x,y])=>m===alt.z.map&&l===alt.z.layer&&Math.hypot(x-alt.x,y-alt.y)<190))p=alt
    }
   }
   // Under strong flashes the circle fit may shrink by a few pixels.
   // Re-test the standard HUD only if its arrow is still centred.
   if(!p&&!aim&&w===508&&h===443&&Math.abs(c.x-168)<5&&Math.abs(c.y-124)<5&&Math.abs(c.r-106)>3&&Math.abs(c.r-106)<11){
    const alt={x:168,y:124,r:106};
    p=spin.contour929(pic,w,h,alt);
    if(p)c=alt
   }
   if(p){
    anchor={...c,w,h};failures=round=retries=0;previousFine=previous=null;
    const t={c,reason:'',x:p.x,y:p.y,s:p.s,angle:(p.a+2*Math.PI)%(2*Math.PI),map_id:p.z.map,layer_id:p.z.layer,confidence:p.confidence,method:p.method,ms:performance.now()-t0};
    if(!aim)hud={...c,w,h,at:performance.now()};
    spin.remember(t,p.z,pic,w,h);postMessage(t);return
   }
  }
  if(compact){
   const p=d.seed90&&spin.resume32(d.seed90,pic,w,h,c);
   if(p){
    anchor={...c,w,h};failures=round=retries=0;previousFine=previous=null;
    const t={c,reason:'',x:p.x,y:p.y,s:p.s,angle:p.a,map_id:p.z.map,layer_id:p.z.layer,confidence:p.confidence,method:p.method,ms:performance.now()-t0};
    spin.remember(t,p.z,pic,w,h);postMessage(t);return
   }
   if(d.wide33){
    const k=d.wide33;
    await region32({project30:[[k.map,k.layer,k.x,k.y]],wide33:true});
    const m=spin.verify33(k,pic,w,h,c)||spin.terrain926(pic,w,h,c,null,{project30:[[k.map,k.layer,k.x,k.y]]});
    if(m&&!m.ambiguous31&&m.confidence>=.76&&m.z.map===k.map&&m.z.layer===k.layer&&Math.hypot(k.x-m.x,k.y-m.y)<k.s*.44){
     anchor={...c,w,h};failures=round=retries=0;previousFine=previous=null;
     const t={c,reason:'',x:m.x,y:m.y,s:m.s,angle:(m.a+2*Math.PI)%(2*Math.PI),map_id:m.z.map,layer_id:m.z.layer,confidence:m.confidence,method:'terrain926',ms:performance.now()-t0};
     spin.remember(t,m.z,pic,w,h);postMessage(t);return
    }
   }
   launch33(spin,d,c);
   postMessage({reason:'wider32',c});return
  }
  // Reject smooth backdrops even with a high contrast centre and a camera cone.
  let sectors=0;
  const luma=p=>(pic[p]+2*pic[p+1]+pic[p+2])*.25;
  const spread=Math.max(1,Math.round(c.r*.025))*4;
  for(let i=0;i<12;i++){
   let n=0;
   for(let j=0;j<44;j++){
    const a=(i+(j%4+.5)/4)*Math.PI/6,r=c.r*(.32+.032*(j>>2));
    const x=Math.floor(c.x+r*Math.cos(a)),y=Math.floor(c.y+r*Math.sin(a));
    if(x<=spread/4||x>=w-spread/4||y<=spread/4||y>=h-spread/4)continue;
    const p=(x+y*w)*4;
    if(luma(p)>224)continue;
    if(Math.max(Math.abs(luma(p+spread)-luma(p-spread)),Math.abs(luma(p+spread*w)-luma(p-spread*w)))>=10)n++
   }
   if(n>=5)sectors++
  }
  if(sectors<4&&validMap(2,0)){
   let arcs=0;
   for(let i=0;i<12;i++){
    let hits=0;
    for(let j=0;j<32;j++){
     const a=(i+(j%4+.5)/4)*Math.PI/6,r=c.r*(.56+.034*(j>>2));
     const x=Math.floor(c.x+r*Math.cos(a)),y=Math.floor(c.y+r*Math.sin(a));
     if(x<2||y<2||x>=w-2||y>=h-2)continue;
     const p=4*(x+y*w);
     if(pic[p]>126&&pic[p+1]>75&&pic[p]-pic[p+2]>42&&Math.max(Math.abs(luma(p+8)-luma(p-8)),Math.abs(luma(p+w*8)-luma(p-w*8)))>=6)hits++
    }
    if(hits>=3)arcs++
   }
   if(arcs>=4)sectors=4
  }
  const recover86=()=>{
   const p=spin.local926(pic,w,h,c)||spin.terrain926(pic,w,h,c,null,d.seed90)||!d.seed90&&spin.shape928(pic,w,h,c)||spin.rimSearch86(pic,w,h,c)||spin.recover107(pic,w,h,c);
   if(!p)return false;
   anchor={...c,w,h};failures=round=retries=0;previousFine=previous=null;
   const t={c,reason:'',x:p.x,y:p.y,s:p.s,angle:p.a%(2*Math.PI),map_id:p.z.map,layer_id:p.z.layer,confidence:p.confidence,method:p.method||'rim86',ms:performance.now()-t0};
   if(!aim)hud={...c,w,h,at:performance.now()};
   spin.remember(t,p.z,pic,w,h);postMessage(t);return true
  };
  if(sectors<4){if(recover86())return;spin.lost();previous=previousFine=null;retries=0;failures++;postMessage({c,reason:borderHint87?'boundary87':'blank'});return}
  let v=template(pic,w,h,c);
  if(v.length<500)v=template(pic,w,h,c,true);
  let total=0,sq=0;for(const a of v){let g=a.G*.6+a.R*.3+a.B*.1;total+=g;sq+=g*g}
  if(v.length<305||sq/v.length-(total/v.length)**2<1.6){if(recover86())return;spin.lost();previous=previousFine=null;retries=0;if(++failures>3)anchor=null;postMessage({c,reason:borderHint87?'boundary87':'blank'});return}
  spin.setGoals80(d.goals80);
  const dst=d.destination;
  if(dst&&dst[0]!==goal&&(!spin.active||spin.empty||failures>=1)){
   goal=dst[0];if(!dst[2])try{await neighborhood(dst[1],dst[3],dst[4])}catch{}
  }
  const send=(t,z)=>{if(!aim&&t.c&&!t.reason)hud={...t.c,w,h,at:performance.now()};spin.remember(t,z,pic,w,h);postMessage(t)};
  const rotate=async(nearOnly=false)=>{
   let p=spin.search(pic,w,h,c,nearOnly);
   if(!p&&!nearOnly&&(!spin.active||spin.empty||failures>=2)&&failures%3!==1)p=spin.recover107(pic,w,h,c);
   if(p&&p.method!=='shape928'&&p.method!=='terrace927'&&p.method!=='terrain926'&&p.method!=='color107'&&p.method!=='relief107'&&p.method!=='terrain89'&&p.method!=='moon88'&&p.method!=='pair'&&p.method!=='rim86'&&!p.z.layer&&p.z.dx>1){
    try{await neighborhood(p.z.map,p.x,p.y);p=spin.enhance(p,pic,w,h,c)}catch{}
   }
   if(!p)return false;
   anchor={...c,w,h};failures=round=retries=0;previousFine=previous=null;
   send({c,reason:'',method:p.method,x:p.x,y:p.y,s:p.s,angle:p.a%(2*Math.PI),map_id:p.z.map,layer_id:p.z.layer,confidence:p.confidence,ms:performance.now()-t0},p.z);
   return true
  };
  if(mode.mode!=='auto'&&(previousFine||previous)&&!spin.empty&&await rotate(true))return;
  const preferred=!!((mode.mode==='auto'||spin.active)||spin.empty||d.rotationOnly||failures>0);
  if(preferred&&await rotate())return;
  if(mode.mode==='auto'&&preferred){previous=previousFine=null;retries=0}
  if(d.rotationOnly||spin.accelerated){postMessage({c,reason:borderHint87?'boundary87':'detail',ms:performance.now()-t0});failures++;return}
  if(!previous&&(previousFine||failures<2||failures%3===0)){
   const p=precise(v,pic,w,h,c);
   if(p){
    previousFine=p;anchor={...c,w,h};failures=round=retries=0;
    send({c,reason:'',angle:0,x:p.x+p.z.ox,y:p.y+p.z.oy,map_id:p.z.map,layer_id:p.z.layer,s:p.s,confidence:p.confidence,method:p.method,ms:performance.now()-t0},p.z);return
   }
   if(previousFine){postMessage({c,reason:borderHint87?'boundary87':'detail',ms:performance.now()-t0});return}
  }
  if(!preferred&&!previous&&await rotate())return;
  const r=locate(v,previous);
  if(!r){if(previous){round=0;if(++retries>=2){previous=null;retries=0;failures=0}}else failures++;postMessage({c,reason:borderHint87?'boundary87':'detail',ms:performance.now()-t0});return}
  anchor={...c,w,h};round=0;previous=r;failures=retries=0;
  const f=r.ref;
  send({c,reason:'',angle:0,method:'atlas',x:f.r.x+(r.x+.5)*f.dx,y:f.r.y+(r.y+.5)*f.dy,map_id:f.map,layer_id:f.layer,confidence:r.confidence,s:r.s,ms:performance.now()-t0},f)
 }
}
 // This optional index is used for wide searches only. A surface match needs
// none of the floor packs. Individual files remain the offline fallback.
const sweepAssets=(()=>{
 const packs=[["t/1OEAiIy0e-FUTRbEItl8XXjMigiJB5xlUKbBoPIsXjk.bin",[["t/zKZfqBk5eETs8Hs5ytWUmkg8PmnSQ4E_Bwy40J1FpPU.webp",61654],["t/vCwpTA0IOHgfDSrnh4vbCT4XSwub-rK58hTouJlntC4.webp",70386],["t/S0eGD_oRU-1jdkZBgPKVc9JAr7sjsPrE3xQIyHS-1og.webp",31166],["t/q55SCf5ymUtumiju2aaDw7hXK34JJJHRYr720WUoWDE.webp",19834],["t/e3DXeBhlu8TT7G1DQJi_XO-JdlkDvozj5uaMhkM0C3o.webp",12026],["t/pJpXQHFgbnZL1bdLz1hYtMlScL3lKS30kk0VXs8cbao.webp",23756],["t/LrGjihcaVOE062oMS5EE8oEmPef_YOp2HDlsGoGuPhY.webp",38418],["t/lD5NW33dQzP1rwJTum_9XWzLMeOjOanLEGEB43zy1E0.webp",6348],["t/5ISdNKEId42BByHYygNKxnKBVaOt52-Qi5D00OtMKro.webp",41256],["t/9P3Y0UohfBFPpfm1nyujfErgY75NmgcPOFvtBeTbYUE.webp",28538],["t/6GE3mprHLjK-KOmIR5f07HvpkWms0GtFERcfcrxwugU.webp",18552],["t/QwLZ2Ye1LWXY9WujIP5pTmC5bw6QJG7N4HLQun0XQYU.webp",4622],["t/kzIZjUuanJAV4-Tk6M6lYbnGP0W6iDGz6LyZpD1HYSw.webp",17008],["t/UgMZQyGhSPZgBhMqZsML3tjie1RHuPf4vHB_m8Yjajs.webp",26820],["t/ADIJRtphygwLqMetfsZ2Lojo0iQB15Tpo0z3xsUIuEs.webp",11978],["t/UrEHy691aq2pxe06fgj-yYYSEP28tyr3mXGDuh7_HSM.webp",31596],["t/rH_fFjvFMMk0fRbyYolsU6sa8CeHsLP1sELNytOP2sc.webp",21292],["t/hS0EUaUlZMGN-DRNqKbuwsw1751NWFvQFj2aUiU84SQ.webp",15616],["t/EZUz-riodU0d6iRMgR7iZKjoSxP6CZufKR4NA6uWg18.webp",22596],["t/ohOBvfctHUhra0TaRuw9G9Lnu17yZfwJ4pibQm7-DnM.webp",10088],["t/WxiKdgBmBJCUJW9zkH1YwOXLSLcIiepV_xkXBDXDJsk.webp",16618],["t/WySkpzeej8xAhIK_WUOYAbziv7vOrmtQMQoRVoQa4aQ.webp",37038],["t/p003LIIT0sHePlM9zAvCm_ukEMwNY8EQ9k8N4S7Rrio.webp",8670],["t/3PJyFM8MU1lsJK-xe-ozkkSgBYFKt9WzVjb2-TCg9Qw.webp",27284],["t/aeuMRBYzVOttpYipJoGFTnopuXhpIzFYV8GjFFyKGH8.webp",18388],["t/afAqxCrp32s9wRlk9C2FNq0SBBWdxz7_0kkkwbdH5LU.webp",41236],["t/6aTA6XXyVhiyQYjokgjVvXvbbk1hOBH_DBJtIPH39mM.webp",23920],["t/fSGOcTu6svec64U8vybY7cbQMPZjXWaHsiw-WgSBu1A.webp",34512],["t/vgEeHoqMjZtITFoI3Mo9c399cMlLOR50QO0AKXniWSM.webp",64064],["t/i2cjEM1YPTwXDhIDAkubopGIAUg8wdIBOsT_zpjFfz8.webp",2830],["t/hLiNWnpljg9KENQ-3yPsZnRRiMVh_LxY7QxuWNwD1mU.webp",40070],["t/ilfNkS7jqwmKoqrbBjTVFRgHIf5JcK0u7LXPzyWS0Qk.webp",48326],["t/LXfMY77k1sbpYEGkYksgnRBvZJPwmmA2afQbH-IGZ4s.webp",22934],["t/_-wnEZXBiQE21NH5zQWnau_eTNDPXqSGab92V_P5Nhs.webp",25628],["t/lz1P4GFnhJC4hSGFOqzTZ9DWg1KBNDacbxy4vpPcxw0.webp",29894],["t/UQ28H4w26XIGmIIv9AoREObYY1drE1K6Uw2a9FeXsvY.webp",23702],["t/aorxHFh65Zh86T4jvY5uriGQgmDHbve_XuS9UU_4HZ0.webp",51868],["t/Jigs-DmCARJwfLMju1DEJYVHWCgDb72ScL9zzsr4M64.webp",15810],["t/4DD2t5JRmCVs0bInXAzRGWhHZFVRDQMFqnU5xeKJdC0.webp",35984],["t/LlDy8FfIDVjdZ8BzEakjhqz3rkWrmgrAkPIxoDCgAAk.webp",34010],["t/MArXeFULGlklkUZPCrfBi-U1EOVdfp9zrw_7QHGTveY.webp",20958],["t/mYzyoJFSy44LoT6UAEzFXbHqlz0-OckYLJZ01beikqU.webp",24012],["t/nhvt1GkUGsXBBHLzx8dU4taXYjZeXvXpKVt0OVubHOM.webp",27614],["t/gBPxNcxzraLKZk2Yh-OTdao9dVGmopURtEykPOTRWQI.webp",47938],["t/LMsaIP-9iw-pZpj92hFle02fUfd5zxYWVGCfgBhXn4o.webp",18690],["t/HKRwXzcd98snl0cKPLPM-lU-uiBVzPYpzfw7zIe9z5w.webp",8582],["t/pmmuRcW_-Pg0gD6hFQWFfVdN3lnW37v0ey488_ArjoA.webp",17730],["t/ujNydj6NvTpssy6PQqs8rGYcNJ43ua0thsGQUfCMe2E.webp",10962],["t/-ucRdySrQV2SjESrIIL-Bf0jQxtMu3vFcun3ds1oIe4.webp",23942],["t/w3mryDiObrXbWupNBvGA1R4ARHMzZeA6Hrac3uwe9Ao.webp",16158],["t/002GwviLuLDSJtQZPZGbO5_ALH1OBKxEbRqS-L8STtM.webp",6508],["t/3L2N2LJ_xfNX5QeR-qJA4mba_IdS7bDWsHSrkCa-BSQ.webp",17178],["t/cC5CN_fnzDu3pDknK0eNPteu0JXaVZzDTHbjfaC5zuY.webp",7686],["t/tpxtu68iuAW6Y0ADiRu9qLn8OPxJYEJsAj_t0oOczzI.webp",7326],["t/b_8k6zbICwAXryTAUvisVcuscrSFCs_r-CPOmFAVj0o.webp",7684],["t/X1LgXfBzmz-w1JcCSzND96VY_HVtAgzMRzzqG_N-x8I.webp",15758],["t/dQm0s0-_ScqPP7e9buoeQExwE88FyqbyOEprTqTtDvQ.webp",19630],["t/4yMj-dFglsZmqkvKFnOuwk-8fpQUl3Bnso7pfELpwJw.webp",13480],["t/oCBDV0o15UsdWvRBS812eKkvzuI0l0if3GzfzKtEsd8.webp",16312],["t/w3_P36pho-8a6VDn8v7QEQWS3lbBmVK-hnUL4VMXMwI.webp",48374],["t/FjaREkPLKuOjzL-vStekqGGcZsTVXgEq1aN_UwrxUBE.webp",33378],["t/abUIL_mnK5eiHdm6EvYeGqdASabGQHeVDZwh00yL7yY.webp",24636],["t/o9G0V-p4O-Ew9t_h8w30W8C2FS3d-w38Bqbg0CeY-iY.webp",15066],["t/xcpgeXay7GJPWfVwwPc9Uwp_AMDc6ijNGwk0QiPinXw.webp",7586],["t/BYSjncSsvL33s2P2Wvgm9YJmd-OHPKrs6oWysTfKcqM.webp",7596],["t/JXbga_ssyU7ULVfOA3Zu4afvbWes-avefI6lQcj7ayM.webp",30138],["t/FTd9jgJzNBz1ztcoKsaTQ5FXn44-bY5EgCSQeQhmiZc.webp",9636],["t/4jm5sotsiuTImZJ3dPBpdfJ0HXQbWIcCcaPkfpWuIok.webp",16054],["t/-n7rY_NWteckP6qHCu0oZFts2eFv7ibBXvV_w-eXtLI.webp",13502],["t/uB46Wq9QcLtGcZXvAasXcQBu2HaCktEwgjJaXhicyvk.webp",18048],["t/dlNV_X03GIsFoaqyRp9i7mK2w4vuG0ic5viHAf1Dwvk.webp",7230],["t/XW6YEu4pYWiAHn1Iuz_8cJd_KK9VSICHVJ3sEielyP0.webp",13936],["t/7KHL_0xOT0RdYg9vYf-aevweKCQMU1xSCUZgVhe_jDA.webp",30462],["t/qfo1DvwyidOymCulWzFYxZKL7wuk6HEjwp2EmwPvN08.webp",9008],["t/aeLY3yqyJPVlSny9-e5bOD06UFrup6vS9uJhjviMuHg.webp",5622],["t/JgeKayXnIMbmjnuuUFf1uI794-scxe05LyMh1pWObVU.webp",16310],["t/kBF-fAzNFPPhAWnC93_hKqgdpw8YR884kDLroPTBOqM.webp",9550],["t/GzmNIXKSBtJ2Ncgv_C52ZRLcfSyIcSEV1tw5R2cz0nU.webp",190160]]],["t/55Ms0FY_eWZwEp_hbno-5HBwZBc9gCdHc_-rJdM9S-4.bin",[["t/ixB1ir8HuswKiOZ36joB8Wa8YDQufAzJkw_KJVWQm5w.webp",56048],["t/R5nR7hCUWYEHlcC1qrScCndvobGlAfz0INyAffrPxEo.webp",19598],["t/7a8AMUC3bnms-RmKnHbRyHRA3fFUQ8Lf_E43WSE2n-Q.webp",25006],["t/RjUaTBUxF0sbQkyYJuNUzG1fAC1LvX5zwYUJ4U7itrU.webp",67188],["t/psf0wOGfyqpPg0PcX-uZ7Gm4fz-1qF2g0oX46YODBSU.webp",36798],["t/Iez8k0iCz5czjlyiNsWrgkvxT_1zBECXrUFQu-1gaso.webp",22518],["t/QlBnJOw5BWbqcDbzsAwsifxj0gJRYzPDynxTgBDHSak.webp",28224],["t/hVxjEcQpCZof8f4GvKV664w4jX14uUixySqoUxH4jWs.webp",37186],["t/Xth4UAQnogniqkKIcEpbhaI5gSKba1-D68pKuwesGEc.webp",18326],["t/DEAfIuVvyxdHgSHYCbV8P63aqqPx6hvai5uktNCvjkg.webp",11860],["t/zHgkImvIfd-BeR0nnCx05W7L1kTDPCcwvhvxz4LWZHI.webp",15294],["t/ISCy_eayLrj3ZdU4zBtbw5zv-2D_XK1rhapCdCMk-84.webp",28948],["t/Z7xdJY-w7BLHpwxbAS5jaOmYpyFseLZof1kdHmCEnaI.webp",20266],["t/NE1kLcYfdys6sHqBBya_NkOylSqFa7591pFTsQ_bFgw.webp",20932],["t/2RGd3m23KW3WhW3gqeJiI8a-D-9zB3ejnWP25Zwe1eo.webp",25640],["t/Zsl1um-pH2xfJqjXcOVxaH2Zn11Z5fzKQ2PSWu1sFso.webp",16460],["t/df4MjKFO3NMcp99jJmKeLBC5olWpQAbfsozFzSkwOaA.webp",11920],["t/RB_27Ml-IzZ-sZLWKljaGCQTupvYVdSNEBTfEvBIQxo.webp",43010],["t/yRgNOU-bCpQEkRbun2JWNT4U_ifk6UbyAubqf5QkEtQ.webp",26584],["t/tsj5-4NODXZqH39dBs_iwG8AB4sY2c4HgTJc695rYTo.webp",44976],["t/2KYeWLw7jMdvllUbXkq-bS2ehG3sXHvpS5dgeiRXlho.webp",62038],["t/HL5kw7LAuvaJL_NDSteoIUh4U6xcu8mLYENjZo4Fckk.webp",57224],["t/kxaK0zfC6aeTkeLKUysEEBgb_gOPsQAOtv7dvuNKxt0.webp",37874],["t/by9OBYeW-88kOs5mYtls9nKvFbOCxTejxVkxdYkyENc.webp",39422],["t/tHCvdsD2q6mzhHMbVXwEzmlGAu7BwQ7SheCgEIzpCwE.webp",48060],["t/2Wtx6AFSAGzyOdCZ9pBR8UktBgP_Etk_71tXzrMHwVw.webp",5344],["t/9VdbYTv25k0H_FlUEmJKSqP8T5AeUzZe3fZwjc8Dplo.webp",5898],["t/zst6n7Rjc6RCQazvFWsXBdTWlVl9nuuUouLY8ktK3HY.webp",639604],["t/jN5jpmAYVZERZTvovFgI1JcvRXNA-U7M1RBcVfznQeQ.webp",35922],["t/HwYdZQb4eeJbvaXxFbgbKV9lGtvZkYUAdXp1sUnVCIk.webp",33030],["t/mNJdUn9C9wvFRf0m5iHXRloxEpSaJHilahHhmcxtUhM.webp",65296],["t/6_pITmOzry8enBCLaTQhDMcza8rmHoRIc4h_xZgqO-c.webp",40522],["t/iiZnWU6lZeqb6rgwyrOGrWKXftdnO9mYh3NHUd1wQ0A.webp",8462],["t/yrw2NUr-RFiKp_dT1l5p4RHgdUj91Jxs0XX8MoAkl8U.webp",10020],["t/R_y7OGlme6A6IVRXSTXsZMRPCuU_4quDUGdPnLez0lI.webp",26546],["t/NI79LIzoO0PR3xYmnX70TmDOesTdFdTkMzcyfm_3r_Y.webp",136336],["t/jHzNy22E9nJUYx6pj2rDsmHryXbd1bWSeXgK9Nxodlo.webp",17672],["t/BpoWces3x7OYxIDoS8Su4il237pnEf9Tiiimwq5Ljgg.webp",17062],["t/w0NNxThI8ofVUrAVQiNeuFDsN8AMj_lnZUUXoPUhuXA.webp",19418],["t/84xMm7OJcTUf1QX-k0yn-W56j3BylpYPQDJCIXDUBR0.webp",16408],["t/r4OgIkQIxWNcnmzalta2cRASQoAG7LXPSpebk3BW9ek.webp",26288]]],["t/-0D7PjVekoFoXvcqmq3Xw1g_k9TdAjo0rr1L1p2PfpQ.bin",[["t/-rvJ5Ap1YHH049Gs-PI3LuUWWcLCavreU8K0LPbF2vA.webp",336230],["t/PexRjioniM6qIMLAfuKF2JSo-bStab26gu4LiTewc0w.webp",29194],["t/ZBTe1hGR6uyTxt1h7ezZCX10pOJAgJVHsxZ-1X6UBWQ.webp",5844],["t/yjOEAZ-4X_TZyhN95wnk_D3YAE75yfU-vw9zNjfx3-s.webp",187850],["t/OlW5wSUc1K4B6HxP6kwIdk0Gj9S465hwK6FeRLMtT7A.webp",2520],["t/D0N6t3z0ngTzbzxaDvC4X90UQ9YBgaPMjIeWVREcRfg.webp",3762],["t/mJJZnIPokvB0dJBOz3fV9lis61J21-cdfwzAn_JH2yE.webp",4674],["t/MXM30dj4Nevq-tMpAOm1Me9AkqKI7YX1XIEmP34dE4c.webp",49610],["t/4XAOUoosMFnptqQVsb4UOLfwuU4KG8h3CHzsjbyJrXE.webp",7994],["t/Jnv3aNFjwfP3apm6lfE9iHWaSr63lAlX4uBtVp174m4.webp",54418],["t/fFYZqrxx0VzNVDFfw5ocfT1R7VCVBPF5_NsIe_JP49U.webp",11186],["t/6Km2lS_44HYpQJJU0Q1SKr-hZYl1CNQ-FWpEwnWH7Ng.webp",16120],["t/Orp7jVZZmMu8FtICdPYZv_aTZS7OUlgJ4zuAjHaWwEw.webp",13194],["t/HiTU-r6YcCKanHNIBjjkES9Qo0ynQi7Y8rpT5udOj48.webp",5872],["t/VC9ZWHCDIbMHvn9hC0dFy7ndTIL1AKKzVRSYsaANfqw.webp",10232],["t/qvyMhbkSuaV-ukPWlN9m042XISWyyr4P2o2blIkwU2E.webp",4514]]],["t/K0yB2NiP7R8RQ0ExXXhO7rms2tj7wrMvw5U81B0JEJ8.bin",[["t/uudYzbF_1N774Zta-dFSNlUHgzSmLUumPtFzYAoAPZg.webp",14526],["t/xN3QjFjEo-IJWjMspY1W63wi9c8M6LT-52_AayfHUUw.webp",6756],["t/gMG218VtqK0tPqUSRcZo2aDoWM1ExtP2sky0hCcqf7c.webp",41134],["t/uD6mn64-zBLxHMgMxmmQrpSN3BX6c6Zcu5vIhqynbiE.webp",4518],["t/J1OhXcVs-qVNyDSzf7rSQVsBRuMzcldLjPostaatGbU.webp",5334],["t/Ov9cljRadL9kZVUK3HY3Utp3kKub3c30SC5nPBbnB88.webp",3992],["t/fSJKxDzxemdu6ra-W6CjXSnXUnr4BgMeeXrQ-BxNRtw.webp",26656],["t/uXM6jDYhKw6Py08eCpDWfeJRxTTJkOMj7jbw7WAKS9E.webp",21844],["t/Kxq9v2Vt-aFd6duo8HLU4TdGAbMeH2uFD0PebT1R2LE.webp",148602],["t/CL7_c0yBeL_dwZCDHsv68lk9H46vbAgNG3c99H0IP6U.webp",24286],["t/Dv-XRHyc3vNH3hkO0ER563K4NK5qeEnztJ43RU7DmkE.webp",23250],["t/9MFPTwSYX4O6-s887h3YY6W9Ps8o6aCzQnVh47Wb8lc.webp",27928],["t/GY-zPYqvc3KXIR4_cIDNBGyw-QyL6KGlW1iMH73mN9o.webp",9764],["t/bmItkuJgr3M3HFywrLBhxDCNuPfyrtw7tr5t3e7GCzw.webp",24544],["t/gKXqnJmPvjntmGfCQFL1fvpKnWJ67F4AxXmzXYTFs0Y.webp",16216],["t/BdrpHyM8ULBb25pUcxQebgD2fWqn64dFgSSFCrH-BhE.webp",9170],["t/n8b-q5L3X5fAKXFUANncPJYxwqKU2PSwhxPHTY0flU4.webp",20058],["t/yGWvGoX8PyRsh2f7IXk-Q76uWdnlSjjCSAERa7GJkVg.webp",22678],["t/q1M6Yg8P9Mn3BcSi8Zst_1p4TQKWiclgpQfefo56ht0.webp",29786],["t/YLz3DfYMektVmjTYkNrYqoWmCr2A_DMPJZYG2oauGC4.webp",9458],["t/x30_3yUQGbnzU_SpGuPAFU8TCWIjx3eT7IAtLQZxr0U.webp",26340],["t/5-FqMicVXzWt7x111s-irQpO1fGFIFPHG9QmXpfHTww.webp",18984],["t/aW2GYG_2Iyu-05mhDHF3XbcjHpbUF-V1SoMHOR20yHM.webp",21764],["t/u8Jy4wXCi0-ELoqHFyv8Vd7Dva4kXFL8Bfk6g7P_KmQ.webp",18414],["t/55Ripjj6fqCXBsIqGu29Bd9nOiEHgDTi1CC5XEIqmyU.webp",21546],["t/OPWgNLHTA4Yi1m5MDQfHyApRzz9k-yT24AANe7DSoT8.webp",15206],["t/XdVl5aO8T1oBTchkAnJFIzJ2oalWmZD0XrmvQfviDeY.webp",17156],["t/8ZD-j9BqGtQHoecxDDH9cCBdnuHHNoeeATmK322m6WY.webp",14280],["t/_f2Au6uhB4vS608R_ZU3P4ys0AJtgmuejIaUx4NFEYU.webp",11194],["t/H08yKLkDVgYud0Li3nru5BxuzOx86r7-VmstdiYZjbE.webp",5644],["t/OByZ023fAgALObYeb3mUApw9jWxxpoRr6EpyNEK4ND8.webp",894],["t/fXx6k6KnOVB4KfJWxQZi2s4wYyYc7geIZ2ZBng2hdTA.webp",1784],["t/zer6PQNNxtVTpPN3pzU1uV41vlBeOHJpqP8PornEhbE.webp",2552],["t/GgpszW2LIVsdLtC4Ots2LL30_yRkJNgclPT7D8CQvN0.webp",8534],["t/zhZuZoqxngA97idjq2GKFvG3P4t7SssjugvmUtHUV38.webp",2930],["t/jsFnUFEpCb4PmSqOnAgpnS3BnoFfa0zqH63KJTNwtnk.webp",8924],["t/iYsn3aJUaH46v9vaxPapWMetefpRuCd4C-Sf1pqSZjw.webp",7042],["t/Pv-HGCDTwYobdmw1Bs3P6g6xn-exY3WEjIa7oHRfC1A.webp",4854],["t/zYVJFPBn0PKWKWH65uw_OIn14lj-m3TISKUPsARVP3M.webp",17022],["t/6M6MqzfkQ6gqiu_P2kgHEEj9Smfa-lM6fQJ7T49gsLU.webp",3306],["t/5gwq-y2wXnp3AqqurYQdcmGy6dlzN9Z-7tKB_G5Xwas.webp",4504],["t/nW3sFsSxCs6wXOluO_sLJIPetSvyYe6HkkaBEtARdUo.webp",39654],["t/16PlI2mv-eSVU6qKs7rcy5g9dPE7b74LbWxFzFFXUTI.webp",24824],["t/S_HTfz_CswbRoAn7qZ9IlWIMcdACZOf-nUinoP-dTYk.webp",14168],["t/bCOZmvheWazIpAFxyy6r_inPHAbRO_Dgp-DQEfjHWDQ.webp",15224],["t/RJGJhuL9GddIjcDEjrTqR-MjU15dSFfgZDyzF4Fvk0Y.webp",9076],["t/DqS2SAw6PQN_m5vbjiazpOA9ZNk5Ax8c-ncmKXrN38w.webp",10936],["t/RTeUQKnCZka4KM58_72zxi4kM3UMAhF0IrGpG-P92s8.webp",8558],["t/Dkd-sd8XhJfFjY50AMhquqJ4Brh7jPe498kJ_F1R6pc.webp",13294],["t/aVh3UXZ1Uky7XgnoS5UINrqcDdqfSB-hC6McB4AU_cE.webp",17326],["t/uAIpzUEoFatCGxHGXlnRkAGnQ9PyJP4ZBXwWf-iGqYU.webp",8362],["t/WEnUDrbUa8SHmNHmsC6uHnp5DFrWWg92HaFzvS6N8mY.webp",24638],["t/qbTIuG5G-TuboT-rs3lp5M0iXC1yg02__y_aAvBqSA0.webp",28140],["t/KpGAd5EzBSqSqXzmjIwp515qh-Ohcb5A-aWN8-fN96Q.webp",39460],["t/-iISzRQzMlWYS0utJ2Rqy1gzgy_H1jZlOwo0Hqga59k.webp",80828],["t/vyesw7ZfFqkRHHBnrhNQEAD-AurGEnGFfdezMPwG6ec.webp",14180],["t/rUy3xQ-A9QGmWBB_Nt8msRj8MCPsyUgZOmBPtCmowMQ.webp",9514],["t/_IYeFcpxGvBe1kLpyytaIYwijTEJjPvZYbOUa5JO5f8.webp",9250],["t/dPvp2kogDw0uiNWaWLPOyJr3joQZ-Ek8xfOAAUM03kQ.webp",5624],["t/MvdCMlubsxO3yvCgmJ35AaWeo1-XymlvRtnbfEQjpZU.webp",19850],["t/pO4uxGFoir6ouv6oF9TmRAGSfsC6-S2tV31tuRJSfS0.webp",8874],["t/88hlVE8z-HylD7ucZUnfj7DRemckkg7oLHzNH2z1hbE.webp",16342],["t/TU-ZubKa3Xa5CflbC4lpRbYTqTDVGpWRjGojecd02UQ.webp",9966],["t/1Yiu_6zKHWZe7t1K3uszbgN0zYmunMWQbUO16cGrY0k.webp",22972],["t/xkXDNAIP6j5a19jdZLhAD4hP9PqFAyPmo4_wPaZiAB8.webp",8548],["t/RRskk0Z2BT7InIZiqv3p2hoKAGcocE-vntdy7zHwRrs.webp",5144],["t/GmljrYjZ0Z-YLEuIUWv2CsmvXgHDoH2pbHPEUCY4PFE.webp",21576],["t/nRlCtf6R-Enhg1tpVpU3zEWsTfdhuowQgU3sv7HbTHU.webp",10384],["t/fuE7rMvP0-k7GERfS10vDXXTQRqVILKb-3Beko8u1O4.webp",15266],["t/yTbngFVDAG3LcqjHF_NW8iTPzl_OmUdwEvvUyqG-wjU.webp",26372],["t/OZWJ5QNsyOdySy7vb0evRdLCuhP5UBhABlop3lQVVnM.webp",2624],["t/XaEg9GuAtsmn9QadrCZtI-wgNyMK66d0qkgXZZFXGPo.webp",5630],["t/TdBvpo4otQXswWK-eealWMJ8dhVoqLObRbVxHY6YO7g.webp",4882],["t/4IWlMz5T1VlRcY-hFFja6CIN2OWj19PDebcr2XF5P1c.webp",6148],["t/kE73ujTCifN5y8_k50znQiKz0XbLlZvVVjyR-K0BF9s.webp",4572],["t/CGlNXghsMFqZCP9m_8DdhTRV4oxKokYPnZPbz3E_dzM.webp",3286],["t/WHrwV0-IFy8OvxWSur4W_z4oFo_iLjZ-9KsXM9xLy7g.webp",4102],["t/eoWPo1FHVD31Bpoybzc1xFKn_4rGQCPZshRUWkRE_pQ.webp",7388],["t/OvWXxAW5PILiGlH4euMaSsIZe5_gkUnX52_k5kgtXXk.webp",7418],["t/gk6TDjFsFNc3dDpqJ-ESzC-IAvhRtrh1DdY2p6N68GQ.webp",19174],["t/ZMo8mLajQRzZUK5jK42EYM-vKT41BJxsF4DXkc9nq_0.webp",11290],["t/9L4toWjb1JzMl1VdVoqBk5c_bNssnT0oF5-h0xA0OVs.webp",14486],["t/yyWFLQlJdeGUIU1JXTloP9ATEKSqyE9XmhjTdsXHMsY.webp",33798],["t/1fIW7B6AmVBp3qr3jT7GRqjFNXgzQtmwTq0EUFbV0XI.webp",5318],["t/QPULCKoWOrSXNv04G0sfisM0euroQWHI1B0jTupODgY.webp",14944],["t/qY4EVhTwpduyH2VpST_aL8BwXXM-b8Dcp_9MbGOzGw4.webp",18148],["t/n_DqKkGJapqitAh-5y-KVPuMK7IomYg8_6ZLwbszS_g.webp",16486],["t/-lMDI6fmLUN9fpe_WF_hImZSLxYEvmhsouBPE-M-z7c.webp",8936],["t/GeZ2oJCFmj7XYmqo2bEbkuiOsoLwAeX7DWbNxeMV6SI.webp",7122],["t/GslbtAqa1Ig_0bpn9Ms9H2zQquLUmYZQAb4oI1dRK94.webp",20874],["t/ZxGQ48xkJyLHvZvWCF_lX2bJE8N9iXEHWL6ZkihLYPI.webp",13952],["t/iWlFefk43aVI3F4AF3y-iHgizNR50EUBcWXo2_C5T_o.webp",5704],["t/5fxvZbWl9UFcWnYQD-RiKTW1g9PFLDlOCOoMOgYFXk4.webp",15084],["t/D8qUt4-jM5y1RardVmUYXk0qCKN-fpSt9Fd9BNhpW54.webp",14986],["t/s2_zyeBiS0k8AOR1NHKClJIis-eR_995UAmHoQCp3_4.webp",24070],["t/RlcKXx8OmNnKNH88st5l10y9LYL3uA08qHIFrF3ozmY.webp",5190],["t/8IGXzvV_Yke9A-WDBKooS6xxm15VFDgEcgs6uCPM8Mc.webp",7028],["t/8dYJ8VfXy1ny4pJ3I4HhX0o8Rie3OpF-xLchNdg-RAA.webp",11564],["t/_yQIgvRklWaZAgjAMpIQKLDZzWIi_fO9806rfPup50k.webp",57698],["t/DqEGotg_3JKwjKEWp-mga6Fa1T15JecdubfRr7Ipamo.webp",4114],["t/oNsWlg_zQ-E5toEnxeBGyTUeEA1NPE2wAZHdqDSzdik.webp",5588],["t/WE7Yb-Hh_vdD1fRqqEs-akG8E-Su1_amiE9lRlpoQLs.webp",15038],["t/A9J3HZAC67O80bDNR9_MWO2UU2AEtIW9r12waJFraBI.webp",14590],["t/LAtkbbNbxP71qPbi2gAKchy92Nu8muIcGSTDztScU7Y.webp",9976],["t/EcdKqvR8AE1I-AIMi2uHYBipw7CvFnaPjYz2joswqvg.webp",13256],["t/dVpSte3Whh0Zu600AFKhFqgCNqguliFlymFjpJixGoo.webp",10926],["t/kUAJr9h3X1h4ucqGMd9fvmhnzzF1-U3aenbNCYyNzb8.webp",7446],["t/SQhNpOX3LJmFVJChc4Rd6aL3oU1A-WyvdpcAWAch-WY.webp",6752],["t/YxrdY0Ut54jpI-e4VSEMbC-WdAR-byaCBXDpLjOjTPk.webp",19200],["t/XpsP5EGYVVaw1VeHTn9qHmFKXTUnz8JrbXsAtMfZJGA.webp",14122],["t/hryXJhDcjNwrcDe-NIU3nID8coNzEbZHLGrlkOmUKbo.webp",6512],["t/zR6_VFUsgpPeXG5-bU9bncw53319Me_w9bKvkDp3t_M.webp",6306],["t/VIksDpgScANtZG83AwbjEjiSzOc9Z6wARCErtrVlnAU.webp",9914],["t/14k3dZ1aJsk7Ydrx96a5DOc4z5gvUf8UgxrtRgCr2lI.webp",9644],["t/6H8TSZaHHnVZbr824PT_yf2CFwRGY51-OCDSi1IbEAY.webp",16262],["t/ku5ot40cOBEyKsYKVw2EjUoKkwLy9rDP5gHYAr2CkIE.webp",41340],["t/5lg_t-3YdWOG717U6J4ZIQBRqJ6hIZArf_QDqX3D-IE.webp",20550],["t/buqSc4EFOMi5jZDVIXTdkv5ayMuIAO1i3hab6S8qWfQ.webp",7070],["t/6sYmLLez6MmGyqk3DxDigK9a87XXalZ_CgXku4AsE0k.webp",22230],["t/JxafwxFlwdUKbTCPtX4VO6dvSfF0dqeDjpOfsg1NuFU.webp",6260],["t/pmMyEixUGrlaOLxpKeO8BHf38gRwqsThA1LIEbVcW6I.webp",11362],["t/Qnz3P311wZmCeepn8_wNp11WATa-0vJGT7y552AFvMg.webp",25794],["t/3IDFv-D1VNWvGwAr5qWyIO8MyzPuN123XZE8U6bzl0g.webp",13390],["t/osFeqsnEC7v-zSk4QRICBHLi-KHc2FzavUGiffPPX1I.webp",11784]]],["t/MBsGkNYvUiNSFXwKxZ8uPCeWNmKRVM6n2gb41YjqmlI.bin",[["t/sCb3bqHskScU1ZSq49VKxoJ-X7iOfGkU6tsqISsAq4E.webp",25198],["t/u6yrZQ7kU5kpajtvwZfxzoin0IRaURwf8CeA5Vz-xDQ.webp",8286],["t/Jq8AseNYrhGJg0ys2iYlyNq7NQsFR31TYyjphNH83IU.webp",9078],["t/bmez4V5vFs99A6gGUtofhmIKxT6EfNtSTfzhfEGLi00.webp",19366],["t/m3WPPeHqAVa_YfmU8ym5UNFDNBLPDyT4tdQBECWoFBE.webp",30114],["t/ca8-kBTp5a9kxKziEuedEl8yNs1VoQRIQu9qLiVbwIQ.webp",14188],["t/Y0hWBTt3GFkXmsPyVDwHN7aoXyrGnsokuWWXEUoNjEw.webp",17470],["t/xCEvrMQwasQ9g-mLeVTuFpFKz_Yu5E7VTMS943KCrjg.webp",11838],["t/bSpX2jdJRYQxcp2qUYD6Xfu5RdwcIVMBmp5X6PBd6JU.webp",9884],["t/XBCr0Z3msReL-Cq0hIYkQiqVao7OlaF7zKXVNsEBEjQ.webp",8478],["t/AZm8-7dobtPrXw9DUWI0fiO8l_SEHCKX8R_QvO9y7vQ.webp",12590],["t/EBmMEPiYJiZytW2zAaBS74RqCe0GknAbizJkczf6OcA.webp",12804],["t/_moMZK87oSTG0yLwI3-dHhzwCiEqxq1O7B4ZTN-9bLo.webp",22600],["t/P2yLAShbegZdwZI8jTxanMwCbhHvzv1IhjL5EKoXdb0.webp",18108],["t/KWI1zVnawBKQmDqgqnyyJPnVdJ6YfSYUgIaBVoz6DR8.webp",18822],["t/AmMN2JcjR9hceZlKECOAVxTYDJLwdWVwehI2aYzUHpU.webp",5570],["t/vCfxOBxV4Mz4wAGVKYPqzAKiZY1xVlTp3gQPwCMqCaM.webp",9360],["t/rNd4KWxRdAED7OX9NOIpfT33-ouXh4Zfe1v-5v42v4c.webp",5218],["t/0PwJR_2NAEwg8922tRmbz7_PlTPCOdUP4PMSOLnq4Io.webp",4638],["t/QvIjcCvGpuH5wTBoGgPynv54u9aH1_1N4UakLBJFmGM.webp",8452],["t/a4-HpzdJ7mwWTvCuccj2U8YFzGMDOaWARMfhD3V6nBM.webp",7910],["t/aC0PN5gdIshhs0_rb3huQD19GNmQHs0tjGygQhuPjn0.webp",5250],["t/lYiYkeUzoS9UGwUni3y4u8nvGjY6vOgRHXCaFKtkGcc.webp",6596],["t/5nWVsRZUjonLZOiBU6bvlcKde73fYHkNQYhoBzKT9d4.webp",8216],["t/XroGIiu39Xgm_--Hlub9xvAqNE6Uljsjix0YqL4wNvE.webp",17758],["t/k3XeBUNxWfo94WIp4fRzA1sUwvwPMj76QQe_8Bco6C4.webp",18164],["t/cE86uUkBpSgBbb_OsuqH4LxiWZom-yiHAePNoGrfG-0.webp",14808],["t/2cbgR-bAheA9Qp24xe9PaQO_otPTElAlYfyQeaXvp_s.webp",23310],["t/_bN8e1JDRQhlUolT7MH_v5MDpC5wPgGnuR2dYyTGx4o.webp",13728],["t/cs7jiXabYX6mPWOe48bgN82TRboYPcOHcy7LniNmfwo.webp",7458],["t/6VYGI6Xd1ytPYG21uMGmFq_AONC-HqXFWByquF_Lap8.webp",11528],["t/R7wsj373L3_30XTzZ3Bo4g4ikyyKtgIfP2p1quZAyKY.webp",14006],["t/0ChtwBeDLjJ0amLmKNTYxQtGkibp9ihcgxn1bfcnIJA.webp",11410],["t/Z2os0Mx3QKo1gsGt9VYSi9ZtAaFxBhDIMr5PaAlnc0E.webp",2990],["t/tHzImqs6evKFBDX5pkaH8LIlKAmSNRW7_aAQ7popKss.webp",18694],["t/1_n_SBjulm8hUjSd9MqFe9c8wLr7nyGVG_HzNgxjO5I.webp",16740],["t/cn6FdBLFXeOUoLsNDm8ZcVtSpc4mxqklkRjFATtv7Oo.webp",7944],["t/aYaygiN5HnpdHez7fSCDdBJAkP7TZupahb2zb2UFjb4.webp",7746],["t/K0IuzzpbiyC3h-XjP7iFRFy2GLFHEIiaajYVl9OFd4s.webp",6274],["t/dJmVNCMKzYhJ7FTywCBwVyCHNnnQSsST9Qk4c5kmwkU.webp",13320],["t/2J7Sd3wftI-2gIAh7RBODUyFC_A4wiZnzIMV5iErQyY.webp",14072],["t/2wyTDBjM8ZkXFvSUjqFhgaIyFUe1Br-CJtxkc3G60uc.webp",8892],["t/5n5KMCenX06FnRNUODbXtnFwDs-cRnVxgP7-7FrAb3U.webp",24842],["t/CtSQTqqxN-X8tPKzoCnnv_nsrM3tI5Ce5rkDQIfLBtI.webp",28848],["t/YxC4gg5lfUProerGP7V9egNcNCx5hxlhb05jbfnbeus.webp",14786],["t/gi88xaOYtclgC1dX1tIT7oK7sF0XRr2ux-NJyKzHqk8.webp",4302],["t/V-THiTESyNDefgCTtBxMGMFLMuDAMA0rWWog2non76c.webp",13956],["t/528sZU6C7iIdXPkavHL3BsQsi4lVyelibeINXMcCM1M.webp",12932],["t/8eIGjwC6KDvKcD9L30c_UMzTEW6FKKnVXwX0WIUffKQ.webp",9378],["t/HuQi1h53oGq6BQ57yhv7qu6GNAHNAR04baq2OY5nFDs.webp",11878],["t/Velizo0ZxxOd6s6fpA99y5bk8jYbydUOOu_GYxiNYuM.webp",25362],["t/tsXPeB-ojn-smBAg5mg5-QRJ2pl8Jbm7lkcBB6dYKoI.webp",11026],["t/pkDbqT2s2Mi5bxgXzUZ2XmhntMD-AgugG5yMYglGVsY.webp",11352],["t/VZE2Z2phxQ_n1nwXJW31lSgENJ_fMqK2eQeO-kDJ6WA.webp",16276],["t/i6urWY9uZWMRnHxoAY2XMWLb7hDh3bQJ1q8iu613S_g.webp",10010],["t/3a89d_hu2xALy8ix0V3KOflVoO8YH9XF--YnN-B3MW4.webp",7216],["t/idhjLkY5XXPUS3ks_py8M3DTkM9j5Gs7gXYR5witjIg.webp",11792],["t/3AJw6ixfq7SnQzJM5md5eMk2dFm1NulNzobFwIQ0iqQ.webp",26280],["t/0bmCEDoAgXW9qkf9ubAx_5J_wmPmwg4IWubxCNNX1TI.webp",15606],["t/1nXz-_28PEYrt-zpFG_tldDm5xpp5OXcbbIGaZyKrdo.webp",1348],["t/7YiavzeNrXzQdAOftlw6uD0-Ad-rO26resrjZ0Eklak.webp",8196],["t/rUpJN4VrWtkv2c4_ucvr4vqEgY7NGh6Nq52J8Ql0Rb4.webp",1954],["t/PnAzrgXTp8BWYnAwHg-dTRV0qNgxC8pT7y-HtoXVpow.webp",2396],["t/g2TfX-00r_4DDT8LYFjUZv1v4CCycMgDBsA8k6bv3dA.webp",16118],["t/cuYUkse-Nl6Y-pMbqVrIiWCSKwbEEedvDy_VXhShFGQ.webp",14236],["t/Q1oysbIrzVpev38wQ4R9NuKWT-Gbb9uftdNlm6xQY-4.webp",7648],["t/kRfAxSWAInZIozw2YZdplDiwLQbLXQbvFRzD3FHmoPc.webp",2846],["t/0WUTYrwOv-fl80_3cMoqQS64Kw4T0z2l9hWX43x0W9Q.webp",9872],["t/WoIRV6Gdhrl2XwPrPZaCFVHIGxm7GwWRyi4ZdKbPQkU.webp",25338],["t/oTk1ouJBVQklKjzwHLWgsxZ9V7y1LOA1MJfJiuVsOOY.webp",67900],["t/dO5KGru1PvfthjZRqsSMIDce-046JQ809ZSbOGtaZ1Q.webp",3686],["t/R73W5aOcPr0iWtDghadhBQ6OixUPL-JlIQUdlxLL96k.webp",22068],["t/2q8CKkdjLO2Htb5JDkuHK6-52SSSmk8cNrMPmfilrBo.webp",10114],["t/tfQiLP6DMZz5z_4gfaFk-a-Kgc2nBUfF87_ZR7tAc8g.webp",10972],["t/Hl-Y0NIL70dnok19f4eFHCreWul-RelIGHPtzn3ImUg.webp",12586],["t/j2Sp1vQiVRhRdodX7pAHLkCq4m8dLLWak1Ra2RoaEw0.webp",10666],["t/es4-tiYJYWDDOG-KobOZUutzriHVDxB36oEZ58Fci1A.webp",5818],["t/mTXSuyIl3InvNudFlDghNQ5IE3arxj9OVTZAsC31xmk.webp",55960],["t/v-WQPfz02wMSin5Fmyfme4EC9OUJA5UxXTIm3SNQZ2I.webp",1592],["t/fN1HsJtj9MOpTrc4Q3aH2HqmfivgWJMleXVyufPQhSo.webp",10286],["t/hnhi15tRJJvjI3otyTfw7YBvg9bR88HKJVVmi-UerNg.webp",9622],["t/tWzJLpO6CLe-UDatHEKd3d1N0xzgRzeKIJL6zd0bTUU.webp",3516],["t/jihI-GpmZqxnIy72hG5132fXOs9RFyn2jqSm_JqqNQg.webp",5224],["t/Xu2rOwHLC7SxclNuMqy8VSzkNgj4lR9qHMBkWd9wvMc.webp",13748],["t/zNSfSx5ifnKfF4onei1z9MmEYEAAXsa5V4qv8P9-s08.webp",14728],["t/Tsj6v-fTVm_MvMGYKHqlyZvBcUsFz4FlHeCoyFYbg1U.webp",2330],["t/R6HRjZZGloDPBN4CEvG-fHyQXAUx_mfq43IuCkxRewM.webp",6102],["t/yTI1ZiA8ZBOv25ygYLRuJX2wUWH7fIjfoF5Y6OXnd1E.webp",8224],["t/AWXRKsJK3KaFQ_JyD9bYFvlpHaRqBMadQEA3ivYKdm0.webp",1346],["t/Sr_8-_dB8UJ6lvtRlfzJZaN76IjT4pcSs405k7T74j8.webp",9202],["t/zPLkBxQjEoPXv_O4RCjW1AqPO8MAGMTEhwc7i3rbGcw.webp",8120],["t/VGN60yoLhb3VKeNFMJZWQSHXk3KiuG65qYo6kVNmjw8.webp",2536],["t/u24Ui-2tJghIvCtyRoTw2stHph3Nan9l3xdKVKHyWnA.webp",12986],["t/yb0OLQP4OdEFExlPtvjw8Qo912GTXkpY6N2U9mQVqs0.webp",4762],["t/lkLYb7N2tgIa05EiLN4TLQI-Ol9NPTY_Ub4hUBKSV9Y.webp",13026],["t/8GLGstW3ldgCo2pT5qruzKIogwUxJSUVT6-Zic6ZKo8.webp",7418],["t/NoDeZzyRv-5VqDp_mmd6u-jQUSQluxMTSbX23nLcijw.webp",17916]]],["t/bLe2uy3QdbfcGO4iGCi4_Qq_1hMsztz5qemcuZ3McrM.bin",[["t/FbGmhGsP1I2pSkGNn6xGgP7W1sXhJSeqpZLrXLikznI.webp",43568],["t/fYXagarVjfeoWCkPGVCks_N3Nh-LJBtSgTFDOQ3Wsl8.webp",36758],["t/ard7uhulA-haTNo4DwqbNvzLUw0Sy7sga--qRq105tM.webp",43454],["t/sVfJVmrukH_FQig_S14AOZ_iVUq0ZlGjBLkhOekDmh4.webp",41108],["t/xox9DjcQ52-AI0muacdPq5Y9rXPETWbAMajaIYCvhH4.webp",45578],["t/0jPvHT1Wcs2gsPeN1qxGbHzs85GsAHLqk_a1OeyEieg.webp",31352],["t/IL1gJzwOR5nB7BrQ9iMx9G8E4gwwODu7005jOnnJzSU.webp",22306],["t/U8oG860LjXEGAk2ThbufZtdGdI_oD2TCUFPFEL1i2F0.webp",40714],["t/IROX-3Ky970eVsUUWCXVfHcEwsBOzR38xYZgqthz3is.webp",16120],["t/p-QD-EVMSqCiBZT689TvVpyNrpPQfjcqejitJNZ5AaA.webp",42782],["t/wnOxKmvFj_145Q0SvzlGRmrxAXzTQ3WIb2PrZIgs-_s.webp",45076],["t/0N7P4ioZaTgs1DjFe88GkRWB4j2FRCmOyg3-Z-vsyls.webp",17952],["t/qGfcuF0d8eoYvthv-F9aZrCEzKA6c9cnlO_JbKTK1FE.webp",39112],["t/fxg7rt9VaWJLd8w6POrQxLxZJ-CJyVw65tDhXflf65U.webp",23660],["t/dxyNjy3bqjcxZN61_FMpFEHPNFO5-slRH33YKzOZvwI.webp",24506],["t/ii01nW3_sz09-KeO_XmsxdDnxwdZNCLBr8cJvwh0H3s.webp",29260],["t/TIOiDbeJ7Yem8leO2ZhUOTn4nJk8VeXxQRxuY_UtroA.webp",27302],["t/uLGXjbsJMeV0SyklWP8_Q8S6LAGFDt-kQF_osqpjTCc.webp",34446],["t/ZILDjCcQMTKfIyrDkXC2VM1ztRR-UaBUp0wo32llCOE.webp",34438],["t/hsL01jfpdqk6EKb2Ersj97u_RSj6_2xcW-1zTYfTcZ0.webp",22968],["t/ZXjfTtrikTNrVQWC2-ezkI-z4sEFVgpiAkSvscit2b4.webp",19204],["t/eGwSlr39ffz9qMSRnQmskbBBHLS2a2G41cy1S99XDak.webp",55040],["t/bNNafxxQjPnomS9FD4OPkVCStX1XmUPYtsKBerhUh0I.webp",16102],["t/Yz0Py9hHUAHTovTgYVMX5AebYSSGzjWMnDOYSN1gyKg.webp",54252],["t/ItHQXvsti0XgvWXkVh4l8wk8G2DNcQKJMY54Kl40pFg.webp",29392],["t/hgsQ-snFNMGo_Yy6isyxU1xapvpanIkITzcreVxVhXs.webp",45570],["t/LJCho1bU38TgDCeWLaTkCqtzep3sfgEZq0uuznFUOUU.webp",55702],["t/H4uWB9Rc4cEiRuKUDJ4lgCN8SexGFQnhJrLUIXcrlco.webp",54376],["t/aaTesXHWfqL3JVyt5Ir_cTua7UhAc6SZnkhOsD19wk4.webp",52614],["t/stcRpa4T5doTmsMj7QhKNou3V4G0eqZheOSb_W5_nUY.webp",36222],["t/3gfZ0m3FwruBIOsVoOhvK0-M9zjpsfwa7sgvIk2xxUM.webp",33022],["t/54otdSkOhjijCcn_CA_Gy_nIbFPLb8AUs17fQS0_k2Y.webp",41050],["t/GJKCOgn_rmuzeZ1S8mo-dK7oDWYCXVmt1btQK3brsC0.webp",38434],["t/urA2Z8kcc_w-_W_L8rCncOTwHGH6csAMcWQR9EdOD3M.webp",41590],["t/JWduTKimFhviDWik0sh1XhQ0WB8oUjHQjUfQvs1XsVo.webp",7354],["t/m4gjnQ5Qf2x8kgLBHQoUIK-sE5RuLUq1H9LTSFchoDc.webp",7464],["t/YIYbmvdqaxygJk73oNVD64wtpA0ZhGBmCrRz460r97c.webp",5764],["t/-BDfXGAFn2b2eDALQn-MYjbqJxVNMT1y2SsJ6Mj59QE.webp",20410],["t/Cbpa_a2G1kW-vvhYgzHmtP6U-tjlKrk2HiB4NplJgsg.webp",37354],["t/NEfUFTwr0F6m_Hoz-H0jmXhppOoz-rEkrvadqOQgvgs.webp",43564],["t/h50z58scks1yUikUSJ8my4ypHTSskcn4zsSanIOVOhM.webp",42586],["t/VyibCNqtFE3U_K-XA6NFmoRzbiAYSE7J550NEmbSw-w.webp",39862],["t/-kTAGwdtFIovZw8gm7rdsneeRoVi9nJVX-V3BP07PYE.webp",36908],["t/fonNpeIsPqQLN_qyUOErpSWo4jxpv7lQRgMboEuS5bs.webp",44546],["t/HrJ59yLM5sS0U9JSgCVtDcdgFWPsynnv4Ai4l9-Intg.webp",39188],["t/AzQsJw94Oox2yffw2V3fOkX-1_CvWYLERVF3qpUH24c.webp",29822],["t/_Hyion1GyAo3VF0kU-MorpD65hHkLFVV6diXkIH5DV0.webp",28262],["t/Fhb7C0S9X7yJhWS6BDzD3XI80g70nI6WnqGr1rRGPaw.webp",7048],["t/SMupFCNJ76NruI_BXvw986FBMNTMnYlWgqnezJtjOXg.webp",32134],["t/z5o1_3BU83NQSsMMZyfoG1FvsEj2CZqNJJl-g9WW-zY.webp",32254],["t/HrIuPsw7pjlL7TQ2dWBR97GPGfj8hDWfhy-y6-_hEa0.webp",32710],["t/MZi7bFsLGQQ3RHySqEN2oKSBqmnZxiNmuy0s6tEH_Js.webp",19242],["t/5KaF4FVT9XZVSlBskxVlL0M4TYWV6YCQORQjx8lbMeg.webp",34014],["t/mMB5tl51nSHxzxd9Ddy3XNDIadSCg8GQ-ejXQ1GjLX8.webp",38850],["t/djJ3SzHd4del_lHnpq2T0uiiYbHtdaqNvPkLtl7Jf_I.webp",22024],["t/twZByUlhtP09vKc1PVG9zUi5OD6a4KBcR_qtY88zhZA.webp",35430],["t/-5nItVNd4bM__2B_Chyx-mDuzmW9MXZ7l0D9DvkBbPE.webp",38612],["t/NzDcwmRPSsnF3Ln_-W4_uYWv_3YmPsjODiHvBN1t5Vc.webp",43788],["t/Nioq8UDCeRg5d98hVv7xRD0e864g2yeqdtW3EZ-nMB0.webp",25540]]],["t/LsdYyw-TiEIQxNkI3RVAb7yutMJhhy11vC7-u_I434I.bin",[["t/J1X5VgNaPR6XswWGeZdrE-VOHSmZOAazhHvvvnnwWmw.webp",27706],["t/zfAjof2sAgelVJMXmxIxh2QPs86R3a9HxY8SYHGuhN4.webp",31120],["t/yZ52DP1iGrbH8zRtCPAcQygUhy8gV-vFK0KJXU_DIWc.webp",29636],["t/MyJqdVzEvAyzXv3aOvbbIf2NDMpvolwN_SicxSUrpjM.webp",25424],["t/_k5e_JDLCm5hNtmgAIBhajT8ByvPzkWmE1rani2qqm8.webp",32048],["t/6Lr1UX_-iFwm8Tvh2bnMJ11AVCeKC0ieNn9i5_fL3Uo.webp",22134],["t/wGjVQHHxNT3hsX1C7mvPAxoTGAx8xBjH9ahHps6HnKs.webp",29284],["t/pTxMvB9RKyrcjKAPXu-eiD02kc6NlWKto6wqx8i8pp0.webp",28224],["t/7sRDfXDVgIBLVD6C1gYFRsfCrz5ESvzIDydlsIqsil0.webp",19116],["t/vfLd_7R9iL9gya-AoJFmJ3QFTnm17vWS5SBng42oRGM.webp",26258],["t/VsQxf0tE2vrTODlrkfaXn2Ai2U1X8AmpDioVBaVz_Yw.webp",37248],["t/QmHmAGHlSocOrk_AFYg-l8xhQYHYt2BH4qF1NEeERlI.webp",31126],["t/byQv3qiPOBqaQx_XxVyixvJR01GhK2HOhyGVZrcl0so.webp",29874],["t/57d9d8EiSN1MQt9o61Y6lFKGztBpdqtC02VC2is2WzM.webp",18636],["t/N3F9CpJJRgeOH2o1itBxsFnq95dLw_Bg9OxhtAEDnHs.webp",25820],["t/d7e6-rNOMnF98OEsFq9PNgJjXYbcZigbNuf6KbppZf0.webp",37586],["t/bnXR520Q9-6V24c3KYGrXk4hWaoHv_Wr2p_QGoiP3zw.webp",49596],["t/DMA8IwNUHlOLqlmo1u6Ov40Qyepf378JWT1-CJMs4BM.webp",50138],["t/gF6E2XVnKtWPPnHOpN6fOLdg8VfFdOg82ISXHrhA_98.webp",47674],["t/XVatAJ9eFJ43B0yAubS8vjgz7pFXsQNEhbsDTys49OQ.webp",35128],["t/TNAyn3HlDobvcXO9j7wLqQV0aQjWX3NYGZRR5z_oxYI.webp",32064],["t/snIvanjuYeJ8WQ0yQF3_VyE5DCZAiJ-mlm2e7BtLicI.webp",26128],["t/r61mLf7H7sK3TTQuty8YOumjk7M13C-pzRNhCKPzz3g.webp",41364],["t/7KXs3We-QHzLKFGcKP7qRAFk-wo5ZxuoImRhQHrZCaU.webp",19616],["t/vz6sahnSVg-9wDLAgzQXSTdFEcHSoBABb2uJYOhwBvg.webp",18882],["t/F5DxnIeGrBxq6fvbC9rG3M-wjsu3KfUZegD6DGAYz9U.webp",6280],["t/o5KmnanpOnEb4jVRnFFrCe8QrcQfmZRKZx1YFQxRv0c.webp",24680],["t/I4b6EXgqLW7uU5UQWCSGwYjo1SM_fg6xF_MBtSlNOlo.webp",35042],["t/l5KTVes9_I6-9hopLp9k4s548io1d_rG6cygAxvYLbk.webp",21570],["t/Mw3uujlxndz-l1tLjD6yia537b93pNqIBtDME_ODRf0.webp",10810],["t/3DKsFTHTxak78_ymm-e9Gop5whWPLJonIJBranxFP0I.webp",40520],["t/wosNHFPL5QAs-Gu5BTje2U78w0tVZQFtgL2SSGq0W9g.webp",42022],["t/K6TWsr7d7zdN2naYVOALVqa6MDeuEjEgNxtLToIHSzY.webp",37004],["t/FzCou5cG6r5KwzqNxgpA0S42W2296Rwe7KYga3cTc6o.webp",31798],["t/mEwV9xsV91vUICxlM3PTSsSlq2kF87uDvzhCBvHwAAo.webp",37184],["t/Il5lmZMrOZI8tix4yaAlYeWIV8FSa1A3uM6sW7CMrVI.webp",41930],["t/qb9fY7Je2qJP9Tik5ThPHIneBuRX9hcMzbD03RepA5Q.webp",42798],["t/JVmQPglozBYopWbctNP4HE1UFlgpR1DSaMsj8eqfIgk.webp",32962],["t/XXb-xNXG4glI13gCy-cO6LTF0iCHc3SG7Qr1je3X4lI.webp",10622],["t/IEoelRkzJ1vBOm0S4I8uCd0rJHFy-eh6EEvtvNamgRE.webp",19582],["t/wDGiAyPNLSJppVHuFRUutGz97ll-HiAYVsOspleFKjw.webp",23476],["t/DiazPiGRoKFSglNeeAMs0_PiZmUqoFCwSoDpjSD3JZQ.webp",53390],["t/_OMna2Fe4UlSmqr_VrUvQhaj5E3Ox36oVBkNhbsdeEc.webp",46132],["t/4a6bXi5r1O5qjMVFlb7_M7zJXZe9P2Ojx7lKOvLHd-o.webp",49676],["t/ttVGt34UmQJtCD92oGbffHu3gncCF9Cl9IAMmG7OKtI.webp",37824],["t/-S8ektCLvIBlWHqKd0MXnUESZ2CoC7cirNud910Ei_c.webp",35068],["t/paqLZUfk0PJUf17qQT702zeNA1o2_ZrKE1-8lyKRXBo.webp",36142],["t/7oyz_wUDHUs7bc4ebhQnteweFktT3kJ6iJ4pty-4MGI.webp",31442],["t/2V5rk8efREauLBXkmEN4Kx61dwRD9X9_u8IrotOYQBw.webp",25950],["t/0tH3juCdUAKo_UNtRO6vV0rYrBG2ohJvlI2T8wYZPbM.webp",36962],["t/SiEuZThl5lyQBaIjDzGJzNI-lCGZsYNqQ-arXfXEOGY.webp",20002],["t/X5145TMhSlJ5eH-lQWlnS7NvZYsn09xEGvI1STV72-g.webp",58488],["t/tdn3Wtv9D1dXYOFdF3jLTaRH96FDzgB4G8gAY9x__SY.webp",18816],["t/CUjbfPjWIlI7uw_E3ofqJHtXv5OIJ7nqy4MrWvTVNmo.webp",30718],["t/2SGN9iAozFPCChCkUnkXkN8AonlpWij4wod2rb-be14.webp",28146],["t/HS3I_fji5jpp8_n5e5t0A1o5x_ZIgj_SqDqMmVYMVA4.webp",50900],["t/CzjhJmVwDtAAbS6XEAS71cEcUgMHC9D040i1urWCyTc.webp",42926],["t/WmSKtC9IZtGEjOcRGJrFeawg0-63cO3SWdABFntfl98.webp",35402],["t/49XxQ2cVSPbTA42ha42fgWfSdYn3GnjDP7nbQXBynbc.webp",33428],["t/pyMFRUaZKOw_p9Zu9keApFhGrhXOLWrGfsuvtrBdKEg.webp",37780],["t/4bZ30F0tZl44tjRshInFhhFxDYs5wTCysnRaLAGggCY.webp",39476]]],["t/wZv0i0E9MUocJCXIU97_LxFy3fyG9ivv0qyx3jeywEs.bin",[["t/HK7ECsmuykQiNR7XT0F-2vsAh4uKmAzUbGdgysfI898.webp",39874],["t/1AZy5rBrzFxGkk311pi-73zVZOoP1csbpZct19RcIus.webp",41612],["t/YHQECqGaDq6F3Rekr3SBwqS7trYA1ulC648q945e270.webp",42154],["t/CfOOrsII0bcFKt_KBKP1wunlY50RVIqoSxzaiw0RMHk.webp",41286],["t/cRRDZarlnxpheYTUlu8qn0ikubp9NHlMzkBpvTLGfwg.webp",35626],["t/N6w-J0KwoIOpYD1xXk3pq_-6uZNTvfqKNBZrbh45EaI.webp",50862],["t/wm1bMTceC96OhhmiKNIMR_ppm-bgsPyfpiPGL3LZC6c.webp",47894],["t/GvmR7z-itC8TbO9zguOF9bFEeGby8K4edC6SPtk0d4k.webp",39258],["t/rBLSlach2T114U0-BMwa_34wLCQC_exS33_qIifjmws.webp",47490],["t/7DkOSsHuok9nYb3OsR29HYQt9euIEWQHQXU0ZyU5PTg.webp",66532],["t/d-CBTxECryM45aNycDQDotmzqizonRZamWjM00nRoCc.webp",48324],["t/sCqyJ1YcqXNNN5PQuNNDk3uybKjllVQtoMzXo1lQC_A.webp",43766],["t/xcSAx_jiEg__0qgnNwep5WfgK9OuQ4R1ppOn9bR3SwU.webp",67976],["t/i_Upnz4vuOEzfD32l3ayTVuaS1bxVNeQEhxldNxjOVc.webp",38676],["t/deIzA3ybIb-ksS_PK7X1XY9qHivvU_5BXVO2ZLoNs0Q.webp",37530],["t/u18iA4nH6kINiQsx5PEZfTX3iCD620a61gSj6SMoOEo.webp",37906],["t/tzAkR2a5N9mHI4RATVku_FkEevmLg4ghXqZkny3zsbc.webp",56778],["t/0dGmOXykqMe8pzoD11YHtoGjh_yViFxhafnK4MfMj6I.webp",38122],["t/7nw_g_1Cn9mQnMMMwvmTaO-WcAoSsNb7JFL5L6EBlBI.webp",72242],["t/1eNrcPiNuMWU0MeDJE-Tn_iLnCVOqIseri3T_9oiGks.webp",70918],["t/1RmQinknHkQ6NDGdSyXDi3cA7GwR8g4dZkyVopofTtc.webp",57946],["t/lOT-tF6TaCHAfe8jGI4BpliaIosNKu_WXopYAJ1urNI.webp",37474],["t/9zkFr-GQV4LvejiJdl3inoONnYRXBwl8Jeqf-rlARWA.webp",60152],["t/b_KeI6WLAYYoiycgSg7mPEF2sfELUSEtTiWwwotO880.webp",33980],["t/M0YyRO-Dj6U9NQ0iCj7am7eAy9TJd403jbCUjDgzNcU.webp",49416],["t/F4zYaMqrh1aF9ucVNslJ3UXoORBPqMIuAw3M5Bgq7Zo.webp",70768],["t/k779ktXRDZBYoieshOPw8Y7hvy3OE75YWsbyNv6FUms.webp",34106],["t/hcOJyKbIOkIACwmrYhBCHuX6B_PbK5Y66y4wGDM8ETc.webp",40862],["t/mtaCySKe9layLMhYTJBWrPLF_pO5orQLMsd4z6bNOuM.webp",67690],["t/_glg78eJNiUEKvIhWcVVYC3CVtf47QXSXB3uvO4CWqY.webp",17664],["t/j1SZFb_j30-BF0ljL5eAQxUIIQzxRe4hiPFrEDPDd2s.webp",24176],["t/XKjfbJxWzZSDKLnC70gmi3CSKEam_hGbwXQmAJ2vi-8.webp",24792],["t/485-is4CT5ANSJgzTv-iBJ4z586JjSk3AWWEr8T3e_g.webp",24992],["t/Pl-lou_hpC-d4C_ZJVb_LyMwcAbo7hxza5nrOMwX1RI.webp",24818],["t/ASjflUTv_2FZJSsPLFbiJm7-nHrgGGdxqFzFUyGtkgY.webp",17516],["t/w5tz9R9tRjC-vV08nATwy1yxFK1IoMLfl4cjoEnZD_Q.webp",17572],["t/KhRe0BtGYpdK4wc1JZcpxNtzhfoho9PqFmsYSwXcfhg.webp",17560],["t/pz72oYM1rjS2zgi1Wsb4Do7vwJXYDU58QQN7Njs9bG0.webp",17584],["t/oV3E7DmMPWP3YSIH2ScB3t_c83v6LWX6PiXCwu5BVcU.webp",13226],["t/-LzvkcJtxkIv5kUtZ9ZN_fpMKKDlgqbZ2TT4AEeD8SM.webp",13382],["t/XoFITwhaCdXO_DyXZTHnb_Yls50mkPWPqPLtGEG-zzc.webp",24728],["t/RfY64XvfusgF5lJEbly_w4hCN3hv0pPRw31mW_wFgko.webp",19738],["t/_exXOzAxLEB_ASHHOIIJH8Y9kmheVJexZ5ofuEcxWYQ.webp",55570],["t/6uiYowMy9X-um1qb3Rkd76giwxyNsL1ZascSTSZpzHc.webp",15590],["t/ZxcXoPw3GhYoJFtZ40ws5pMQPFv8x1ubIfk8D5Sn1JY.webp",27430],["t/t_UAUrkIx97dWVBfhGLDWf1YpIilPk7KllTzn0opByw.webp",42322],["t/q1UDRzmTXqZLf2wQNS8TS0rX5norgmLZkPLiDUrAGGA.webp",41440],["t/hStAkGyxoSpQfD94m_ZbaDlDKH08upcH4sta4h2oqcI.webp",37834],["t/MJd7O_OlYE8dvdcX3ysA-Uo2c-96CK0yTs4FBUvqHV4.webp",15042],["t/COiJnlvhPSZ68vZNs6McWxh_tAH7yI_pakctCz53QoU.webp",31006],["t/5ZQNqw4IKH1EeHVvJ9vW5DpSUnfBUOlieQpPW-Wc7xw.webp",14546]]]];
 const lookup=new Map(),hot=new Map(),failed=new Map();
 for(const [path,entries] of packs){
  let offset=0;
  for(const [name,length] of entries){
   lookup.set(name,[path,offset,length]);offset+=length
  }
 }
 function batch(path){
  if(!navigator.onLine||performance.now()<(failed.get(path)||0))return null;
  let obj=hot.get(path);
  if(obj){hot.delete(path);hot.set(path,obj);return obj.promise}
  if(hot.size>=5){
   const entry=[...hot].find(([,v])=>v.ready);
   if(!entry)return null;
   hot.delete(entry[0])
  }
  obj={ready:false};
  obj.promise=(async()=>{
   const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),8500);
   try{
    const url=new URL(path,assets32.rootT1);
    if(url.origin!==location.origin)throw Error('bad pack root');
    const integrity='sha256-'+path.slice(2,45).replace(/-/g,'+').replace(/_/g,'/')+'=';
    const r=await fetch(url,{integrity,signal:ctrl.signal,mode:'same-origin',referrerPolicy:'no-referrer'});
    if(!r.ok)throw Error('pack unavailable');
    const blob=await r.blob();
    if(blob.size>2097152)throw Error('oversize pack');
    obj.ready=true;return blob
   }catch{
    failed.set(path,performance.now()+45000);hot.delete(path);return null
   }finally{clearTimeout(timeout)}
  })();
  hot.set(path,obj);return obj.promise
 }
 function forScan(list,all){
  const selected=new Set(list),allowed=new Set();
  // Filtered searches keep the normal per-file path.
  if(all)for(const [path,rows] of packs){
   if(rows.every(([src])=>selected.has(src)))allowed.add(path)
  }

  return async function(src,i){
   const spec=lookup.get(src);
   if(spec&&allowed.has(spec[0])){
    const [path,start,n]=spec,first=batch(path);
    if(first){
     let at=i+1;
     while(at<list.length){
      const next=lookup.get(list[at]);
      if(next&&next[0]!==path&&allowed.has(next[0])){batch(next[0]);break}
      at++
     }
     const blob=await first;
     if(blob&&start+n<=blob.size)return blob.slice(start,start+n,'image/webp')
    }
   }
   for(let j=i+1;j<Math.min(i+5,list.length);j++){
    const x=list[j],key=lookup.get(x)?.[0];
    if(x&&!(key&&allowed.has(key)))sourceT1.ahead([x])
   }
   return sourceT1.read(src)
  }
 }
 return forScan
})();

 let assets32,local32,answer32,job33,offer33,provide32,last33,prior33;
 let lastMap33=0,recentFrames33=[],deep33=false;
 let hits33=0,deadline33=0,next33=0;
 const deliver32=t=>self.postMessage(t);
 async function resort33(){
  const blobT1=await sourceT1.read(assets32.resortT1);
  return new Promise(resolve=>{
   const timer=setTimeout(()=>{if(provide32===finish)provide32=null;resolve(null)},2000);
   function finish(r){clearTimeout(timer);resolve(r)}
   provide32=finish;deliver32({resort32:true,blobT1})
  })
 }
 function reset33(){
  job33=offer33=last33=prior33=null;deep33=false;hits33=deadline33=next33=0
 }
 function sample33(d,c){
  const {pic,w,h}=d;
  if(!pic||!c||!c.r)return;
  const a=new Uint8Array(288*3);
  for(let i=0;i<288;i++){
   const ang=i*2.39996323,r=c.r*(.195+.676*(i*.754877666%1));
   const x=Math.floor(c.x+r*Math.cos(ang)),y=Math.floor(c.y+r*Math.sin(ang));
   if(x<0||x>=w||y<0||y>=h)continue;
   const j=4*(x+w*y);
   a[3*i]=pic[j];a[3*i+1]=pic[j+1];a[3*i+2]=pic[j+2]
  }
  return {a,w,h,c,key:JSON.stringify([d.aim,d.pad,d.project30,d.targetId,d.goals80,d.seed90])}
 }
 function near33(a,b){
  if(!a||!b||a.w!==b.w||a.h!==b.h||a.key!==b.key)return false;
  let sum=0,diff=0;
  for(let i=0;i<a.a.length;i++){
   const e=Math.abs(a.a[i]-b.a[i]);sum+=e;
   if(e>13&&++diff>14)return false
  }
  return sum<2.9*a.a.length
 }
 function similar33(a,b){
  if(a.w!==b.w||a.h!==b.h)return false;
  let delta=0;
  for(let i=0;i<a.a.length;i++)delta+=Math.min(48,Math.abs(a.a[i]-b.a[i]));
  return delta<a.a.length*9
 }
 function launch33(spin,d,c){
  const t=performance.now(),sig=sample33(d,c);
  if(d.only31||job33||t<next33&&near33(prior33,sig))return;
  const v=spin.query33(d.pic,d.w,d.h,c);
  if(!v||v.featurePoor)return;
  const token=job33={status:'地上のワープ地点を照合中…',skipped:0,exhaustive:deep33,duty:Math.max(.65,(d.duty32||1)*1.05)};
  deep33=false;const active=()=>job33===token;
  spin.sweep33(v,token,active).then(p=>{
   if(!active())return;
   if(p)offer33=p;
   prior33=sig;next33=performance.now()+(token.skipped?3000:45000)
  }).catch(()=>{if(active()){prior33=sig;next33=performance.now()+2500}})
   .finally(()=>{if(active())job33=null})
 }
 async function route32(d){
  if(d.images){
   recentFrames33=[];reset33();assets32=d;local32=make32(true,t=>{if(t.hint||t.learned)deliver32(t);else answer32=t});
   await local32(d);
   deliver32({loaded:Object.keys(d.images).length,keys:0,regional32:true});return
  }
  if(!local32)return;
  if(d.scenes||d.target!=null){
   if(d.scenes)assets32.scenes=d.scenes;
   if(d.target!=null)assets32.config.target=d.target;
   if(d.forget){recentFrames33=[];reset33()}await local32(d);return
  }
  const manual=d.manualFix||d.survey90;
  if(d.clear||d.fresh||manual){reset33();recentFrames33=[]}
  if(last33&&!offer33&&!d.seed90&&performance.now()<deadline33&&near33(last33,sample33(d,last33.c))){
   deliver32({scanStatus:job33?.status,reason:job33?'warming32':'cooldown32',c:last33.c});return
  }
  answer32=null;
  const candidate=offer33;offer33=null;
  let frame=d;
  if(candidate?.warp){deep33=true;next33=0}
  const lastHit=recentFrames33[0];
  if(!candidate&&!manual&&!d.seed90&&d.project30?.length&&lastHit?.wide&&
     performance.now()-lastHit.time<1800&&similar33(lastHit.sig,sample33(d,lastHit.sig.c))){
   frame={...d,project30:[],recentFit33:lastHit.fit}
  }
  if(!candidate&&!manual&&!d.project30?.length&&!d.seed90){
   for(const s of recentFrames33){
    if(performance.now()-s.time>90000||s.map===lastMap33&&!s.wide)continue;
    const sample=sample33(d,s.sig.c);
    if(sample&&similar33(s.sig,sample)){
     if(s.map===lastMap33){frame={...d,recentFit33:s.fit};break}
     frame={...d,recall33:s.pos};break
    }
   }
  }
  await local32(candidate?{...frame,wide33:candidate}:frame);
  const t=answer32;answer32=null;
  if(!t){deliver32({reason:'detail'});return}
  if(manual||t.reason!=='wider32'){
   if(!t.reason){
    reset33();
    if(!manual&&t.map_id&&t.c&&t.confidence>=.78){
     lastMap33=t.map_id;
     const pos=[t.map_id,t.layer_id,t.x,t.y],sig=sample33(d,t.c);
     if(sig){
      const key=pos.slice(0,2).join('/');
      recentFrames33=recentFrames33.filter(f=>f.key!==key);
      const fit={map:t.map_id,layer:t.layer_id,x:t.x,y:t.y,s:t.s,a:t.angle||0};
      const wide=(candidate||frame.recentFit33)?.map===t.map_id;
      recentFrames33.unshift({pos,key,sig,map:t.map_id,time:performance.now(),fit,wide});
      recentFrames33.length=Math.min(5,recentFrames33.length)
     }
    }
   }
   last33=null;deliver32(t);return
  }
  const sig=sample33(d,t.c);
  hits33=near33(last33,sig)?hits33+1:1;
  last33=sig;deadline33=performance.now()+(hits33>1?1380:0);
  deliver32({c:t.c,scanStatus:job33?.status,reason:job33?'warming32':'cooldown32'})
 }
 let chain32=Promise.resolve();
 self.onmessage=({data})=>{
  if("pixels32" in data){provide32?.(data.pixels32);provide32=null;return}
  chain32=chain32.then(()=>route32(data)).catch(()=>{reset33();deliver32({error:true})})
 };
})()