// ================= SCENES (JIBAN) =================
const S=[];
function scene(s,f){S.push({s,f});}
const Y='#FFD600', YD='#c9a800', K='#111214', CARD='#1d1e22', CARD2='#26282d', WH='#f5f5f2', GR='#9a9ca3', GREEN='#25c26a', WA='#25d366';
const IMG={};const IMGP=Promise.all(['logo','hero'].map(n=>new Promise(r=>{const i=new Image();i.onload=r;i.onerror=r;i.src='assets/'+n+'.png';IMG[n]=i;})));
function rrp(x,y,w,h,r){ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function T(txt,x,y,size,col=WH,{w=800,al='center',bl='middle'}={}){ctx.font=`${w} ${size}px P`;ctx.fillStyle=col;ctx.textAlign=al;ctx.textBaseline=bl;ctx.fillText(txt,x,y);}
// rich line: segments [[text,col],...] centered
function RT(segs,x,y,size,w=800){ctx.font=`${w} ${size}px P`;ctx.textBaseline='middle';ctx.textAlign='left';const tot=segs.reduce((a,s)=>a+ctx.measureText(s[0]).width,0);let cx=x-tot/2;for(const [s,c] of segs){ctx.fillStyle=c;ctx.fillText(s,cx,y);cx+=ctx.measureText(s).width;}}
function bg(t,{glow=.35,gx=W/2,gy=640}={}){fill(lg(0,0,0,H,['#18191c','#111214','#0b0b0d']));
  ctx.save();ctx.fillStyle=rg(gx+Math.sin(t*.4)*40,gy,20,620,[`rgba(255,214,0,${glow})`,'rgba(255,214,0,0)']);ctx.fillRect(0,0,W,H);ctx.restore();
  ctx.save();ctx.fillStyle='rgba(255,255,255,.05)';for(let x=24;x<W;x+=48)for(let y=24;y<H;y+=48){ctx.beginPath();ctx.arc(x,y,1.6,0,7);ctx.fill();}ctx.restore();
  ctx.fillStyle=Y;ctx.fillRect(0,0,W,8);ctx.fillRect(0,H-8,W,8);}
function lightBg(){fill(lg(0,0,0,H,['#f7f7f4','#ecece8']));ctx.save();ctx.fillStyle='rgba(0,0,0,.05)';for(let x=24;x<W;x+=48)for(let y=24;y<H;y+=48){ctx.beginPath();ctx.arc(x,y,1.6,0,7);ctx.fill();}ctx.restore();ctx.fillStyle=K;ctx.fillRect(0,0,W,8);ctx.fillStyle=Y;ctx.fillRect(0,8,W,6);}
function logo(x,y,w,a=1){const im=IMG.logo;if(!im||!im.width)return;const h=w*im.height/im.width;ctx.save();ctx.globalAlpha*=a;ctx.drawImage(im,x-w/2,y-h/2,w,h);ctx.restore();}
function card(x,y,w,h,{bg=CARD,r=26,stroke=null,top=null,shadow=1}={}){ctx.save();if(shadow){ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=30;ctx.shadowOffsetY=12;}
  ctx.fillStyle=bg;ctx.beginPath();rrp(x,y,w,h,r);ctx.fill();ctx.shadowColor='transparent';if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
  if(top){ctx.save();ctx.beginPath();rrp(x,y,w,h,r);ctx.clip();ctx.fillStyle=top;ctx.fillRect(x,y,w,7);ctx.restore();}ctx.restore();}
// pop helper: returns scale/alpha for element appearing at t0
function pop(t,t0,d=.4){const u=prog(t,t0,t0+d);return {u,s:lerp(.3,1,back(u)),a:clamp(u*3)};}
function popIn(t,t0,x,y,fn,{d=.4,key=null,snd='pop'}={}){if(t<t0)return;sfx(key||('p'+t0+'_'+x+'_'+y),t0,snd);const p=pop(t,t0,d);ctx.save();ctx.globalAlpha*=p.a;ctx.translate(x,y);ctx.scale(p.s,p.s);fn(p.u);ctx.restore();}
function slideIn(t,t0,fn,{dy=60,d=.5}={}){if(t<t0)return;const u=eout(prog(t,t0,t0+d));ctx.save();ctx.globalAlpha*=clamp(u*1.5);ctx.translate(0,(1-u)*dy);fn(u);ctx.restore();}
function check(x,y,s,col=GREEN,u=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,0,24,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();const p=clamp(u*1.4);ctx.moveTo(-11,1);if(p<.45)ctx.lineTo(lerp(-11,-3,p/.45),lerp(1,10,p/.45));else{ctx.lineTo(-3,10);ctx.lineTo(lerp(-3,12,(p-.45)/.55),lerp(10,-9,(p-.45)/.55));}ctx.stroke();ctx.restore();}
function star(x,y,r,col=Y,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr_=i%2?r*.45:r;ctx.lineTo(Math.cos(a)*rr_,Math.sin(a)*rr_);}ctx.closePath();ctx.fill();ctx.restore();}
function sec(t,t0,num,title,{y=330,dark=true}={}){slideIn(t,t0,()=>{ctx.save();ctx.font='800 22px P';const lab='SERVICIO '+num;const w=ctx.measureText(lab).width+40;ctx.fillStyle=Y;ctx.beginPath();rrp(W/2-w/2,y-20,w,40,20);ctx.fill();T(lab,W/2,y+1,22,K);
  T(title,W/2,y+64,44,dark?WH:K);ctx.restore();},{dy:-30});}
// ---------- icons (line style, brochure-like) ----------
function ico(kind,x,y,s,col=Y,lw=6){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.lineJoin='round';
  const L=(pts)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();};
  switch(kind){
  case 'shield':ctx.beginPath();ctx.moveTo(0,-46);ctx.lineTo(38,-32);ctx.quadraticCurveTo(38,22,0,48);ctx.quadraticCurveTo(-38,22,-38,-32);ctx.closePath();ctx.stroke();L([[-15,0],[-3,12],[17,-12]]);break;
  case 'gear':{ctx.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?30:40;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(0,0,12,0,7);ctx.stroke();break;}
  case 'grow':L([[-40,40],[-40,-44]]);L([[-40,40],[44,40]]);ctx.fillRect(-28,14,14,22);ctx.fillRect(-6,-2,14,38);ctx.fillRect(16,-22,14,58);L([[-30,0],[-4,-20],[10,-12],[36,-40]]);L([[22,-42],[36,-40],[34,-26]]);break;
  case 'code':L([[-18,-26],[-44,0],[-18,26]]);L([[18,-26],[44,0],[18,26]]);L([[8,-34],[-8,34]]);break;
  case 'robot':ctx.beginPath();rrp(-34,-26,68,54,12);ctx.stroke();L([[0,-26],[0,-42]]);ctx.beginPath();ctx.arc(0,-46,5,0,7);ctx.fill();ctx.beginPath();ctx.arc(-14,-2,6,0,7);ctx.fill();ctx.beginPath();ctx.arc(14,-2,6,0,7);ctx.fill();L([[-12,14],[12,14]]);L([[-34,0],[-44,0]]);L([[34,0],[44,0]]);break;
  case 'bulb':ctx.beginPath();ctx.arc(0,-10,28,Math.PI*.8,Math.PI*2.2);ctx.lineTo(10,26);ctx.lineTo(-10,26);ctx.closePath();ctx.stroke();L([[-10,36],[10,36]]);L([[-6,46],[6,46]]);break;
  case 'lock':ctx.beginPath();rrp(-30,-6,60,48,8);ctx.stroke();ctx.beginPath();ctx.arc(0,-6,20,Math.PI,0);ctx.stroke();ctx.beginPath();ctx.arc(0,14,6,0,7);ctx.fill();L([[0,14],[0,28]]);break;
  case 'arch':ctx.strokeRect(-14,-44,28,22);ctx.strokeRect(-46,20,28,22);ctx.strokeRect(18,20,28,22);L([[0,-22],[0,0],[-32,0],[-32,20]]);L([[0,0],[32,0],[32,20]]);break;
  case 'cap':ctx.beginPath();ctx.moveTo(0,-30);ctx.lineTo(48,-10);ctx.lineTo(0,10);ctx.lineTo(-48,-10);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(-28,0);ctx.lineTo(-28,22);ctx.quadraticCurveTo(0,40,28,22);ctx.lineTo(28,0);ctx.stroke();L([[48,-10],[48,22]]);break;
  case 'cloud':ctx.beginPath();ctx.moveTo(-34,24);ctx.arc(-24,6,18,Math.PI*.5,Math.PI*1.5);ctx.arc(2,-10,26,Math.PI*1.1,Math.PI*1.95);ctx.arc(28,8,16,Math.PI*1.5,Math.PI*.5);ctx.closePath();ctx.stroke();break;
  case 'doc':ctx.beginPath();ctx.moveTo(-30,-42);ctx.lineTo(14,-42);ctx.lineTo(30,-26);ctx.lineTo(30,42);ctx.lineTo(-30,42);ctx.closePath();ctx.stroke();L([[-16,-14],[16,-14]]);L([[-16,2],[16,2]]);L([[-16,18],[6,18]]);break;
  case 'store':L([[-40,-12],[-34,-36],[34,-36],[40,-12]]);ctx.beginPath();ctx.moveTo(-40,-12);for(let i=0;i<4;i++){ctx.arc(-30+i*20,-12,10,Math.PI,0,true);}ctx.stroke();L([[-34,-4],[-34,38],[34,38],[34,-4]]);ctx.strokeRect(-10,12,20,26);break;
  case 'cup':ctx.beginPath();ctx.moveTo(-30,-14);ctx.lineTo(22,-14);ctx.lineTo(16,32);ctx.lineTo(-24,32);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(26,4,10,-Math.PI/2,Math.PI/2);ctx.stroke();L([[-12,-26],[-8,-36]]);L([[2,-26],[6,-36]]);break;
  case 'factory':L([[-44,40],[-44,-6],[-22,6],[-22,-6],[0,6],[0,-40],[14,-40],[14,6],[44,6],[44,40],[-44,40]]);ctx.strokeRect(-32,18,12,10);ctx.strokeRect(-6,18,12,10);ctx.strokeRect(20,18,12,10);break;
  case 'clinic':ctx.strokeRect(-36,-30,72,70);L([[0,-14],[0,20]]);L([[-17,3],[17,3]]);L([[-44,-30],[0,-50],[44,-30]]);break;
  case 'user':ctx.beginPath();ctx.arc(0,-16,16,0,7);ctx.stroke();ctx.beginPath();ctx.arc(0,36,30,Math.PI*1.1,Math.PI*1.9);ctx.stroke();break;
  case 'users':ctx.beginPath();ctx.arc(-14,-16,13,0,7);ctx.stroke();ctx.beginPath();ctx.arc(-14,30,24,Math.PI*1.1,Math.PI*1.9);ctx.stroke();ctx.beginPath();ctx.arc(18,-10,11,0,7);ctx.stroke();ctx.beginPath();ctx.arc(20,32,20,Math.PI*1.15,Math.PI*1.85);ctx.stroke();break;
  case 'box':ctx.beginPath();ctx.moveTo(0,-38);ctx.lineTo(38,-20);ctx.lineTo(38,22);ctx.lineTo(0,40);ctx.lineTo(-38,22);ctx.lineTo(-38,-20);ctx.closePath();ctx.stroke();L([[-38,-20],[0,-2],[38,-20]]);L([[0,-2],[0,40]]);break;
  case 'chart':L([[-40,38],[44,38]]);ctx.fillRect(-34,10,14,24);ctx.fillRect(-10,-10,14,44);ctx.fillRect(14,-30,14,64);break;
  case 'mail':ctx.strokeRect(-40,-28,80,56);L([[-40,-28],[0,4],[40,-28]]);break;
  case 'wa':ctx.beginPath();ctx.arc(0,-2,36,Math.PI*.72,Math.PI*2.62);ctx.lineTo(-34,38);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(-14,-16);ctx.quadraticCurveTo(-16,4,4,18);ctx.quadraticCurveTo(14,22,18,14);ctx.stroke();break;
  case 'cal':ctx.strokeRect(-38,-30,76,70);L([[-38,-12],[38,-12]]);L([[-20,-40],[-20,-22]]);L([[20,-40],[20,-22]]);break;
  case 'building':ctx.strokeRect(-30,-44,60,88);for(let r=0;r<4;r++)for(let c=0;c<2;c++)ctx.fillRect(-18+c*24,-32+r*18,12,10);break;
  case 'battery':ctx.strokeRect(-44,-24,82,48);ctx.fillRect(40,-10,8,20);break;
  case 'inf':ctx.beginPath();for(let i=0;i<=64;i++){const a=i/64*Math.PI*2;const d=1+Math.sin(a)**2;ctx.lineTo(44*Math.cos(a)/d,44*Math.sin(a)*Math.cos(a)/d);}ctx.closePath();ctx.stroke();break;
  case 'clock':ctx.beginPath();ctx.arc(0,0,38,0,7);ctx.stroke();L([[0,-22],[0,0],[16,10]]);break;
  case 'coin':ctx.beginPath();ctx.arc(0,0,26,0,7);ctx.fill();ctx.fillStyle=K;ctx.font='800 30px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('$',0,2);break;
  case 'search':ctx.beginPath();ctx.arc(-8,-8,26,0,7);ctx.stroke();L([[12,12],[38,38]]);break;
  }
  ctx.restore();}
// app window mockup
function appWin(x,y,w,h,t,{title='',dark=false,kind='dash',seed=1}={}){ctx.save();ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=30;ctx.shadowOffsetY=12;ctx.fillStyle=dark?'#17181b':'#fff';ctx.beginPath();rrp(x,y,w,h,14);ctx.fill();ctx.shadowColor='transparent';
  ctx.save();ctx.beginPath();rrp(x,y,w,h,14);ctx.clip();ctx.fillStyle=K;ctx.fillRect(x,y,w,30);['#ff5f57','#febc2e','#28c840'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x+18+i*18,y+15,5,0,7);ctx.fill();});
  if(title){T(title,x+w/2,y+16,14,'#ddd',{w:600});}
  const ix=x+12,iy=y+42,iw=w-24,ih=h-54;
  if(kind==='dash'){ctx.fillStyle=Y;ctx.fillRect(x,y+30,Math.min(70,w*.18),h-30);const r=rng(seed);const sx=x+Math.min(70,w*.18)+12,sw=x+w-12-sx;
    for(let i=0;i<3;i++){ctx.fillStyle=dark?'#24262b':'#f1f1ee';ctx.beginPath();rrp(sx+i*(sw/3),iy,sw/3-8,ih*.28,8);ctx.fill();ctx.fillStyle=i==1?Y:'#999';ctx.fillRect(sx+i*(sw/3)+10,iy+ih*.16,(sw/3-28)*(.4+.5*r()),6);}
    const by=iy+ih*.36,bh=ih*.6;ctx.fillStyle=dark?'#24262b':'#f1f1ee';ctx.beginPath();rrp(sx,by,sw,bh,8);ctx.fill();const n=8;for(let i=0;i<n;i++){const v=.25+.7*Math.abs(Math.sin(i*1.7+seed+t*.8));ctx.fillStyle=i%3==1?Y:(dark?'#5b5e66':'#3a3b40');ctx.fillRect(sx+12+i*((sw-24)/n),by+bh-10-v*(bh-26),(sw-24)/n-8,v*(bh-26));}}
  ctx.restore();ctx.restore();}
// ecuador map
function geoPath(f,proj){const g=f.geometry,polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;ctx.beginPath();for(const p of polys)for(const ring of p){ring.forEach((c,i)=>{const [X,Yy]=proj(c[0],c[1]);i?ctx.lineTo(X,Yy):ctx.moveTo(X,Yy);});ctx.closePath();}}
function ecuMap(t,u){const k=lerp(40,78,eio(u)),lon0=-78.4,lat0=-1.6,cx=W/2,cy=720;const proj=(lo,la)=>[cx+(lo-lon0)*k,cy-(la-lat0)*k];
  for(const f of GEO.features){if(['COL','PER','BRA','VEN'].includes(f.id)){geoPath(f,proj);ctx.fillStyle='#24262b';ctx.fill();ctx.strokeStyle='#3a3c42';ctx.lineWidth=2;ctx.stroke();}}
  const e=GEO.features.find(f=>f.id==='ECU');geoPath(e,proj);ctx.save();ctx.shadowColor='rgba(255,214,0,.6)';ctx.shadowBlur=40;ctx.fillStyle=Y;ctx.fill();ctx.restore();ctx.strokeStyle='#fff6b0';ctx.lineWidth=3;ctx.stroke();
  return proj(-78.47,-0.18);}

// ======== 1. HOOK (0 – 2.44) ========
scene(0,(lt,t)=>{bg(t,{glow:.45,gy:700});
  const r=rng(5);ctx.save();for(let i=0;i<14;i++){const x=r()*W,y=320+r()*860,s=.6+r()*1.2,ph=r()*7;ctx.globalAlpha=.10+.12*r();T('?',x+Math.sin(t*1.2+ph)*14,y+Math.cos(t+ph)*14,90*s,Y);}ctx.restore();
  popIn(t,.05,W/2,560,(u)=>{ctx.rotate((1-u)*-.6);T('?',0,0,300,Y);},{key:'q'});
  popIn(t,.7,W/2,800,()=>{logo(0,0,430);},{key:'logo1',snd:'thump'});
  if(t>1.34){sfx('sw',1.34,'tick');popIn(t,1.4,W/2,960,()=>{ctx.save();ctx.font='700 30px P';const tx='Te lo explico en 1 minuto';const w=ctx.measureText(tx).width+100;ctx.fillStyle=CARD2;ctx.beginPath();rrp(-w/2,-34,w,68,34);ctx.fill();
    ico('clock',-w/2+38,0,.42,Y,8);ctx.save();ctx.translate(-w/2+38,0);ctx.rotate(t*6);ctx.strokeStyle=Y;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-12);ctx.stroke();ctx.restore();T(tx,22,2,30,WH,{w:700});ctx.restore();});}
});
// ======== 2. QUITO (2.44 – 5.54) ========
scene(2.44,(lt,t)=>{bg(t,{glow:.18});const q=ecuMap(t,prog(lt,0,2.4));
  if(t>4.7){const u=prog(t,4.7,5.1);sfx('pinq',4.7,'pop');ctx.save();ctx.translate(q[0],q[1]-lerp(60,0,back(u)));ctx.globalAlpha=clamp(u*3);ctx.fillStyle=K;ctx.beginPath();ctx.arc(0,-34,22,0,7);ctx.moveTo(-18,-22);ctx.lineTo(0,4);ctx.lineTo(18,-22);ctx.fill();ctx.fillStyle=Y;ctx.beginPath();ctx.arc(0,-34,9,0,7);ctx.fill();ctx.restore();
    const pr=(t*1.2)%1;ctx.save();ctx.strokeStyle=K;ctx.globalAlpha=1-pr;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(q[0],q[1],20+60*pr,8+24*pr,0,0,7);ctx.stroke();ctx.restore();}
  badge('QUITO · ECUADOR',t,4.76,{y:1010,size:44,bg:K,col:Y});
  chip('Empresa de software',t,3.8,{y:1110,bg:Y,col:K,size:30});
  popIn(t,2.6,W/2,350,()=>logo(0,0,260),{snd:'tick'});
});
// ======== 3. DESDE 2012 (5.54 – 10.98) ========
scene(5.54,(lt,t)=>{bg(t,{glow:.3,gy:620});
  const u=eio(prog(t,5.7,8.0)),yr=Math.round(lerp(2012,2026,u));
  popIn(t,5.6,W/2,430,()=>{T('DESDE',0,-112,30,GR,{w:700});T(String(yr),0,20,170,Y);},{key:'yr'});
  // timeline
  const x0=110,x1=610,ty=640;ctx.fillStyle=CARD2;ctx.beginPath();rrp(x0,ty-8,x1-x0,16,8);ctx.fill();ctx.fillStyle=Y;ctx.beginPath();rrp(x0,ty-8,(x1-x0)*u,16,8);ctx.fill();
  for(let i=0;i<=14;i++){const x=lerp(x0,x1,i/14),on=u>=i/14-.001;ctx.fillStyle=on?Y:'#3a3c42';ctx.beginPath();ctx.arc(x,ty,i%7==0?12:6,0,7);ctx.fill();}
  T('2012',x0,ty+44,24,GR,{w:700});T('2026',x1,ty+44,24,GR,{w:700});
  badge('+14 AÑOS',t,7.98,{y:790,size:64,bg:Y,col:K});
  if(t>8.9){slideIn(t,8.9,()=>{ctx.save();ctx.translate(W/2,1000);appWin(-170,-110,340,200,t,{title:'tu-negocio.app',dark:true,seed:3});
    // tailor tape
    const p=prog(t,9.2,10.2);ctx.strokeStyle=Y;ctx.lineWidth=14;ctx.setLineDash([3,13]);ctx.lineDashOffset=-t*30;ctx.beginPath();ctx.moveTo(-200,120);ctx.lineTo(lerp(-200,200,p),120);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=Y;ctx.fillRect(-200,112,(400)*p,4);ctx.restore();});}
  chip('Software a la medida',t,9.6,{y:1170,bg:K,col:Y,size:30});
});
// ======== 4. CADA NEGOCIO ES DISTINTO (10.98 – 15.32) ========
scene(10.98,(lt,t)=>{bg(t,{glow:.22});
  const biz=[['store','Tienda',12.1],['cup','Cafetería',12.5],['factory','Industria',12.85],['clinic','Consultorio',13.2]];
  biz.forEach(([k,n,t0],i)=>{const x=110+i*167,y=520;popIn(t,t0-.9+i*.12,x,y,()=>{card(-72,-90,144,190,{bg:CARD,top:Y});ico(k,0,-22,.9,Y,6);T(n,0,66,20,WH,{w:700});});
    // custom piece under each: different shape app
    if(t>13.8){popIn(t,13.9+i*.12,x,760,()=>{ctx.fillStyle=Y;ctx.beginPath();const sh=i;if(sh==0)rrp(-50,-40,100,80,8);else if(sh==1){ctx.arc(0,0,48,0,7);}else if(sh==2){ctx.moveTo(0,-50);ctx.lineTo(50,40);ctx.lineTo(-50,40);ctx.closePath();}else{for(let j=0;j<6;j++){const a=j*Math.PI/3;ctx.lineTo(Math.cos(a)*48,Math.sin(a)*48);}ctx.closePath();}ctx.fill();
      ctx.fillStyle=K;ctx.font='800 20px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('APP',0,sh==2?14:2);},{snd:'tick'});
      ctx.save();ctx.strokeStyle='rgba(255,214,0,.45)';ctx.lineWidth=3;ctx.setLineDash([6,8]);ctx.beginPath();ctx.moveTo(x,630);ctx.lineTo(x,700);ctx.stroke();ctx.restore();}});
  if(t>11.3)slideIn(t,11.3,()=>{T('Cada negocio funciona',W/2,360,34,WH,{w:700});});
  if(t>13.6)slideIn(t,13.6,()=>{RT([['¡Sistemas únicos para ',WH]],W/2,950,36);RT([['giros de negocio',Y],[' únicos!',WH]],W/2,1000,36);});
  chip('Hecho para ti',t,14.6,{y:1110,bg:Y,col:K,size:30});
});
// ======== 5. TRES PILARES (15.32 – 23.68) ========
scene(15.32,(lt,t)=>{bg(t,{glow:.25,gy:760});
  // roof
  slideIn(t,15.5,()=>{ctx.fillStyle=Y;ctx.beginPath();ctx.moveTo(60,450);ctx.lineTo(W/2,330);ctx.lineTo(W-60,450);ctx.closePath();ctx.fill();T('SOFTWARE DE CALIDAD',W/2,425,26,K);},{dy:-80});
  const P=[['shield','Seguridad','Protege tu','información',17.22],['gear','Mantenibilidad','Mejora sin','romper nada',19.22],['grow','Escalabilidad','Crece al','ritmo tuyo',21.78]];
  ctx.fillStyle=Y;ctx.fillRect(60,1140,W-120,16);
  P.forEach(([k,n,d1,d2,t0],i)=>{const x=135+i*225;const u=eout(prog(t,t0-.35,t0+.35));if(u<=0){ctx.strokeStyle='rgba(255,214,0,.25)';ctx.setLineDash([8,8]);ctx.lineWidth=3;ctx.strokeRect(x-95,470,190,660);ctx.setLineDash([]);return;}
    sfx('pil'+i,t0-.2,'thump');const hh=660*u;ctx.save();ctx.beginPath();ctx.rect(x-100,1130-hh,200,hh);ctx.clip();
    card(x-95,470,190,660,{bg:i==1?CARD2:CARD,top:Y,r:18});T('PILAR 0'+(i+1),x,520,20,Y);ico(k,x,640,1.15,Y,6);
    T(n,x,770,i==1?22:26,WH);T(d1,x,830,21,GR,{w:600});T(d2,x,860,21,GR,{w:600});
    for(let j=0;j<5;j++){ctx.fillStyle='rgba(255,255,255,.04)';ctx.fillRect(x-60+j*26,920,12,190);}
    ctx.restore();
    if(t>t0+.3){const g=Math.max(0,1-(t-t0-.3)*1.5);if(g>0){ctx.save();ctx.globalAlpha=g;ctx.strokeStyle=Y;ctx.lineWidth=6;ctx.strokeRect(x-95,470,190,660);ctx.restore();}}});
});
// ======== 6. TRES SERVICIOS (23.68 – 24.74) ========
scene(23.68,(lt,t)=>{bg(t,{glow:.4});
  T('3',W/2,560,300,Y);T('SERVICIOS',W/2,760,60,WH);
  ['code','robot','bulb'].forEach((k,i)=>popIn(t,23.8+i*.15,180+i*180,940,()=>{ctx.fillStyle=CARD2;ctx.beginPath();ctx.arc(0,0,62,0,7);ctx.fill();ico(k,0,0,.85,Y,6);},{snd:'tick'}));
});
// ======== 7. DESARROLLO (24.74 – 32.16) ========
scene(24.74,(lt,t)=>{bg(t,{glow:.2,gy:700});sec(t,24.8,'01','Desarrollo de Software');
  // editor
  slideIn(t,25.2,()=>{const x=60,y=470,w=600,h=380;card(x,y,w,h,{bg:'#0d0e10',stroke:'#2a2c31',r:18});ctx.fillStyle='#1a1b1f';ctx.beginPath();rrp(x,y,w,38,18);ctx.fill();ctx.fillRect(x,y+20,w,18);
    ['#ff5f57','#febc2e','#28c840'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x+24+i*20,y+19,6,0,7);ctx.fill();});T('Program.cs',x+w/2,y+20,16,'#aaa',{w:600});
    const lines=[[['public class ','#c792ea'],['Factura','#FFD600'],[' {','#ddd']],[['  Cliente ','#82aaff'],['cliente;','#ddd']],[['  decimal ','#c792ea'],['Total','#FFD600'],['();','#ddd']],[['  async ','#c792ea'],['Task ','#82aaff'],['Emitir','#FFD600'],['() {','#ddd']],[['    await ','#c792ea'],['sri.','#ddd'],['Autorizar','#FFD600'],['();','#ddd']],[['  }','#ddd']],[['}','#ddd']]];
    const nch=Math.floor((t-25.5)*38);let cnt=0;ctx.font='600 22px monospace';ctx.textBaseline='middle';ctx.textAlign='left';
    lines.forEach((ln,li)=>{let cx=x+60;T(String(li+1),x+30,y+76+li*42,18,'#555',{w:600});ctx.font='600 22px monospace';ctx.textAlign='left';for(const [s,c] of ln){for(const ch of s){if(cnt++>nch)return;ctx.fillStyle=c;ctx.fillText(ch,cx,y+76+li*42);cx+=13.3;}}
      if(cnt>=nch&&Math.floor(t*3)%2){ctx.fillStyle=Y;ctx.fillRect(cx+2,y+62+li*42,10,26);}});});
  const chips=[['.NET',29.72,140,920],['Angular',30.16,350,920],['SQL Server',30.7,575,920],['PostgreSQL',31.62,250,1020],['APIs · Nube',31.9,490,1020]];
  chips.forEach(([n,t0,x,y])=>chip(n,t,t0-.1,{x,y,bg:n==='.NET'||n==='SQL Server'?Y:CARD2,col:n==='.NET'||n==='SQL Server'?K:WH,size:30}));
  if(t>26.7&&t<29.6)chip('El programa que tu empresa necesita',t,26.8,{y:960,bg:K,col:Y,size:28});
});
// ======== 8. AUTOMATIZACIONES (32.16 – 38.72) ========
scene(32.16,(lt,t)=>{bg(t,{glow:.2,gy:700});sec(t,32.2,'02','Automatizaciones');
  // conveyor: docs move from "pendiente" to "listo", robot arm in the middle
  const cy=700;ctx.fillStyle=CARD2;ctx.beginPath();rrp(40,cy+60,640,26,13);ctx.fill();for(let i=0;i<16;i++){ctx.fillStyle='#3a3c42';ctx.beginPath();ctx.arc(60+((i*42+t*80)%640),cy+73,6,0,7);ctx.fill();}
  for(let i=0;i<6;i++){const x=40+((i*118+t*110)%640);const done=x>W/2;ctx.save();ctx.translate(x,cy+8);card(-30,-42,60,80,{bg:done?Y:'#2f3137',r:8,shadow:0});ctx.fillStyle=done?K:'#666';for(let j=0;j<3;j++)ctx.fillRect(-18,-26+j*16,36-j*8,5);if(done)check(0,22,.6,K,1);ctx.restore();}
  // robot
  popIn(t,33.5,W/2,545,()=>{ctx.scale(.78,.78);ctx.fillStyle=Y;ctx.beginPath();rrp(-70,-60,140,110,26);ctx.fill();ctx.fillStyle=K;ctx.beginPath();rrp(-52,-40,104,58,16);ctx.fill();const bl=Math.sin(t*3)>.95?.15:1;ctx.fillStyle=Y;ctx.beginPath();ctx.ellipse(-22,-12,10,12*bl,0,0,7);ctx.ellipse(22,-12,10,12*bl,0,0,7);ctx.fill();
    ctx.strokeStyle=Y;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,-60);ctx.lineTo(0,-84);ctx.stroke();ctx.beginPath();ctx.arc(0,-90,8,0,7);ctx.fill();
    ctx.strokeStyle=Y;ctx.lineWidth=12;ctx.lineCap='round';const a=Math.sin(t*5)*.4;ctx.beginPath();ctx.moveTo(0,50);ctx.lineTo(Math.sin(a)*60,50+90);ctx.stroke();},{snd:'thump'});
  chip('RPA · Robots de software',t,33.6,{y:860,bg:Y,col:K,size:28});
  chip('Tareas repetitivas',t,35.0,{y:930,bg:CARD2,col:WH,size:26});
  // checklist QA + Power BI
  if(t>36.3)slideIn(t,36.3,()=>{card(60,985,290,210,{bg:CARD,top:Y});T('Pruebas automáticas',205,1022,20,WH,{w:700});['Login','Factura','Reporte'].forEach((n,i)=>{const t0=36.6+i*.25;T(n,110,1068+i*40,20,GR,{w:600,al:'left'});if(t>t0){sfx('qa'+i,t0,'tick');check(300,1068+i*40,.6,GREEN,prog(t,t0,t0+.3));}});});
  if(t>37.8)slideIn(t,37.8,()=>{card(370,985,290,210,{bg:CARD,top:Y});T('Reportes Power BI',515,1022,20,WH,{w:700});const g=eout(prog(t,37.9,38.6));[.4,.7,.5,.9,.75].forEach((v,i)=>{ctx.fillStyle=i==3?Y:'#5b5e66';const hh=110*v*g;ctx.fillRect(400+i*48,1175-hh,32,hh);});});
});
// ======== 9. CONSULTORÍA (38.72 – 43.44) ========
scene(38.72,(lt,t)=>{bg(t,{glow:.22,gy:700});sec(t,38.8,'03','Consultoría Técnica');
  popIn(t,39.3,W/2,640,()=>{ctx.fillStyle=Y;ctx.beginPath();ctx.arc(0,0,110,0,7);ctx.fill();ico('bulb',0,-4,1.6,K,7);const g=.5+.5*Math.sin(t*4);ctx.strokeStyle=`rgba(255,214,0,${.3*g})`;ctx.lineWidth=10;ctx.beginPath();ctx.arc(0,0,130+g*10,0,7);ctx.stroke();},{snd:'thump'});
  const items=[['lock','Seguridad de la','información',40.78,150,880],['arch','Arquitectura de','aplicaciones',41.3,570,880],['cap','Capacitaciones','y cursos',42.12,W/2,1060]];
  items.forEach(([k,a,b,t0,x,y])=>{if(t>t0-.1){ctx.save();ctx.strokeStyle='rgba(255,214,0,.35)';ctx.lineWidth=3;ctx.setLineDash([6,8]);ctx.beginPath();ctx.moveTo(W/2,640);ctx.lineTo(x,y-60);ctx.stroke();ctx.restore();}
    popIn(t,t0-.1,x,y,()=>{card(-120,-70,240,150,{bg:CARD,top:Y});ico(k,0,-22,.7,Y,7);T(a,0,34,19,WH,{w:700});T(b,0,58,19,WH,{w:700});});});
});
// ======== 10. PRODUCTO ESTRELLA (43.44 – 49.30) ========
scene(43.44,(lt,t)=>{bg(t,{glow:.5,gy:640});
  ctx.save();ctx.translate(W/2,640);ctx.rotate(t*.15);for(let i=0;i<14;i++){ctx.rotate(Math.PI/7);ctx.fillStyle='rgba(255,214,0,.06)';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-60,-700);ctx.lineTo(60,-700);ctx.fill();}ctx.restore();
  chip('★ PRODUCTO ESTRELLA',t,43.6,{y:330,bg:K,col:Y,size:28});
  popIn(t,44.5,W/2,420,()=>{ctx.save();ctx.font='800 34px P';const tx='JIBAN ADVANCED CRM®';const w=ctx.measureText(tx).width+60;ctx.fillStyle=Y;ctx.beginPath();rrp(-w/2,-34,w,68,34);ctx.fill();T(tx,0,2,34,K);ctx.restore();},{snd:'thump'});
  // laptop opening
  const o=eout(prog(t,44.8,45.8));if(t>44.8){ctx.save();ctx.translate(W/2,860);const sw=520,sh=320;ctx.save();ctx.scale(1,Math.max(.02,o));ctx.fillStyle='#2a2b2f';ctx.beginPath();rrp(-sw/2-14,-sh-14,sw+28,sh+28,16);ctx.fill();ctx.restore();
    if(o>.5){ctx.save();ctx.globalAlpha=prog(o,.5,1);ctx.translate(0,-sh*o);ctx.scale(1,o);appWin(-sw/2,0,sw,sh,t,{title:'Jiban Advanced CRM',seed:7});ctx.restore();}
    ctx.fillStyle='#3a3b40';ctx.beginPath();ctx.moveTo(-sw/2-40,14);ctx.lineTo(sw/2+40,14);ctx.lineTo(sw/2+60,40);ctx.lineTo(-sw/2-60,40);ctx.closePath();ctx.fill();ctx.fillStyle='#1d1e21';ctx.fillRect(-sw/2-14,0,sw+28,14);ctx.restore();}
  popIn(t,46.5,140,560,()=>{ctx.fillStyle=WH;ctx.beginPath();ctx.arc(0,0,58,0,7);ctx.fill();ico('cloud',0,4,.95,K,7);},{snd:'tick'});
  chip('En la nube',t,46.6,{x:140,y:650,bg:K,col:WH,size:22});
  chip('Gestión del negocio',t,47.0,{y:1000,bg:CARD2,col:WH,size:28});
  chip('Facturación electrónica',t,47.9,{y:1080,bg:Y,col:K,size:30});
});
// ======== 11. ¿QUÉ SIGNIFICA? (49.30 – 54.26) ========
scene(49.3,(lt,t)=>{bg(t,{glow:.2});
  popIn(t,49.35,W/2,350,()=>{T('¿Qué significa?',0,0,52,Y);});
  const nodes=[['store','Tu negocio',W/2,540,50.6],['doc','Factura electrónica',W/2,760,51.3],['building','SRI',W/2,990,53.5]];
  nodes.forEach(([k,n,x,y,t0],i)=>{if(i>0&&t>t0-.3){const p=eout(prog(t,t0-.3,t0+.1));ctx.save();ctx.strokeStyle=Y;ctx.lineWidth=6;ctx.setLineDash([12,10]);ctx.lineDashOffset=-t*40;ctx.beginPath();ctx.moveTo(x,nodes[i-1][3]+80);ctx.lineTo(x,lerp(nodes[i-1][3]+80,y-80,p));ctx.stroke();ctx.restore();}
    popIn(t,t0,x,y,()=>{card(-230,-70,460,140,{bg:i==2?Y:CARD,top:i==2?null:Y});ico(k,-160,0,.9,i==2?K:Y,6);T(n,30,2,i==2?52:30,i==2?K:WH);});});
  if(t>53.9){popIn(t,53.95,560,920,()=>{check(0,0,1.4,GREEN,prog(t,54,54.3));},{snd:'ding'});}
  chip('Debe ser autorizada por el SRI',t,52.8,{y:1150,bg:K,col:Y,size:28});
  chip('Ecuador',t,50.6,{x:600,y:470,bg:Y,col:K,size:22});
});
// ======== 12. EMITE · FIRMA · AUTORIZA · ENVÍA (54.26 – 59.34) ========
scene(54.26,(lt,t)=>{bg(t,{glow:.3});
  chip('Advanced CRM lo hace solo',t,54.3,{y:330,bg:K,col:Y,size:28});
  const fly=eio(prog(t,57.2,57.9));const dx=lerp(0,-170,fly),ds=lerp(1,.55,fly);
  ctx.save();ctx.translate(W/2+dx,680);ctx.scale(ds,ds);
  card(-170,-230,340,440,{bg:'#fff',r:18});ctx.fillStyle=K;ctx.beginPath();rrp(-170,-230,340,70,18);ctx.fill();ctx.fillRect(-170,-180,340,20);T('FACTURA',0,-196,30,Y);
  const e=prog(t,55.2,55.8);for(let i=0;i<5;i++){const w=[240,200,260,180,220][i]*clamp(e*5-i);ctx.fillStyle=i==4?Y:'#d8d8d4';ctx.fillRect(-130,-130+i*38,w,14);}
  T('Total: $ 112,00',60,80,22,K,{w:800});
  if(t>55.76){const s=prog(t,55.76,56.2);ctx.save();ctx.strokeStyle='#1f3a8a';ctx.lineWidth=4;ctx.beginPath();for(let i=0;i<=40*s;i++){const xx=-130+i*3.5,yy=150+Math.sin(i*.7)*12*Math.cos(i*.13);i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();ctx.restore();sfx('sig',55.76,'tick');}
  if(t>56.26){const u=prog(t,56.26,56.5);sfx('stamp',56.26,'thump');ctx.save();ctx.translate(70,150);ctx.rotate(-.18);ctx.scale(lerp(2,1,eout(u)),lerp(2,1,eout(u)));ctx.globalAlpha=clamp(u*2);ctx.strokeStyle=GREEN;ctx.lineWidth=5;ctx.beginPath();rrp(-95,-30,190,60,10);ctx.stroke();T('AUTORIZADA',0,2,26,GREEN);ctx.restore();}
  ctx.restore();
  const steps=[['1 · Emite',55.26],['2 · Firma',55.76],['3 · Autoriza',56.26]];
  if(t<57.4)steps.forEach(([n,t0],i)=>chip(n,t,t0,{x:150+i*210,y:1010,bg:i==2?GREEN:K,col:i==2?'#fff':Y,size:26}));
  // phone receives
  if(t>57.3){slideIn(t,57.3,()=>{ctx.save();ctx.translate(530,700);ctx.fillStyle=K;ctx.beginPath();rrp(-110,-220,220,440,34);ctx.fill();ctx.fillStyle='#ece5dd';ctx.beginPath();rrp(-98,-206,196,412,24);ctx.fill();ctx.fillStyle='#075e54';ctx.fillRect(-98,-206,196,50);T('Tu cliente',0,-180,18,'#fff',{w:700});
    if(t>58.3){const u=prog(t,58.3,58.6);ctx.save();ctx.globalAlpha=u;ctx.fillStyle='#dcf8c6';ctx.beginPath();rrp(-80,-130,160,90,12);ctx.fill();ico('doc',-48,-85,.45,K,6);T('Factura.pdf',22,-96,15,K,{w:700});T('✓✓',50,-60,14,'#34b7f1',{w:700});ctx.restore();}
    if(t>58.8){const u=prog(t,58.8,59.1);ctx.save();ctx.globalAlpha=u;ctx.fillStyle='#fff';ctx.beginPath();rrp(-80,-20,160,70,12);ctx.fill();ico('mail',-48,15,.4,'#d44',6);T('Correo',22,15,16,K,{w:700});ctx.restore();}
    ctx.restore();},{dy:120});}
  if(t>58.36)popIn(t,58.36,300,1060,()=>{ctx.fillStyle=WA;ctx.beginPath();ctx.arc(0,0,48,0,7);ctx.fill();ico('wa',0,0,.75,'#fff',7);});
  if(t>58.84)popIn(t,58.84,430,1060,()=>{ctx.fillStyle=K;ctx.beginPath();ctx.arc(0,0,48,0,7);ctx.fill();ico('mail',0,0,.65,Y,7);});
});
// ======== 13. VENTAS · CLIENTES · INVENTARIO (59.34 – 63.04) ========
scene(59.34,(lt,t)=>{bg(t,{glow:.2});
  const tiles=[['chart','Ventas',60.0,190,470],['users','Clientes',60.5,530,470],['box','Inventario',61.1,W/2,760]];
  tiles.forEach(([k,n,t0,x,y],i)=>popIn(t,t0,x,y,()=>{card(-150,-120,300,240,{bg:i==2?Y:CARD,top:i==2?null:Y});ico(k,0,-30,1.1,i==2?K:Y,6);T(n,0,70,32,i==2?K:WH);
    if(i==0){T('+18%',90,-90,20,GREEN,{w:800});}if(i==1){T('1.240',95,-92,20,Y,{w:800});}}));
  if(t>61.7){slideIn(t,61.7,()=>{ctx.save();ctx.translate(W/2,1030);card(-230,-70,460,140,{bg:'#fff',r:14});const r=rng(4);let x=-190;while(x<190){const w=2+Math.floor(r()*4)*2;ctx.fillStyle=K;ctx.fillRect(x,-50,w,80);x+=w+3+Math.floor(r()*3)*2;}
    T('7 861234 500018',0,52,16,K,{w:700});const sy=Math.sin(t*6)*40-10;ctx.fillStyle='rgba(255,40,40,.85)';ctx.fillRect(-215,sy,430,4);ctx.restore();sfx('beep',62.3,'ding');});}
  chip('Productos sin límite',t,62.4,{y:1150,bg:Y,col:K,size:28});
});
// ======== 14. CIERRE DE MES (63.04 – 70.90) ========
scene(63.04,(lt,t)=>{bg(t,{glow:.2,gy:700});
  // calendar
  popIn(t,63.1,150,420,()=>{card(-90,-90,180,180,{bg:WH,r:16});ctx.fillStyle=Y;ctx.beginPath();rrp(-90,-90,180,50,16);ctx.fill();ctx.fillRect(-90,-60,180,20);T('FIN DE MES',0,-64,18,K);T('31',0,28,80,K);},{key:'cal'});
  // sync: SRI cloud <-> CRM
  if(t>63.6){slideIn(t,63.6,()=>{card(290,340,370,160,{bg:CARD,top:Y});ico('building',360,420,.75,Y,6);T('SRI',360,478,18,WH);ctx.save();ctx.strokeStyle=Y;ctx.lineWidth=5;const a=t*4;ctx.beginPath();ctx.arc(475,420,30,a,a+4.6);ctx.stroke();ctx.restore();
      ctx.fillStyle=Y;ctx.beginPath();rrp(530,380,100,80,10);ctx.fill();T('CRM',580,420,22,K);T('Compras sincronizadas',475,522,0.1,'rgba(0,0,0,0)');});}
  chip('Compras del SRI sincronizadas',t,64.4,{y:560,bg:K,col:Y,size:26});
  const files=[['Retenciones','PDF',65.76,'#e2483d',150],['ATS','XML',66.94,'#3fa9f5',W/2],['Excel Contador','XLSX',69.56,'#1f9d55',570]];
  files.forEach(([n,ext,t0,c,x])=>popIn(t,t0-.1,x,760,()=>{ctx.save();ctx.fillStyle=WH;ctx.beginPath();ctx.moveTo(-70,-90);ctx.lineTo(40,-90);ctx.lineTo(70,-60);ctx.lineTo(70,90);ctx.lineTo(-70,90);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ddd';ctx.beginPath();ctx.moveTo(40,-90);ctx.lineTo(70,-60);ctx.lineTo(40,-60);ctx.closePath();ctx.fill();ctx.fillStyle=c;ctx.beginPath();rrp(-56,-10,112,44,8);ctx.fill();T(ext,0,13,24,'#fff');
    for(let i=0;i<3;i++){ctx.fillStyle='#ccc';ctx.fillRect(-50,-62+i*16,90-i*20,6);}T(n,0,130,n.length>8?20:24,WH,{w:800});ctx.restore();},{snd:'pop'}));
  if(t>67.6){slideIn(t,67.6,()=>{card(70,940,580,120,{bg:CARD2,stroke:'rgba(255,214,0,.5)',r:18});T('ATS = Anexo Transaccional',W/2,982,26,Y);T('el reporte que entregas al SRI',W/2,1022,24,WH,{w:600});});}
  if(t>70.3)popIn(t,70.36,W/2,1140,()=>{ctx.font='700 28px P';const tx='Listo para tu contador';const w=ctx.measureText(tx).width+90;ctx.fillStyle=Y;ctx.beginPath();rrp(-w/2,-32,w,64,32);ctx.fill();ico('user',-w/2+36,-2,.45,K,7);T(tx,24,2,28,K,{w:700});});
});
// ======== 15. MULTIEMPRESA (70.90 – 75.26) ========
scene(70.9,(lt,t)=>{bg(t,{glow:.25,gy:700});
  const hub=[W/2,700];
  const B=[['Empresa A',150,450,71.1],['Empresa B',W/2,400,71.3],['Sucursal',570,450,71.76]];
  const U=[['Admin',150,960,73.85],['Ventas',W/2,1010,74.05],['Contador',570,960,74.4]];
  [...B,...U].forEach(([n,x,y,t0])=>{if(t>t0+.1){const p=eout(prog(t,t0+.1,t0+.5));ctx.save();ctx.strokeStyle='rgba(255,214,0,.55)';ctx.lineWidth=4;ctx.setLineDash([10,8]);ctx.lineDashOffset=-t*30;ctx.beginPath();ctx.moveTo(hub[0],hub[1]);ctx.lineTo(lerp(hub[0],x,p),lerp(hub[1],y,p));ctx.stroke();ctx.restore();}});
  popIn(t,72.4,hub[0],hub[1],()=>{ctx.fillStyle=Y;ctx.beginPath();ctx.arc(0,0,96,0,7);ctx.fill();ctx.fillStyle=K;ctx.beginPath();ctx.arc(0,0,84,0,7);ctx.fill();star(0,-14,40,Y,0);T('UN SOLO',0,44,16,Y);T('LUGAR',0,64,16,Y);},{snd:'thump'});
  B.forEach(([n,x,y,t0])=>popIn(t,t0,x,y,()=>{card(-85,-90,170,175,{bg:CARD,top:Y});ico('building',0,-22,.8,Y,6);T(n,0,58,20,WH);}));
  U.forEach(([n,x,y,t0],i)=>popIn(t,t0,x,y,()=>{card(-85,-70,170,150,{bg:CARD2});ico('user',0,-26,.75,WH,6);ctx.fillStyle=Y;ctx.beginPath();rrp(-62,22,124,36,18);ctx.fill();T(n,0,41,18,K);ico('lock',58,-48,.35,Y,8);}));
  chip('Permisos por usuario',t,73.9,{y:1150,bg:Y,col:K,size:28});
});
// ======== 16. MULTI-DISPOSITIVO (75.26 – 77.12) ========
scene(75.26,(lt,t)=>{bg(t,{glow:.3});
  T('En cualquier dispositivo',W/2,360,36,WH);
  // desktop
  popIn(t,75.34,W/2,560,()=>{ctx.fillStyle='#2a2b2f';ctx.beginPath();rrp(-230,-140,460,270,14);ctx.fill();appWin(-218,-128,436,246,t,{seed:2});ctx.fillStyle='#3a3b40';ctx.fillRect(-30,130,60,40);ctx.fillRect(-90,170,180,12);});
  popIn(t,75.6,170,940,()=>{ctx.fillStyle='#2a2b2f';ctx.beginPath();rrp(-130,-90,260,170,10);ctx.fill();appWin(-120,-80,240,150,t,{seed:4});ctx.fillStyle='#3a3b40';ctx.beginPath();ctx.moveTo(-150,80);ctx.lineTo(150,80);ctx.lineTo(165,96);ctx.lineTo(-165,96);ctx.closePath();ctx.fill();});
  popIn(t,75.96,420,940,()=>{ctx.fillStyle='#2a2b2f';ctx.beginPath();rrp(-80,-110,160,220,16);ctx.fill();appWin(-70,-98,140,196,t,{seed:5});});
  popIn(t,76.34,590,950,()=>{ctx.fillStyle='#2a2b2f';ctx.beginPath();rrp(-48,-96,96,192,18);ctx.fill();appWin(-40,-84,80,168,t,{seed:6});});
  [['Computadora',170,1080,75.6],['Tablet',420,1080,75.96],['Celular',590,1080,76.34]].forEach(([n,x,y,t0])=>{if(t>t0)T(n,x,y,22,Y,{w:700});});
});
// ======== 17. PLANES (77.12 – 86.08) ========
scene(77.12,(lt,t)=>{bg(t,{glow:.18,gy:500});
  popIn(t,77.2,W/2,330,()=>{T('¿Cómo se paga?',0,0,48,Y);},{key:'cps'});
  chip('2 planes',t,78.2,{y:400,bg:CARD2,col:WH,size:24});
  const focus2=prog(t,83.0,83.5);
  // plan 1
  slideIn(t,78.8,()=>{ctx.save();const a=lerp(1,.55,focus2);ctx.globalAlpha*=a;card(50,450,620,330,{bg:WH,r:24});T('Pago por Uso',80,500,36,K,{al:'left'});
    ctx.fillStyle='#fff6c2';ctx.strokeStyle=Y;ctx.lineWidth=2;ctx.beginPath();rrp(480,478,160,42,21);ctx.fill();ctx.stroke();T('RECARGA',560,500,20,K);
    const L1=[['Sin contratos',79.76],['Sin mensualidades fijas',80.36],['Recargas saldo y usas lo que necesitas',81.22]];
    L1.forEach(([n,t0],i)=>{if(t>t0){sfx('l1'+i,t0,'tick');check(100,570+i*58,.6,YD,prog(t,t0,t0+.3));T(n,130,571+i*58,i==2?21:25,'#222',{w:600,al:'left'});}});
    // battery
    ctx.save();ctx.translate(560,600);ico('battery',0,0,1,K,6);const lv=eout(prog(t,81.3,82.4));ctx.fillStyle=lv>.6?GREEN:Y;ctx.fillRect(-38,-18,70*lv,36);ctx.restore();
    if(t>81.2&&t<82.2){const u=prog(t,81.2,81.9);ico('coin',560,lerp(480,590,eio(u)),.8,Y);}
    ctx.restore();},{dy:80});
  // plan 2
  slideIn(t,83.1,()=>{ctx.save();const g=.5+.5*Math.sin(t*4);ctx.shadowColor=`rgba(255,214,0,${.3+.3*g})`;ctx.shadowBlur=40;card(50,810,620,340,{bg:K,stroke:Y,r:24});ctx.restore();
    T('Empresarial',80,862,36,WH,{al:'left'});ctx.fillStyle=Y;ctx.beginPath();rrp(436,840,204,42,21);ctx.fill();T('RECOMENDADO',538,862,20,K);
    T('Contrato Empresarial Sin Límite',80,912,22,Y,{w:700,al:'left'});
    const L2=[['Todo sin límite',84.1],['Multiempresa y sucursales',84.5],['Soporte 24/7 WhatsApp y correo',85.04]];
    L2.forEach(([n,t0],i)=>{if(t>t0){sfx('l2'+i,t0,'tick');check(100,975+i*56,.6,Y,prog(t,t0,t0+.3));T(n,130,976+i*56,24,WH,{w:600,al:'left'});}});
    if(t>84.1){ico('inf',590,990,.8,Y,7);} if(t>85.04){ctx.save();ctx.translate(590,1090);ico('clock',0,0,.75,Y,7);ctx.restore();}
  },{dy:80});
});
// ======== 18. CTA (86.08 – END) ========
scene(86.08,(lt,t)=>{bg(t,{glow:.4,gy:520});
  const im=IMG.hero;if(im&&im.width){const u=eout(prog(t,86.1,86.8));ctx.save();ctx.globalAlpha=u;const w=360,h=w*im.height/im.width;ctx.beginPath();ctx.arc(W/2,470,190,0,7);ctx.clip();ctx.drawImage(im,W/2-w/2,470-h/2+10,w,h);ctx.restore();
    ctx.save();ctx.globalAlpha=u;ctx.strokeStyle=Y;ctx.lineWidth=6;ctx.beginPath();ctx.arc(W/2,470,192,0,7);ctx.stroke();ctx.restore();}
  popIn(t,86.4,W/2,730,()=>logo(0,0,340),{snd:'thump'});
  badge('DEMOSTRACIÓN GRATIS',t,86.9,{y:850,size:42,bg:Y,col:K});
  popIn(t,87.4,W/2,955,()=>{ctx.font='800 34px P';const tx='jiban.ec/advanced-crm';const w=ctx.measureText(tx).width+60;ctx.fillStyle=WH;ctx.beginPath();rrp(-w/2,-36,w,72,18);ctx.fill();T(tx,0,2,34,K);});
  popIn(t,89.1,W/2,1055,()=>{ctx.font='800 32px P';const tx='+593 95 928 1311';const w=ctx.measureText(tx).width+120;ctx.fillStyle=WA;ctx.beginPath();rrp(-w/2,-36,w,72,18);ctx.fill();ico('wa',-w/2+44,0,.48,'#fff',8);T(tx,26,2,32,'#fff');});
  if(t>89.6)slideIn(t,89.6,()=>{T('info@jiban.ec  ·  Quito, Ecuador',W/2,1145,22,GR,{w:600});});
  const f=prog(t,END_OLD-.6,END_OLD);if(f>0){ctx.fillStyle=`rgba(0,0,0,${f})`;ctx.fillRect(0,0,W,H);}
});
const END=97.61;
const END_OLD=92.4;
const ANC=[[0, 0.0], [1.34, 1.304], [2.88, 2.566], [4.26, 4.011], [6.16, 5.54], [7.38, 6.809], [8.7, 8.018], [10.12, 9.449], [11.7, 10.98], [12.92, 12.148], [14.22, 13.53], [15.56, 14.795], [17.16, 16.14], [18.8, 17.822], [20.4, 19.22], [21.72, 20.591], [23.04, 21.74], [24.46, 23.079], [25.7, 24.084], [27.06, 25.66], [28.38, 26.952], [29.62, 28.408], [30.94, 29.72], [32.3, 31.05], [34.32, 32.58], [35.68, 33.709], [37.32, 35.75], [38.68, 37.11], [41.24, 39.1], [42.5, 40.665], [43.88, 42.12], [45.18, 43.44], [46.64, 44.843], [48.14, 45.812], [49.48, 47.28], [51.56, 49.3], [52.82, 50.74], [54.28, 52.21], [55.54, 53.558], [56.82, 54.26], [58.34, 55.26], [59.58, 56.26], [60.82, 57.436], [62.2, 58.84], [63.48, 59.986], [64.72, 61.18], [66.38, 63.04], [67.6, 64.151], [69.16, 65.555], [70.46, 66.823], [71.76, 67.849], [73.2, 69.264], [74.4, 70.291], [75.88, 71.77], [77.1, 72.805], [78.54, 74.244], [80.46, 75.947], [81.72, 77.322], [82.92, 78.374], [84.3, 79.619], [86.12, 81.596], [87.68, 83.14], [88.96, 84.09], [90.22, 85.372], [91.46, 86.441], [92.84, 87.791], [94.36, 89.026], [97.61, 92.4]];
function interp(x,a,b){for(let i=1;i<ANC.length;i++){if(x<=ANC[i][a]||i==ANC.length-1){const p=ANC[i-1],q=ANC[i];return p[b]+(x-p[a])*(q[b]-p[b])/(q[a]-p[a]);}}}
const WARP=t=>interp(t,0,1), UNWARP=t=>interp(t,1,0);
