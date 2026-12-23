// Generate all fixed prompts using the same local WASM models as the worker.
// Run from the repository root with: node _tests/airu_lines.mjs OUTPUT_DIRECTORY
import fs from 'node:fs';
import path from 'node:path';
import {load} from '../voice91/js/tts.mjs';
import {speakAiru} from '../voice91/airu.mjs';

const dest=process.argv[2];
if (!dest) throw Error('Specify an output directory');
fs.mkdirSync(dest,{recursive:true});
const source=fs.readFileSync('teyvat-091.js','utf8');
function read(name,end=';'){
  const start=source.indexOf('const '+name+'=')+name.length+7;
  return JSON.parse(source.slice(start,source.indexOf(end,start)));
}
const bank=read('sounds'), lessons=read('lessonData71');
const lines={
  ...read('voiceReadings'), ...read('chatLines',',distances='),
  hi:'こんにちは、ボクはアイル！', yay:'やったね！　全部回ったよ！',
  axPlus:'近くのピンをひとつずつ見られるよ。', axMinus:'少し離れた場所も見渡せるよ。',
  axHome:'今の地図が画面に収まるよ。追従はいったん止まるよ。',
  nWide:'メニューを隠すよ。もう一度押すと元に戻るよ。', wideBack:'メニューをもう一度表示するよ。',
  legendOpen:'ピンの色やルートの線の意味を説明するよ。',
  airSound:'ボクの声と道案内の読み上げをまとめて切り替えるよ。',
  airGuide:'地図の使い方や道案内の設定はここだよ。', navTools:'ここから設定を変更できるよ。',
  planOpen:'回りたいルートを選んでね。', mxMoney:'モラの一覧を確認しよう。',
  filterOpen:lessons[1][2], axListBtn:'地点の一覧を開くよ。', hubButton:lessons[8][2], castToggle:lessons[3][2],
  start:'案内を開始するよ。',first:'最初の目的地へ向かおう。',next:'次の目的地へ向かおう。',
  changeLevel:'別の階層へ移動しよう。', floor:'階層が違うよ。ワープポイントを確認してね。',
  floorStatue:'階層が違うよ。しちてんじんぞうへ移動しよう。',floorUnknown:'階層が違うよ。入口を確認してね。',
  map:'マップを切り替えてね。', warp:'ワープポイントへ移動しよう。', statue:'しちてんじんぞうへ移動しよう。',
  arrive:'目的地に着いたよ。',finish:'最後の目的地に着いたよ。おつかれさま！',
  dest:'目的地',number:'番号', resume:'案内を再開するよ。',waitPos:'現在地を確認しているよ。',
  warpDone70:'ワープ完了！',check70:'確認してね。',slow20:'もうすぐだよ。少しゆっくり進もう。',
  near20:'もうすぐだよ。',turn20:'目的地から離れているよ。',cluster20:'近くにいくつか地点があるよ。',
  floor20:'階層が違うよ。入口を確認しよう。'
};
lessons.forEach(([, ,text],i)=>{lines['tour71_'+i]=text});
const compass=['きた','ほくとう','ひがし','なんとう','みなみ','なんせい','にし','ほくせい'];
const directions=['north','northeast','east','southeast','south','southwest','west','northwest'];
directions.forEach((k,i)=>{lines[k]=compass[i]+'へ。';lines['mapDir'+i]=['上','右上','右','右下','下','左下','左','左上'][i]+'へ。'});
for (const key of Object.keys(bank)) {
  if (/^dist\d+$/.test(key)) lines[key]='あと約'+key.slice(4)+'メートル。';
  if (/^digit\d$/.test(key)) lines[key]=['ゼロ','いち','に','さん','よん','ご','ろく','なな','はち','きゅう'][key.at(-1)];
  if (!lines[key]) throw Error('No reading for '+key);
}
const model=await load('chibi-tts',{base:new URL('../voice91/models',import.meta.url).href});
for (const key of Object.keys(bank)) {
  if (process.argv[3] && !new RegExp(process.argv[3]).test(key)) continue;
  const {audio,phonemes}=speakAiru(model,lines[key]);
  fs.writeFileSync(path.join(dest,key+'.f32'),Buffer.from(audio.buffer,audio.byteOffset,audio.byteLength));
  console.log(key,lines[key],audio.length,phonemes.map(p=>p.text).join(' '));
}
