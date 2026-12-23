// Shared by the recorded navigation prompts and the optional on-device reader.
// Keep readings separate from text displayed on the map.
export function speakAiru(model, text) {
  // chibi-yomi can return no phonemes for mixed kana such as のヴぉ.
  const voiced = text.replace(/[ヴゔ]([ぁぃぅぇぉァィゥェォ]?)/gu, (_, vowel) =>
    'ばびぶべぼばびぶべぼ'['ぁぃぅぇぉァィゥェォ'.indexOf(vowel || 'ぅ')]);
  const reading = voiced.replaceAll('原神','げんしん').replaceAll('聖遺物','せいいぶつ')
    .replaceAll('探索記録','たんさくきろく').replaceAll('地図','ちず').replaceAll('全域','ぜんいき')
    .replaceAll('。　','。').replaceAll('……','、').replaceAll('！？','！');
  const {audio, sampleRate, phonemes} = model.speak(reading, {voice:'mio', speed:1});
  if (sampleRate !== 24000) throw Error('Expected 24 kHz chibi-tts');
  return {audio:masterAiru(audio), sampleRate:48000, phonemes};
}

// Narration processing used in the introduction video, before the music mix.
// Symmetric 2x interpolation filter (41 taps, Kaiser beta 5, odd coefficients).
const taps = [-0.00210291754535,0.00501793362430,-0.00978966867858,0.01711311800496,
  -0.02797994647687,0.04404624114815,-0.06868035976349,0.11057656782371,
  -0.20186039479547,0.63340069136060];
function masterAiru(input) {
  // 100 Hz second-order Butterworth high-pass at 24 kHz.
  const filtered = new Float64Array(input.length + 20);
  let a=0, b=0;
  for (let i=0;i<input.length;i++) {
    const x=input[i]*0.9816582684032612, y=x+a;
    a=b-2*x+1.9629800893893397*y;
    b=x-0.9636529842237055*y;
    filtered[i+10]=y;
  }
  const out=new Float32Array(input.length*2);
  let peak=0;
  for (let i=0;i<input.length;i++) {
    const mid=i+10;
    let odd=0;
    for (let j=0;j<10;j++) odd+=taps[j]*(filtered[mid-9+j]+filtered[mid+10-j]);
    out[i*2]=filtered[mid]*1.00051747059606;
    out[i*2+1]=odd;
    peak=Math.max(peak,out[i*2],odd);
  }
  // Exclude silence from the RMS measurement before soft limiting.
  let power=0,count=0;
  const threshold=peak*peak*.0005;
  for (const v of out) if (v*v>threshold) {power+=v*v;count++}
  const gain=power ? .225*Math.sqrt(count/power) : 0;
  for (let i=0;i<out.length;i++) {
    const fade=Math.min(1,i/599,(out.length-1-i)/999);
    out[i]=.81*Math.tanh(out[i]*gain)*fade;
  }
  return out;
}
