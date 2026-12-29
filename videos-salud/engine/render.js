// Uso: node render.js <carpeta_video> [tiempos_preview separados por coma]
// La carpeta debe tener scenes.js, words.json y voice.mp3. Produce video.mp4 (con audio).
const {chromium}=require('playwright');const {spawn,execFileSync}=require('child_process');const fs=require('fs');const path=require('path');
(async()=>{const dir=path.resolve(process.argv[2]);const only=process.argv[3];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});
await p.goto('file://'+path.join(__dirname,'engine.html'));await p.addScriptTag({path:path.join(dir,'scenes.js')});
await p.evaluate(w=>setup(w),JSON.parse(fs.readFileSync(path.join(dir,'words.json'))));
if(only){fs.mkdirSync(path.join(dir,'prev'),{recursive:true});for(const t of only.split(',')){const d=await p.evaluate(t=>frame(+t),t);fs.writeFileSync(path.join(dir,'prev',`f_${String(t).padStart(5,'0')}.jpg`),Buffer.from(d.split(',')[1],'base64'));}await b.close();return;}
const voice=path.join(dir,'voice.mp3');const vd=+execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',voice]).toString();const dur=Math.ceil(vd+2.2);
const tmp=path.join(dir,'_v.mp4');
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium',tmp]);
const N=dur*30;for(let i=0;i<N;i++){const d=await p.evaluate(t=>frame(t),i/30);if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));
let ev=await p.evaluate(()=>getSfx());await b.close();
// limpiar: un sonido del mismo tipo cada 0,15 s como máximo, y nada en el último segundo
const last={};ev=ev.filter(e=>{if(e.t>dur-1)return false;if(last[e.type]!==undefined&&e.t-last[e.type]<.15)return false;last[e.type]=e.t;return true;});
const vol={whoosh:.35,pop:.55,alert:.35};const args=['-v','error','-y','-i',tmp,'-i',voice,'-f','lavfi','-t',String(dur),'-i','aevalsrc=0.5*sin(2*PI*110*t)*(0.6+0.4*sin(2*PI*0.1*t))+0.3*sin(2*PI*164.8*t)+0.25*sin(2*PI*220*t*1.002):s=44100'];
const types=['whoosh','pop','alert'];for(const ty of types)args.push('-i',path.join(__dirname,'sfx',ty+'.mp3'));
let fc=`[2]lowpass=f=600,volume=0.05,afade=t=in:d=2,afade=t=out:st=${dur-3}:d=3[m];[1]apad[v];`;
const parts=['[v]','[m]'];types.forEach((ty,k)=>{const es=ev.filter(e=>e.type===ty);if(!es.length)return;fc+=`[${3+k}]asplit=${es.length}${es.map((_,i)=>`[${ty}${i}]`).join('')};`;
 es.forEach((e,i)=>{const ms=Math.max(0,Math.round(e.t*1000-(ty==='whoosh'?250:0)));fc+=`[${ty}${i}]aresample=44100,aformat=channel_layouts=stereo,volume=${vol[ty]},adelay=${ms}|${ms}[${ty}d${i}];`;parts.push(`[${ty}d${i}]`);});});
fc+=`${parts.join('')}amix=inputs=${parts.length}:duration=first:normalize=0,alimiter=limit=0.95[a]`;
fs.writeFileSync(path.join(dir,'sfx.json'),JSON.stringify(ev));
execFileSync('ffmpeg',[...args,'-filter_complex',fc,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',String(dur),path.join(dir,'video.mp4')]);
fs.unlinkSync(tmp);console.log('OK',path.join(dir,'video.mp4'),dur+'s');})();
