import {load} from './js/tts.mjs';
let ready,latest;
self.onmessage=async({data})=>{
 latest=data;
 try{
  const model=await(ready??=load('chibi-tts',{base:new URL('./models',self.location.href).href}));
  if(data!==latest)return;
  const {audio,sampleRate}=model.speak(data.text,{voice:'mio'});
  postMessage({...data,audio,sampleRate},[audio.buffer])
 }catch{ready=null;postMessage({seq:data.seq})}
};
