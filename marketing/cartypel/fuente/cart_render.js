const { chromium } = require('playwright'); const { spawn } = require('child_process'); const http=require('http'),fs=require('fs'),path=require('path');
(async () => {
  const [dir, src, out, ...prev] = process.argv.slice(2); const fps = 30;
  const srv=http.createServer((q,r)=>{const f=path.join(dir,decodeURIComponent(q.url.split('?')[0])==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));
    const ty={'.html':'text/html','.js':'text/javascript','.json':'application/json','.woff2':'font/woff2','.png':'image/png'}[path.extname(f)]||'application/octet-stream';
    fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200,{'Content-Type':ty});r.end(d);}});}).listen(8765);
  const b = await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg = await b.newPage({ viewport: { width: 1080, height: 960 } });
  pg.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text())});pg.on('pageerror',e=>console.log('PAGEERR',e.message));
  await pg.goto('http://localhost:8765/'); await pg.waitForFunction(()=>window.READY===true,{timeout:20000}); await pg.evaluate(() => document.fonts.ready);
  if (prev.length) { for (const t of prev) { await pg.evaluate(t => render(+t), t); await pg.screenshot({ path: `${out}/p_${t}.jpg` }); } await b.close(); srv.close(); return; }
  const dur = await pg.evaluate(() => DUR); const n = Math.round(dur * fps);
  const fc='[1:v]tpad=stop_mode=clone:stop_duration=3,crop=480:427:0:240,scale=1080:960:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709:in_range=tv:out_range=tv,setsar=1[bot];'+
   '[0:v]scale=1080:960:out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1[top];[top][bot]vstack=2,format=yuv420p[v];[1:a]highpass=f=80,apad,loudnorm=I=-14:TP=-1.5[a]';
  const ff = spawn('ffmpeg', ['-v','error','-y','-f','image2pipe','-framerate',''+fps,'-c:v','mjpeg','-i','-','-i',src,'-filter_complex',fc,'-map','[v]','-map','[a]',
    '-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',
    '-r','30','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',''+dur, out], { stdio: ['pipe','inherit','inherit'] });
  for (let i = 0; i < n; i++) { await pg.evaluate(t => render(t), i / fps); const buf = await pg.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); srv.close(); console.log('frames', n);
})();
