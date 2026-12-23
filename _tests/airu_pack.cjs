// After airu_lines.mjs and airu_encode.py, run node _tests/airu_pack.cjs OUTPUT_DIRECTORY.
// When deploying a new bank, also advance the bundle/cache revision manually.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const sri = data => 'sha384-' + crypto.createHash('sha384').update(data).digest('base64');
const [dir] = process.argv.slice(2);
const html = fs.readFileSync('index.html','utf8');
const scripts = ['mobile-098a.js','teyvat-091.js'];
const hashRE = /sha384-[\w+/=]+/g;
const oldHashes = html.match(hashRE);
const hashMap = new Map();
const sizes = new Map();
const images = scripts.map((file,i) => {
  const original = fs.readFileSync(file);
  const a = original.indexOf(' const sounds=') + ' const sounds='.length;
  const b = original.indexOf(';\n',a);
  const prompts = JSON.parse(original.subarray(a,b));
  for (const key of Object.keys(prompts)) {
    if (!/^[a-zA-Z0-9_]+$/.test(key)) throw Error(key);
    const audio = fs.readFileSync(path.join(dir,key+'.mp3'));
    if (!audio.includes('chibi-tts / mio') || audio.length < 1024) throw Error(key);
    prompts[key]=audio.toString('base64');
  }
  const bank=Buffer.from(JSON.stringify(prompts));
  const output=Buffer.concat([original.subarray(0,a),bank,original.subarray(b)]);
  const delta=output.length-original.length;
  hashMap.set(oldHashes[i],sri(output));
  sizes.set(original.length,output.length);
  return {file,output,offset(n){
    if(n>a && n<b)throw Error('Patch inside a voice bank');
    return +n>=b ? +n+delta : +n;
  }};
});
const [lite,full]=images;
// Existing map and animation patches use byte coordinates in the unpatched scripts.
let next=html.replace(/^(   \[)(\d+),(\d+),(\d+),`/gm, (_,prefix,a,b,n)=>
    prefix+full.offset(a)+','+lite.offset(b)+','+n+',`')
  .replace(/^\[(\d+),(\d+),`/gm, (_,a,b)=>'['+full.offset(a)+','+full.offset(b)+',`')
  .replace(/const mobileEdits=\[([\d,]+)\]/,(_,list)=>'const mobileEdits=['+list.split(',').map(lite.offset).join(',')+']')
  .replace(/bytes=lite101\?(\d+):(\d+)/,(_,a,b)=>'bytes=lite101?'+sizes.get(+a)+':'+sizes.get(+b));
const patch=next.slice(next.indexOf('  const motionEdits='),next.indexOf('  let from926=0;'));
for (const [i,{file,output}] of images.entries()) {
  const edits=vm.runInNewContext(patch+';edits',{lite101:i===0});
  let last=0;
  const parts=[];
  for(const [a,b,text] of edits) {
    if(a<last||b<a||b>output.length) throw Error('Bad edit at '+a);
    parts.push(output.subarray(last,a),Buffer.from(text));
    last=b;
  }
  parts.push(output.subarray(last));
  const assembled=Buffer.concat(parts);
  new vm.Script(assembled.toString());
  hashMap.set(oldHashes[i+2],sri(assembled));
  console.log(file,output.length,edits.length,sri(assembled));
}
if (hashMap.size!==4 || next.includes('bytes=lite101?undefined')) throw Error('Check bundle sizes and hashes');
for (const {file,output} of images) fs.writeFileSync(file,output);
fs.writeFileSync('index.html',next.replace(hashRE,h=>hashMap.get(h)));
