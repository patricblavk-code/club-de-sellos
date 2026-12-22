// usage: node render.js preview t1,t2,...  |  node render.js full out.mp4
const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');const path=require('path');
(async()=>{const [mode,arg]=process.argv.slice(2);
 const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:720,height:1280}});
 p.on('pageerror',e=>console.error('PAGEERR',e.message));
 await p.goto('file://'+path.resolve('anim.html'));await p.evaluate(()=>window.ready);
 if(mode==='preview'){const ts=arg.split(',').map(Number);for(const t of ts){const b64=await p.evaluate(t=>{render(t);return document.getElementById('cv').toDataURL('image/jpeg',.85).slice(23)},t);fs.writeFileSync(`prev/f_${String(t).padStart(5,'0')}.jpg`,Buffer.from(b64,'base64'));}}
 else{const END=await p.evaluate(()=>END);const N=Math.round(END*30);
  const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium',arg],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<N;i++){const b64=await p.evaluate(t=>{render(t);return document.getElementById('cv').toDataURL('image/jpeg',.93).slice(23)},i/30);
   if(!ff.stdin.write(Buffer.from(b64,'base64')))await new Promise(r=>ff.stdin.once('drain',r));if(i%300==0)console.log('frame',i,'/',N);}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));fs.writeFileSync('sfx.json',JSON.stringify(await p.evaluate(()=>SFX)));}
 await b.close();})();
