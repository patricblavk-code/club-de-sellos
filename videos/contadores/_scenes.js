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

// ================= SCENES (CONTADORES) =================
function coin(x,y,r,label,col=Y){ctx.save();ctx.translate(x,y);ctx.fillStyle=YD;ctx.beginPath();ctx.ellipse(0,6,r,r*.96,0,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r*.78,0,7);ctx.stroke();T(label,0,2,r*.75,K);ctx.restore();}
function money(t,n=24,seed=2){const r=rng(seed);for(let i=0;i<n;i++){const x=r()*W,ph=r(),sp=.25+r()*.3,y=((ph+t*sp)%1)*(H+200)-100;ctx.save();ctx.globalAlpha=.25+.3*r();ctx.translate(x+Math.sin(t*2+i)*20,y);ctx.rotate(Math.sin(t*1.5+i)*.6);
  if(i%2){ctx.fillStyle='#2f9e5a';ctx.fillRect(-34,-17,68,34);ctx.strokeStyle='#bff0cf';ctx.lineWidth=2;ctx.strokeRect(-28,-12,56,24);T('$',0,1,20,'#bff0cf');}else coin(0,0,18,'$');ctx.restore();}}
function person(x,y,s,shirt,skin='#f3c99a',hair=K){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=shirt;ctx.beginPath();ctx.arc(0,62,46,Math.PI,0);ctx.fill();ctx.fillStyle=skin;ctx.beginPath();ctx.arc(0,0,30,0,7);ctx.fill();ctx.fillStyle=hair;ctx.beginPath();ctx.arc(0,-6,31,Math.PI*1.05,Math.PI*1.95);ctx.fill();ctx.restore();}
function pill(tx,x,y,size,bgc,col,{pad=60,h=null}={}){ctx.font=`800 ${size}px P`;const w=ctx.measureText(tx).width+pad,hh=h||size*2;ctx.fillStyle=bgc;ctx.beginPath();rrp(x-w/2,y-hh/2,w,hh,hh/2);ctx.fill();T(tx,x,y+2,size,col);return w;}
function count(t,t0,t1,a,b){return Math.round(lerp(a,b,eout(prog(t,t0,t1))));}
const NOTE='Valores referenciales del programa · más IVA';

// 1. HOOK (0 – 3.46)
scene(0,(lt,t)=>{bg(t,{glow:.4,gy:760});money(t,22);
  popIn(t,.05,W/2,360,()=>pill('CONTADOR',0,0,40,Y,K),{snd:'thump'});
  // folder of clients -> money
  popIn(t,.6,W/2,700,()=>{ctx.fillStyle='#c79a00';ctx.beginPath();rrp(-200,-150,170,50,12);ctx.fill();ctx.fillStyle=Y;ctx.beginPath();rrp(-210,-120,420,280,20);ctx.fill();
    T('MI CARTERA',0,-70,30,K);for(let i=0;i<3;i++){ctx.fillStyle=K;ctx.beginPath();rrp(-170,-30+i*58,340,46,10);ctx.fill();ico(['store','cup','factory'][i],-135,-7+i*58,.38,Y,8);T(['Ferretería','Cafetería','Taller'][i],-10,-6+i*58,22,WH,{w:700});
      if(t>1.9+i*.25){sfx('cl'+i,1.9+i*.25,'ding');T('+$',130,-6+i*58,24,GREEN);}}},{snd:'pop'});
  if(t>2.3)slideIn(t,2.3,()=>{RT([['Ganancias ',WH],['todo el año',Y]],W/2,1030,44);});
});
// 2. PROGRAMA (3.46 – 5.46)
scene(3.46,(lt,t)=>{bg(t,{glow:.5});
  popIn(t,3.5,W/2,560,()=>logo(0,0,460),{snd:'thump'});
  chip('PROGRAMA DE SOCIOS CONTABLES',t,4.2,{y:720,bg:Y,col:K,size:28});
  chip('Ecuador · 2026',t,4.7,{y:800,bg:CARD2,col:WH,size:26});
  popIn(t,4.6,W/2,1010,()=>{person(-90,0,1.2,Y);person(90,0,1.2,'#3a3c42');ctx.fillStyle=WH;ctx.beginPath();ctx.ellipse(0,60,40,20,0,0,7);ctx.fill();});
});
// 3. CRÉDITOS (5.46 – 12.44)
scene(5.46,(lt,t)=>{bg(t,{glow:.25,gy:700});
  popIn(t,5.5,W/2,330,()=>T('¿Qué es un crédito?',0,0,46,Y),{key:'q3'});
  popIn(t,6.6,W/2,560,()=>{card(-130,-160,260,320,{bg:'#fff',r:16});ctx.fillStyle=K;ctx.beginPath();rrp(-130,-160,260,60,16);ctx.fill();ctx.fillRect(-130,-120,260,20);T('FACTURA',0,-128,26,Y);
    for(let i=0;i<5;i++){ctx.fillStyle=i==4?Y:'#ddd';ctx.fillRect(-100,-70+i*34,[200,160,190,120,170][i],12);}T('electrónica',0,128,22,K,{w:700});});
  if(t>7.9){T('=',W/2,780,60,WH);}
  const C=[['SRI',8.9,200],['SRI',9.3,W/2],['@',10.8,520]];
  C.forEach(([l,t0,x],i)=>popIn(t,t0,x,880,()=>{coin(0,0,62,l==='@'?'1':'1');T(i<2?'Autorización':'Envío por',0,100,20,WH,{w:700});T(i<2?'SRI':'correo',0,126,20,i<2?Y:WH,{w:800});
    ico(i<2?'building':'mail',0,-100,.45,i<2?Y:WH,8);},{snd:'pop'}));
  badge('3 CRÉDITOS',t,8.0,{y:1130,size:52,bg:Y,col:K});
});
// 4. STOCK (12.44 – 19.66)
scene(12.44,(lt,t)=>{bg(t,{glow:.3,gy:640});
  chip('STOCK MAYORISTA',t,12.5,{y:330,bg:K,col:Y,size:28});
  // pile of coins growing
  const n=Math.floor(lerp(0,18,eout(prog(t,13.0,14.4))));for(let i=0;i<n;i++){const col=i%3,row=Math.floor(i/3);coin(220+col*140,800-row*34,52,'cr',Y);}
  if(t>13.9){const v=count(t,13.9,14.6,0,5000);popIn(t,13.9,W/2,470,()=>{T(fmt(v),0,0,130,Y);T('créditos',0,90,36,WH,{w:700});},{key:'5k',snd:'thump'});}
  if(t>15.3)popIn(t,15.3,170,1000,()=>{card(-130,-70,260,140,{bg:CARD,top:Y});ico('cal',-70,0,.6,Y,7);T('365',30,-14,42,WH);T('días',30,26,20,GR,{w:700});});
  if(t>17.6)popIn(t,17.6,530,1000,()=>{ctx.rotate(-.08);ctx.fillStyle=Y;ctx.beginPath();ctx.moveTo(-150,-70);ctx.lineTo(110,-70);ctx.lineTo(160,0);ctx.lineTo(110,70);ctx.lineTo(-150,70);ctx.closePath();ctx.fill();
    ctx.fillStyle=K;ctx.beginPath();ctx.arc(110,0,12,0,7);ctx.fill();T('-25% a -40%',-25,-12,34,K);T('descuento convenio',-25,30,18,K,{w:700});},{snd:'pop'});
});
// 5. PRECIO (19.66 – 22.5)
scene(19.66,(lt,t)=>{bg(t,{glow:.35});
  T('Stock de 5.000 créditos',W/2,360,32,WH);
  popIn(t,19.7,W/2,520,()=>{card(-250,-90,500,180,{bg:CARD2});T('Precio público',0,-40,26,GR,{w:700});T('$100',0,30,80,GR);const u=prog(t,20.0,20.4);ctx.strokeStyle='#e2483d';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-110,30);ctx.lineTo(lerp(-110,110,u),30);ctx.stroke();});
  popIn(t,20.2,W/2,800,()=>{card(-280,-130,560,260,{bg:K,stroke:Y});T('Tu precio convenio',0,-80,28,Y,{w:700});T('$60 – $75',0,10,96,WH);T('365 días',0,90,24,GR,{w:700});},{snd:'thump'});
  chip('+ IVA',t,21.84,{y:1010,bg:Y,col:K,size:30});
});
// 6. NIVELES (22.5 – 26.88)
scene(22.5,(lt,t)=>{bg(t,{glow:.25});
  popIn(t,22.55,W/2,375,()=>T('Tu nivel según tu cartera',0,0,38,WH),{key:'lv'});
  const L=[['BRONCE','#cd7f32','25%','5 – 20',24.0],['PLATA','#c0c4cc','35%','21 – 50',24.4],['ORO',Y,'40%','51 +',24.9]];
  L.forEach(([n,c,d,e,t0],i)=>{const x=W/2,y=520+i*215;popIn(t,t0,x,y,()=>{card(-290,-90,580,180,{bg:CARD,r:22});ctx.fillStyle=c;ctx.beginPath();ctx.arc(-200,0,62,0,7);ctx.fill();star(-200,0,32,'rgba(0,0,0,.35)');
    T(n,-110,-30,36,c,{al:'left'});T(e+' empresas',-110,26,26,WH,{w:700,al:'left'});pill('-'+d,200,0,36,c,K,{pad:44});});});
});
// 7. PANEL (26.88 – 34.1)
scene(26.88,(lt,t)=>{bg(t,{glow:.2,gy:700});
  chip('TU PANEL DE CONTADOR',t,26.9,{y:330,bg:Y,col:K,size:28});
  slideIn(t,27.3,()=>{card(50,400,620,560,{bg:'#fff',r:22});ctx.fillStyle=K;ctx.beginPath();rrp(50,400,620,70,22);ctx.fill();ctx.fillRect(50,440,620,30);T('MIS EMPRESAS',150,436,22,Y,{al:'left'});
    const used=[[29.66,250],[30.6,500],[31.14,1500]].reduce((a,[t0,v])=>a+(t>t0?v*eout(prog(t,t0,t0+.4)):0),0);
    T('Stock: '+fmt(Math.round(5000-used))+' cr.',640,436,22,WH,{al:'right'});ctx.fillStyle='#e8e8e4';ctx.beginPath();rrp(80,490,560,22,11);ctx.fill();ctx.fillStyle=Y;ctx.beginPath();rrp(80,490,560*(1-used/5000),22,11);ctx.fill();
    const R=[['Ferretería Don Carlos',250,29.66],['Cafetería Ana',500,30.6],['Distribuidora Luz',1500,31.14]];
    R.forEach(([n,v,t0],i)=>{const y=570+i*120;ctx.fillStyle='#f4f4f1';ctx.beginPath();rrp(80,y-46,560,92,16);ctx.fill();ico(['store','cup','box'][i],125,y,.42,K,8);T(n,165,y,24,K,{w:700,al:'left'});
      if(t>t0){sfx('tr'+i,t0,'pop');const u=back(prog(t,t0,t0+.35));ctx.save();ctx.translate(560,y);ctx.scale(u,u);pill('+'+fmt(v)+' cr.',0,0,22,GREEN,'#fff',{pad:36});ctx.restore();}
      else{ctx.save();ctx.globalAlpha=.4;pill('Transferir',560,y,20,K,Y,{pad:36});ctx.restore();}});
    T('Recargas recurrentes todo el año',W/2,920,22,'#888',{w:700});});
  if(t>32.8)popIn(t,33.0,W/2,1080,()=>{ctx.rotate(-.05);ctx.fillStyle=Y;ctx.beginPath();ctx.moveTo(-200,-50);ctx.lineTo(160,-50);ctx.lineTo(200,0);ctx.lineTo(160,50);ctx.lineTo(-200,50);ctx.closePath();ctx.fill();T('$ Tú pones el precio',-10,2,32,K);},{snd:'thump'});
});
// 8. MARÍA (34.1 – 45.98)
scene(34.1,(lt,t)=>{bg(t,{glow:.2,gy:700});
  slideIn(t,34.15,()=>{pill('EJEMPLO 1',W/2,320,22,Y,K,{pad:40});T('María · contadora independiente',W/2,380,30,WH);T('Nivel Bronce · 25% dto.',W/2,420,22,GR,{w:700});});
  popIn(t,34.4,150,560,()=>{person(0,0,1.3,Y,'#f3c99a','#5a3a22');ctx.fillStyle='#5a3a22';ctx.fillRect(-32,-4,10,46);ctx.fillRect(22,-4,10,46);},{snd:'pop'});
  // paso 1
  if(t>36.3)popIn(t,36.3,460,560,()=>{card(-200,-80,400,160,{bg:CARD,top:Y});T('PASO 1 · Compra stock',0,-44,20,Y);T('Paga $75',0,4,44,WH);T('5.000 créditos',0,50,20,GR,{w:700});});
  // paso 2: 10 clientes x 25
  if(t>38.4){slideIn(t,38.4,()=>{card(50,680,620,250,{bg:CARD,top:Y});T('PASO 2 · Cobra primero',W/2,720,20,Y);});
    for(let i=0;i<10;i++){const t0=39.0+i*.12;if(t>t0){sfx('m'+i,t0,'tick');const x=110+(i%5)*125,y=790+Math.floor(i/5)*80;const u=back(prog(t,t0,t0+.3));ctx.save();ctx.translate(x,y);ctx.scale(u,u);ico(['store','cup','factory','clinic','box'][i%5],-26,0,.34,WH,8);T('$25',22,0,22,Y);ctx.restore();}}
    if(t>40.6){T('10 × $25 = $'+count(t,40.6,41.1,0,250),W/2,968,30,WH);}}
  // paso 3: ganancia
  if(t>42.6)popIn(t,42.6,W/2,1110,()=>{card(-270,-80,540,160,{bg:'#123d25',stroke:GREEN});T('GANANCIA NETA',-120,-30,20,'#9ff0bf');T('+$'+count(t,42.6,43.3,0,175),-120,22,56,'#fff');
    const p=eout(prog(t,44.2,44.9));ctx.lineWidth=18;ctx.strokeStyle='rgba(255,255,255,.15)';ctx.beginPath();ctx.arc(170,0,52,0,7);ctx.stroke();ctx.strokeStyle=GREEN;ctx.beginPath();ctx.arc(170,0,52,-Math.PI/2,-Math.PI/2+Math.PI*2*.7*p);ctx.stroke();T(Math.round(70*p)+'%',170,2,28,'#fff');},{snd:'ding'});
  if(t>44.4)T(NOTE,W/2,1225,16,'#777',{w:600});
});
// 9. ANDRÉS (45.98 – 56.56)
scene(45.98,(lt,t)=>{bg(t,{glow:.2,gy:700});
  slideIn(t,46.0,()=>{pill('EJEMPLO 2',W/2,320,22,Y,K,{pad:40});T('Andrés · estudio contable',W/2,380,30,WH);T('Nivel Plata · 35% dto.',W/2,420,22,GR,{w:700});});
  if(t>46.6)popIn(t,46.6,W/2,510,()=>{pill('Invierte $65',0,0,32,K,Y,{pad:60});},{snd:'thump'});
  // 20 professionals
  const cols=['#3fa9f5','#a259ff','#f2722a','#25a36b'];
  for(let i=0;i<20;i++){const t0=48.1+i*.06;if(t>t0){sfx('a'+i,t0,'tick');const x=110+(i%5)*125,y=610+Math.floor(i/5)*88;const u=back(prog(t,t0,t0+.3));ctx.save();ctx.translate(x,y);ctx.scale(u*.7,u*.7);person(0,-20,1,cols[i%4]);ctx.restore();if(t>48.9)T('$15',x+38,y+18,18,Y);}}
  if(t>49.5)T('20 planes × $15 = $300',W/2,975,26,WH);
  if(t>50.5)popIn(t,50.5,190,1090,()=>{card(-160,-70,320,140,{bg:'#123d25',stroke:GREEN});T('Créditos',0,-30,20,'#9ff0bf');T('+$'+count(t,50.5,51.1,0,235),0,20,48,'#fff');},{snd:'ding'});
  if(t>52.2)popIn(t,52.2,530,1090,()=>{card(-160,-70,320,140,{bg:CARD,stroke:Y});T('Fee de servicio',0,-30,20,Y);T('+$5/mes',0,20,44,WH);},{snd:'pop'});
  if(t>54.3){const u=prog(t,54.3,54.7);ctx.save();ctx.globalAlpha=u;fill('rgba(10,10,12,.72)');ctx.restore();popIn(t,54.4,W/2,720,()=>{card(-280,-150,560,300,{bg:Y});T('TOTAL AL AÑO',0,-90,28,K);T('$'+fmt(count(t,54.4,55.6,0,1435)),0,0,110,K);T('con 20 clientes',0,90,26,K,{w:700});},{snd:'thump'});T(NOTE,W/2,1225,16,'#999',{w:600});}
});
// 10. RECUPERAS CON 3 (56.56 – 60.62)
scene(56.56,(lt,t)=>{bg(t,{glow:.2});
  popIn(t,56.6,W/2,350,()=>{RT([['Recuperas tu inversión con ',WH]],0,-24,32);RT([['3 clientes',Y]],0,30,52);},{key:'r3'});
  const x0=80,bw=52,base=1000;for(let i=0;i<10;i++){const t0=57.2+i*.2;if(t<t0)continue;sfx('bar'+i,t0,'tick');const u=eout(prog(t,t0,t0+.3)),hh=250*u,green=i>=3;
    ctx.fillStyle=green?GREEN:'#e2483d';ctx.beginPath();rrp(x0+i*(bw+10),base-hh,bw,hh,8);ctx.fill();T(String(i+1),x0+i*(bw+10)+bw/2,base+30,22,WH);}
  if(t>57.9){ctx.save();ctx.strokeStyle=WH;ctx.setLineDash([10,8]);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x0+3*(bw+10)-5,600);ctx.lineTo(x0+3*(bw+10)-5,1050);ctx.stroke();ctx.restore();T('Inversión',x0+90,640,22,'#e2483d');}
  if(t>59.3)popIn(t,59.4,470,650,()=>pill('Desde el 4°: ganancia',0,0,26,GREEN,'#fff',{pad:40}),{snd:'ding'});
  T('clientes',W/2,1080,22,GR,{w:700});
});
// 11. MARGEN PROTEGIDO (60.62 – 66.46)
scene(60.62,(lt,t)=>{bg(t,{glow:.25,gy:620});
  popIn(t,60.7,W/2,560,()=>{ctx.fillStyle=Y;ctx.beginPath();ctx.moveTo(0,-170);ctx.lineTo(140,-120);ctx.quadraticCurveTo(140,80,0,170);ctx.quadraticCurveTo(-140,80,-140,-120);ctx.closePath();ctx.fill();ico('lock',0,-10,1.6,K,7);T('Margen protegido',0,215,34,WH);},{snd:'thump'});
  if(t>62.2)popIn(t,62.3,W/2,960,()=>{card(-300,-100,600,200,{bg:CARD,top:Y});person(-220,-10,.9,'#3fa9f5');T('Cliente compra directo',40,-50,24,WH,{w:700});T('Paga precio público',40,0,24,GR,{w:700});T('$25 · $50 · $100',40,50,34,Y);});
  if(t>65.0)popIn(t,65.1,W/2,1140,()=>pill('Nunca ve tu tarifa',0,0,28,Y,K),{snd:'pop'});
});
// 12. VENTAJAS (66.46 – 71.74)
scene(66.46,(lt,t)=>{bg(t,{glow:.2});
  const B=[['$0 fijos','Sin cuotas mensuales',66.6,'coin'],['Cobras primero','Cero fiado, cero riesgo',67.7,'check'],['Acreditas al instante','Con 1 clic desde tu panel',68.4,'clock'],['Renovación segura','Tus créditos no se pierden',69.7,'cal']];
  B.forEach(([a,b,t0,k],i)=>popIn(t,t0,W/2,400+i*200,()=>{card(-300,-80,600,160,{bg:CARD,top:Y});ctx.fillStyle=Y;ctx.beginPath();ctx.arc(-210,0,48,0,7);ctx.fill();
    if(k==='check')check(-210,0,1.3,K,1);else if(k==='coin')T('$0',-210,2,34,K);else ico(k,-210,0,.6,K,8);T(a,-130,-22,32,WH,{al:'left'});T(b,-130,26,22,GR,{w:600,al:'left'});}));
});
// 13. ACTIVACIÓN + CTA (71.74 – END)
scene(71.74,(lt,t)=>{bg(t,{glow:.3,gy:560});
  const cta=prog(t,77.6,78.1);
  ctx.save();ctx.globalAlpha=1-cta;
  popIn(t,71.8,W/2,330,()=>T('Actívalo en 3 pasos',0,0,42,Y),{key:'a3'});
  const P=[['Cuéntanos tu cartera','por WhatsApp',73.4,'wa'],['Activamos tu convenio','el mismo día',75.1,'check'],['Empiezas a ganar','transfiere créditos',76.8,'coin']];
  P.forEach(([a,b,t0,k],i)=>popIn(t,t0,W/2,500+i*210,()=>{card(-300,-85,600,170,{bg:i==2?Y:CARD,top:i==2?null:Y});ctx.fillStyle=i==2?K:Y;ctx.beginPath();ctx.arc(-215,0,46,0,7);ctx.fill();T(String(i+1),-215,2,40,i==2?Y:K);
    T(a,-140,-22,30,i==2?K:WH,{al:'left'});T(b,-140,26,22,i==2?K:GR,{w:600,al:'left'});}));
  ctx.restore();
  if(t>77.6){ctx.save();ctx.globalAlpha=cta;const im=IMG.hero;if(im&&im.width){const w=330,h=w*im.height/im.width;ctx.save();ctx.beginPath();ctx.arc(W/2,470,170,0,7);ctx.clip();ctx.drawImage(im,W/2-w/2,470-h/2+10,w,h);ctx.restore();ctx.strokeStyle=Y;ctx.lineWidth=6;ctx.beginPath();ctx.arc(W/2,470,172,0,7);ctx.stroke();}
    logo(W/2,710,320);ctx.restore();
    badge('¿LISTO PARA HACER RENTABLE TU CARTERA?',t,78.0,{y:830,size:26,bg:Y,col:K});
    popIn(t,78.4,W/2,940,()=>{ctx.font='800 32px P';const tx='+593 95 928 1311';const w=ctx.measureText(tx).width+120;ctx.fillStyle=WA;ctx.beginPath();rrp(-w/2,-36,w,72,18);ctx.fill();ico('wa',-w/2+44,0,.48,'#fff',8);T(tx,26,2,32,'#fff');});
    popIn(t,78.8,W/2,1040,()=>{ctx.font='800 30px P';const tx='www.jiban.ec';const w=ctx.measureText(tx).width+60;ctx.fillStyle=WH;ctx.beginPath();rrp(-w/2,-32,w,64,16);ctx.fill();T(tx,0,2,30,K);});
    if(t>79.2)slideIn(t,79.2,()=>T('info@jiban.ec  ·  Quito, Ecuador',W/2,1130,22,GR,{w:600}));}
  const f=prog(t,END_OLD-.6,END_OLD);if(f>0){ctx.fillStyle=`rgba(0,0,0,${f})`;ctx.fillRect(0,0,W,H);}
});
const END=83.82;
const END_OLD=80.6;
const ANC=[[0, 0], [1.3, 1.36], [2.64, 2.78], [3.94, 3.62], [5.24, 5.0], [6.5, 5.76], [7.82, 7.02], [9.82, 8.88], [11.44, 10.78], [12.78, 11.58], [14.02, 12.9], [15.46, 14.14], [17.24, 15.94], [18.52, 17.12], [19.92, 18.6], [21.18, 19.66], [22.86, 21.18], [24.22, 22.5], [26.34, 24.42], [27.76, 25.8], [29.46, 27.24], [30.8, 28.74], [32.84, 30.6], [34.42, 32.1], [35.64, 33.14], [36.84, 34.26], [38.74, 36.44], [40.02, 37.8], [41.28, 38.86], [43.2, 40.64], [44.74, 42.02], [46.0, 43.12], [47.24, 44.26], [48.92, 45.98], [50.58, 47.76], [51.92, 48.98], [53.58, 50.46], [54.86, 51.9], [56.18, 52.9], [57.52, 54.3], [59.42, 56.06], [60.76, 57.12], [62.44, 59.06], [64.26, 60.62], [65.72, 62.18], [66.92, 63.5], [68.58, 65.08], [69.78, 66.46], [71.16, 67.9], [72.9, 69.4], [74.32, 70.76], [75.54, 72.14], [76.8, 73.44], [78.46, 75.1], [79.66, 76.36], [83.82, 80.6]];
function interp(x,a,b){for(let i=1;i<ANC.length;i++){if(x<=ANC[i][a]||i==ANC.length-1){const p=ANC[i-1],q=ANC[i];return p[b]+(x-p[a])*(q[b]-p[b])/(q[a]-p[a]);}}}
const WARP=t=>interp(t,0,1), UNWARP=t=>interp(t,1,0);

