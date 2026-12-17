// Graba promo.html a MP4 1080x1920 a 30 fps (sin audio). Lo usa render.sh.
const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');
(async()=>{const out=process.argv[2]||path.join(__dirname,'build/video-sin-audio.mp4');const fps=30;
const b=await chromium.launch();const pg=await b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});
await pg.goto('file://'+path.join(__dirname,'promo.html')+'?still');await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(800);
const dur=await pg.evaluate(()=>DUR);
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(fps),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<dur*fps;i++){await pg.evaluate(t=>render(t),i/fps);const buf=await pg.screenshot({type:'jpeg',quality:94});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('listo:',out)})();
