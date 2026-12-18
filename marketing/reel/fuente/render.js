const { chromium } = require('playwright'); const { spawn } = require('child_process');
(async () => {
  const [dir, audio, out] = process.argv.slice(2); const fps = 30;
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto('file://' + dir + '/' + (process.env.PAGE||'index.html')); await pg.evaluate(() => document.fonts.ready);
  const dur = await pg.evaluate(() => DUR); const n = Math.round(dur * fps);
  const ff = spawn('ffmpeg', ['-v','error','-y','-f','image2pipe','-framerate',''+fps,'-c:v','mjpeg','-i','-','-i',audio,
    '-filter_complex','[1]apad,atrim=0:'+dur+',loudnorm=I=-14:TP=-1.5[a]','-map','0:v','-map','[a]','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',''+dur, out], { stdio: ['pipe','inherit','inherit'] });
  for (let i = 0; i < n; i++) {
    await pg.evaluate(t => render(t), i / fps);
    const buf = await pg.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('frames', n);
})();
