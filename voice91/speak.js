import {load} from './js/tts.mjs';
import {speakAiru} from './airu.mjs';
let ready,latest;
self.onmessage=async({data})=>{
 latest=data;
 try{
  const model=await(ready??=load('chibi-tts',{base:new URL('./models',self.location.href).href}));
  if(data!==latest)return;
  const {audio,sampleRate}=speakAiru(model,data.text);
  postMessage({...data,audio,sampleRate},[audio.buffer])
 }catch{ready=null;postMessage({seq:data.seq})}
};
