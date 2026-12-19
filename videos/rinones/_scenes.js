// ================= SCENES (riñones) =================
const S=[];
function scene(s,f){S.push({s,f});}
const BLUE='#3fa9f5', AMBER='#f2a33a', RED='#e2483d', GREEN='#2fa36b';

function bgBody(){fill(lg(0,0,0,H,['#123a5c','#0b2640','#061626']));
  ctx.save();ctx.fillStyle=rg(W/2,700,40,700,['rgba(80,170,255,.18)','rgba(80,170,255,0)']);ctx.fillRect(0,0,W,H);ctx.restore();}
const BX=360;
function rrp(x,y,w,h,r){ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function bodyShape(){ctx.beginPath();ctx.moveTo(BX+72,380);ctx.arc(BX,380,72,0,7);ctx.closePath();
  rrp(BX-120,470,240,380,90);rrp(BX-112,800,100,400,46);rrp(BX+12,800,100,400,46);rrp(BX-182,490,62,360,30);rrp(BX+120,490,62,360,30);}
function body(alpha=1,fillLevel=null){ctx.save();ctx.globalAlpha=alpha;
  bodyShape();ctx.fillStyle=lg(0,300,0,1200,['#2b7896','#1c5a76','#14445c']);ctx.fill('nonzero');
  if(fillLevel!==null){ctx.save();bodyShape();ctx.clip();const y=lerp(1200,300,fillLevel);ctx.fillStyle='rgba(63,169,245,.45)';ctx.fillRect(0,y,W,1300-y);
    ctx.strokeStyle='rgba(180,225,255,.8)';ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=W;x+=10)ctx.lineTo(x,y+Math.sin(x*.05+performanceT*4)*4);ctx.stroke();ctx.restore();}
  ctx.strokeStyle='rgba(160,220,255,.35)';ctx.lineWidth=3;bodyShape();ctx.stroke();ctx.restore();}
let performanceT=0;
function kidneyPath(s){ctx.beginPath();ctx.moveTo(0,-90*s);
  ctx.bezierCurveTo(70*s,-95*s,85*s,-20*s,70*s,40*s);ctx.bezierCurveTo(55*s,95*s,-5*s,110*s,-30*s,70*s);
  ctx.bezierCurveTo(-45*s,45*s,-10*s,20*s,-15*s,0);ctx.bezierCurveTo(-20*s,-25*s,-55*s,-35*s,-45*s,-60*s);ctx.bezierCurveTo(-38*s,-80*s,-20*s,-90*s,0,-90*s);ctx.closePath();}
function kidney(x,y,s,flip=false,{glow=null,col='#c8505f',dull=0}={}){ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);
  if(glow){ctx.shadowColor=glow;ctx.shadowBlur=40*s+10;}
  kidneyPath(s);ctx.fillStyle=lg(-60*s,-90*s,70*s,100*s,[dull?'#8a6a6a':'#e47a86',col,dull?'#5a3a3a':'#8e2f3f']);ctx.fill();ctx.shadowColor='transparent';
  ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.ellipse(30*s,-40*s,18*s,34*s,-.4,0,7);ctx.fill();
  ctx.strokeStyle='#7a2a3a';ctx.lineWidth=Math.max(2,7*s);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-18*s,0);ctx.lineTo(-60*s,-8*s);ctx.moveTo(-18*s,10*s);ctx.lineTo(-58*s,22*s);
  ctx.strokeStyle='#e8c66a';ctx.moveTo(-14*s,20*s);ctx.quadraticCurveTo(-30*s,80*s,-20*s,150*s);ctx.stroke();ctx.restore();}
function kidneys(opts={}){kidney(BX-52,730,.42,true,opts);kidney(BX+52,730,.42,false,opts);}
function heart(x,y,s,beat=0){ctx.save();ctx.translate(x,y);const b=1+.08*beat;ctx.scale(s*b,s*b);ctx.shadowColor='#ff4a5a';ctx.shadowBlur=30;ctx.fillStyle='#e2384d';
  ctx.beginPath();ctx.moveTo(0,30);ctx.bezierCurveTo(-60,-10,-40,-60,0,-30);ctx.bezierCurveTo(40,-60,60,-10,0,30);ctx.fill();ctx.restore();}
function brain(x,y,s,glow=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(glow){ctx.shadowColor='#ffd27a';ctx.shadowBlur=40*glow;}
  ctx.fillStyle=glow?'#f3b6c4':'#d99aaa';for(const [dx,dy,r] of [[-22,-6,26],[0,-18,28],[22,-6,26],[-12,12,22],[14,12,22]]){ctx.beginPath();ctx.arc(dx,dy,r,0,7);ctx.fill();}
  ctx.strokeStyle='rgba(120,40,60,.5)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-40);ctx.lineTo(0,30);ctx.stroke();ctx.restore();}
function fist(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=lg(-90,-80,90,120,['#f1c7a4','#d9a27e','#b97f5c']);
  rr(-95,-70,190,150,50);ctx.fill();rr(-120,-40,60,90,30);ctx.fill();
  ctx.strokeStyle='rgba(120,70,40,.55)';ctx.lineWidth=5;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-50+i*45,-70);ctx.lineTo(-50+i*45,-5);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(-95,10);ctx.quadraticCurveTo(-40,30,20,5);ctx.stroke();rr(-40,70,90,90,20);ctx.fill();ctx.restore();}
function glass(x,y,w,h,level,col,{alpha=.85}={}){ctx.save();ctx.translate(x,y);
  ctx.beginPath();ctx.moveTo(-w/2,-h);ctx.lineTo(-w*.42,0);ctx.lineTo(w*.42,0);ctx.lineTo(w/2,-h);ctx.save();ctx.clip();
  const ly=-h*level;ctx.globalAlpha=alpha;ctx.fillStyle=col;ctx.fillRect(-w,ly,w*2,h);ctx.globalAlpha=1;ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(-w,ly,w*2,5);ctx.restore();
  ctx.strokeStyle='rgba(230,245,255,.85)';ctx.lineWidth=5;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(-w*.35,-h*.9,10,h*.75);ctx.restore();}
function drop(x,y,s,col=BLUE){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,-30);ctx.bezierCurveTo(14,-10,22,4,22,14);ctx.arc(0,14,22,0,Math.PI);ctx.bezierCurveTo(-22,4,-14,-10,0,-30);ctx.fill();ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(-7,10,5,9,-.4,0,7);ctx.fill();ctx.restore();}
function personIcon(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,-34,14,0,7);ctx.fill();rr(-18,-16,36,50,14);ctx.fill();ctx.restore();}
function arrow(x0,y0,x1,y1,col='#fff',w=5){ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();const a=Math.atan2(y1-y0,x1-x0);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x1-18*Math.cos(a-.5),y1-18*Math.sin(a-.5));ctx.lineTo(x1-18*Math.cos(a+.5),y1-18*Math.sin(a+.5));ctx.fill();ctx.restore();}
const URINE=['#fbf6c8','#f7ec9a','#f3dc6a','#eec94a','#e3ad2f','#d08f22','#b26d18','#8c4f12'];
function chart(x,y,mark=-1,w=300){for(let i=0;i<URINE.length;i++){const yy=y+i*62;ctx.save();ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=10;ctx.fillStyle=URINE[i];rr(x-w/2,yy,w,50,14);ctx.fill();ctx.restore();}
  if(mark>=0){const yy=y+mark*62+25;arrow(x+w/2+90,yy,x+w/2+16,yy,'#fff',6);}}
function tissue(){fill(lg(0,0,0,H,['#5a1f2c','#7a2a38','#5a1f2c']));const r=rng(41);ctx.save();ctx.globalAlpha=.18;for(let i=0;i<70;i++){ctx.fillStyle=i%2?'#ffb0b8':'#3a0f18';ctx.beginPath();ctx.ellipse(r()*W,r()*H,20+r()*70,8+r()*20,r()*3,0,7);ctx.fill();}ctx.restore();}
function glom(x,y,r,on,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle=on>0?`rgba(${lerp(140,90,on)},${lerp(140,200,on)},${lerp(140,255,on)},1)`:'#6b5a5e';ctx.lineWidth=5;
  if(on>0){ctx.shadowColor=BLUE;ctx.shadowBlur=20*on;}
  ctx.beginPath();for(let a=0;a<14;a+=.12){const rr_=r*(.35+.25*Math.sin(a*3.1))*(a/14+.4);ctx.lineTo(Math.cos(a*2.3)*rr_,Math.sin(a*2.3)*rr_);}ctx.stroke();
  ctx.shadowColor='transparent';ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();ctx.restore();}

// 1 hook
scene(0,(lt,t)=>{performanceT=t;bgBody();body();
  const am=prog(lt,1.5,2.6);kidneys({glow:am>0?`rgba(242,163,58,${am})`:BLUE});
  const du=prog(lt,.2,1.4);if(du<1){drop(BX,lerp(120,700,eio(du)),1.4);}else{const r=rng(2);ctx.save();for(let i=0;i<14;i++){const a=prog(lt,1.4,2.4);ctx.globalAlpha=(1-a)*.7;ctx.fillStyle='#cfe9ff';ctx.beginPath();ctx.arc(BX+(r()-.5)*120,700-a*200-r()*80,4+r()*8,0,7);ctx.fill();}ctx.restore();}
});
// 2 fist
scene(2.7,(lt,t)=>{spotBg('#1b3550','#081420');
  const u=eout(prog(lt,0,.5));kidney(200,760,1.25*u+.01,true,{glow:'rgba(63,169,245,.6)'});fist(530,770,1.05*eout(prog(lt,.3,.8))+.01);
  chip('≈',t,3.6,{y:760,x:365,size:44,bg:'rgba(0,0,0,.5)'});
  badge('1 puño',t,3.75,{y:1080});
});
// 3 heart 25%
scene(4.2,(lt,t)=>{performanceT=t;bgBody();body(.9);const beat=Math.max(0,Math.sin(t*7.5))**6;heart(BX+28,580,.9,beat);
  const paths=[[[BX+28,600],[BX+120,660],[BX+52,720]],[[BX+28,600],[BX-60,470],[BX,360]],[[BX+28,600],[BX+180,560],[BX+150,840]],[[BX+28,600],[BX-120,900],[BX-60,1150]]];
  const g=prog(lt,.3,.9);paths.forEach((p,i)=>{ctx.save();ctx.globalAlpha=g*(i===0?1:.35);ctx.strokeStyle=i===0?'#ff4a5a':'#c06a76';ctx.lineWidth=i===0?9:6;ctx.lineCap='round';if(i===0){ctx.shadowColor='#ff4a5a';ctx.shadowBlur=16;}
    ctx.beginPath();ctx.moveTo(...p[0]);ctx.quadraticCurveTo(...p[1],...p[2]);ctx.stroke();
    for(let k=0;k<4;k++){const u=((t*.8+k/4)%1);const x=(1-u)*(1-u)*p[0][0]+2*(1-u)*u*p[1][0]+u*u*p[2][0],y=(1-u)*(1-u)*p[0][1]+2*(1-u)*u*p[1][1]+u*u*p[2][1];ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,i===0?6:4,0,7);ctx.fill();}ctx.restore();});
  kidneys({glow:prog(lt,.6,1)>0?'rgba(255,74,90,.8)':null});
  badge('25 %',t,4.82,{y:460,x:180,size:52,bg:RED});
  chip('de tu sangre',t,5.98,{y:550,x:180,bg:'rgba(0,0,0,.5)',size:26});
});
// 4 bathtub
scene(7.55,(lt,t)=>{spotBg('#16324a','#071420');
  const lv=eio(prog(lt,.3,2.0));const tx=W/2,ty=900;
  ctx.save();ctx.fillStyle='#c9d3db';for(const dx of [-200,170])rr(tx+dx,ty+60,30,60,10),ctx.fill();
  ctx.beginPath();ctx.moveTo(tx-280,ty-150);ctx.lineTo(tx+280,ty-150);ctx.quadraticCurveTo(tx+270,ty+80,tx+150,ty+80);ctx.lineTo(tx-150,ty+80);ctx.quadraticCurveTo(tx-270,ty+80,tx-280,ty-150);ctx.closePath();
  ctx.save();ctx.clip();ctx.fillStyle=lg(0,ty-150,0,ty+80,['#f3f6f8','#cfd8df']);ctx.fillRect(0,0,W,H);const wy=lerp(ty+80,ty-130,lv);ctx.fillStyle=lg(0,wy,0,ty+80,['#5fc0ff','#1f7fd0']);ctx.fillRect(0,wy,W,H);
  ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=3;ctx.beginPath();for(let x=tx-280;x<=tx+280;x+=10)ctx.lineTo(x,wy+Math.sin(x*.05+t*5)*4);ctx.stroke();ctx.restore();
  ctx.strokeStyle='#e9eef2';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(tx-290,ty-150);ctx.lineTo(tx+290,ty-150);ctx.stroke();
  ctx.fillStyle='#aab6c0';rr(tx+180,ty-260,24,110,8);ctx.fill();rr(tx+130,ty-270,74,24,10);ctx.fill();
  if(lv<1){ctx.fillStyle='#5fc0ff';ctx.fillRect(tx+136,ty-246,14,lerp(320,110,lv));}
  ctx.restore();
  badge(Math.round(140*lv)+' L',t,7.6,{y:520,key:'tub'});
  if(lt>3.9){badge('x30',t,11.46,{y:640,x:W/2,size:60,bg:RED});drop(W/2-140,640,.9,'#e2384d');}
});
// 5 glass 1-2 L
scene(12.6,(lt,t)=>{spotBg('#16324a','#071420');
  const tx=230,ty=900;ctx.save();ctx.beginPath();ctx.moveTo(tx-170,ty-110);ctx.lineTo(tx+170,ty-110);ctx.quadraticCurveTo(tx+160,ty+60,tx+90,ty+60);ctx.lineTo(tx-90,ty+60);ctx.quadraticCurveTo(tx-160,ty+60,tx-170,ty-110);ctx.closePath();ctx.fillStyle='#e9eef2';ctx.fill();ctx.clip();ctx.fillStyle='#2f8fe0';ctx.fillRect(0,ty-95,W,300);ctx.restore();
  const gu=eout(prog(lt,.2,1.2));glass(560,1000,130,180,.75*gu,URINE[2]);
  arrow(380,830,480,880,'#f3dc6a',6);
  badge('1–2 L',t,12.9,{y:700,x:560,size:46,bg:'#c9a227'});
  if(lt>2.4){const u=eio(prog(lt,2.4,3.3));ctx.save();ctx.globalAlpha=u;heart(230,580,1.1,Math.max(0,Math.sin(t*7.5))**6);ctx.restore();
    ctx.save();ctx.globalAlpha=u;ctx.setLineDash([10,10]);ctx.lineDashOffset=-t*40;ctx.strokeStyle=BLUE;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(230,780);ctx.lineTo(230,660);ctx.stroke();ctx.restore();
    chip('Vuelve a la sangre',t,15.4,{y:480,x:230,bg:'#1f7fd0'});}
});
// 6 stop water
scene(16.7,(lt,t)=>{spotBg('#2a2f36','#0b0d10');
  const u=eio(prog(lt,.1,.9));glass(lerp(W/2,W+200,u),950,200,280,.7,'#5fc0ff');
  const r=prog(lt,.6,.9);if(r>0){ctx.save();ctx.translate(W/2,820);ctx.scale(back(r),back(r));ctx.strokeStyle=RED;ctx.lineWidth=16;ctx.beginPath();ctx.arc(0,0,130,0,7);ctx.moveTo(-92,-92);ctx.lineTo(92,92);ctx.stroke();ctx.restore();}
  chip('Sin agua',t,17.4,{y:1060,bg:RED});
});
// 7 2% loss + brain
scene(18.2,(lt,t)=>{performanceT=t;bgBody();const lvl=lerp(.92,.88,eio(prog(lt,.6,1.4)));body(1,lvl);kidneys({});
  const g=prog(lt,2.1,2.5);brain(BX,378,.9,g*(.6+.4*Math.sin(t*10)));
  if(g>0){ctx.save();for(let k=0;k<3;k++){const ph=(lt*1.4+k/3)%1;ctx.globalAlpha=(1-ph)*g;ctx.strokeStyle='#ffd27a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(BX,378,60+ph*90,0,7);ctx.stroke();}ctx.restore();}
  ctx.save();ctx.fillStyle='rgba(0,0,0,.4)';rr(600,520,46,500,23);ctx.fill();const gy=lerp(1020,520,lerp(1,.98,eio(prog(lt,.6,1.4))));ctx.fillStyle=lg(0,gy,0,1020,['#5fc0ff','#1f7fd0']);rr(606,gy,34,1014-gy,17);ctx.fill();ctx.restore();
  badge('−2 %',t,19.12,{y:480,x:590,size:46,bg:AMBER});
});
// 8 ADH signal
scene(21.3,(lt,t)=>{performanceT=t;bgBody();body(.9);brain(BX,378,.9,.6);
  const u=prog(lt,.4,1.6);ctx.save();for(let k=0;k<8;k++){const p=clamp(u*1.4-k*.05);if(p<=0||p>=1)continue;const y=lerp(420,700,p);ctx.globalAlpha=1-Math.abs(p-.5);ctx.fillStyle='#ffd27a';ctx.shadowColor='#ffd27a';ctx.shadowBlur=20;ctx.beginPath();ctx.arc(BX,y,9,0,7);ctx.fill();}ctx.restore();
  const lk=prog(lt,2.3,2.6);kidneys({glow:lk>0?`rgba(242,163,58,${lk})`:null});
  if(lk>0){for(const x of [BX-130,BX+130]){ctx.save();ctx.translate(x,760);ctx.scale(back(lk),back(lk));ctx.fillStyle=AMBER;rr(-30,-10,60,48,10);ctx.fill();ctx.strokeStyle=AMBER;ctx.lineWidth=9;ctx.beginPath();ctx.arc(0,-12,20,Math.PI,0);ctx.stroke();ctx.restore();}}
  badge('ADH',t,21.86,{y:520,x:560,size:46,bg:'#7a5cd6'});
  chip('Hormona antidiurética',t,22.3,{y:610,x:520,bg:'rgba(0,0,0,.5)',size:24});
});
// 9 urine color + same waste less water
scene(25.0,(lt,t)=>{spotBg('#1d2a36','#0a0f14');
  const sw=prog(lt,1.7,2.1);
  if(sw<1){ctx.save();ctx.globalAlpha=1-sw;const m=Math.round(lerp(0,7,eio(prog(lt,.3,1.3))));chart(W/2-40,450,m);ctx.restore();}
  if(sw>0){ctx.save();ctx.globalAlpha=sw;glass(220,1050,220,360,.85,URINE[1]);const sh=eio(prog(lt,2.2,3.2));const gh=lerp(360,170,sh);glass(510,1050,160,gh,.9,URINE[Math.round(lerp(1,7,sh))]);
    const r=rng(5);for(let i=0;i<18;i++){const a=r(),b=r();ctx.fillStyle='#5a3a1a';ctx.beginPath();ctx.arc(220+(a-.5)*150,1050-30-b*260,6,0,7);ctx.fill();ctx.beginPath();ctx.arc(510+(a-.5)*100,1050-20-b*(gh*.75),6,0,7);ctx.fill();}
    ctx.restore();chip('Misma basura',t,27.1,{y:560,bg:'#8c4f12'});chip('menos agua',t,28.1,{y:640,bg:'#1f7fd0'});}
});
// 10 crystals -> stone
scene(29.2,(lt,t)=>{tissue();const cx=W/2,cy=800;const r=rng(13);
  const gather=eio(prog(lt,1.1,2.6));ctx.save();for(let i=0;i<70;i++){const x0=r()*W,y0=350+r()*850,a=r()*6.28,d=r()*60;const x=lerp(x0+Math.sin(t+i)*10,cx+Math.cos(a)*d,gather),y=lerp(y0,cy+Math.sin(a)*d,gather);
    ctx.globalAlpha=1-prog(lt,2.6,3.4);ctx.fillStyle=i%3?'#f6e7b0':'#d9c27a';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();}ctx.restore();
  const cr=prog(lt,2.4,3.2);if(cr>0){ctx.save();ctx.translate(cx,cy);const q=rng(4);for(let i=0;i<9;i++){const a=q()*6.28,l=(30+q()*60)*eout(cr)*(1+prog(lt,3.3,4.2)*.6);ctx.save();ctx.rotate(a);ctx.fillStyle=i%2?'#f1e1a8':'#cdb36a';ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(l,-4);ctx.lineTo(l+14,0);ctx.lineTo(l,4);ctx.lineTo(0,10);ctx.fill();ctx.restore();}ctx.restore();}
  const st=prog(lt,3.3,4.2);if(st>0){ctx.save();ctx.translate(cx,cy);ctx.scale(eout(st),eout(st));ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=20;ctx.fillStyle=rg(-20,-20,5,90,['#e8d79a','#b89a52','#7a6230']);ctx.beginPath();for(let i=0;i<16;i++){const a=i/16*6.283,rr_=70+((i*37)%7)*4;ctx.lineTo(Math.cos(a)*rr_,Math.sin(a)*rr_);}ctx.closePath();ctx.fill();ctx.restore();}
  chip('Minerales',t,30.5,{y:430,bg:'#8a6a2a'});chip('Cálculo renal',t,33.36,{y:1020,bg:'#6b4f1d'});
});
// 11 one in eleven
scene(33.9,(lt,t)=>{spotBg('#1d2a36','#0a0f14');
  for(let i=0;i<11;i++){const row=i<6?0:1,col=row?i-6:i;const x=row?150+col*105:95+col*106,y=row?960:760;const a=prog(lt,.15+i*.05,.35+i*.05);const hl=i===5&&lt>1.55;
    ctx.save();ctx.globalAlpha=a;personIcon(x,y,1.7,hl?AMBER:'#8fa3b6');ctx.restore();
    if(hl){const u=prog(lt,1.55,1.8);ctx.save();ctx.globalAlpha=u;ctx.strokeStyle=AMBER;ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y-5,75*back(u),0,7);ctx.stroke();ctx.restore();}}
  chip('EE. UU.',t,34.1,{y:560,bg:'#3d5a80'});
  badge('1 de cada 11',t,35.5,{y:1170,size:46,bg:AMBER});
});
// 12 thick blood
scene(38.4,(lt,t)=>{tissue();const th=eio(prog(lt,1.3,2.6));const vy=780,vh=260;
  ctx.fillStyle='#3a0d14';rr(-20,vy-vh/2,W+40,vh,60);ctx.fill();ctx.strokeStyle='#a84a5a';ctx.lineWidth=8;ctx.stroke();
  ctx.save();rr(-20,vy-vh/2,W+40,vh,60);ctx.clip();const r=rng(8);const n=Math.round(lerp(26,70,th));const sp=lerp(220,45,th);
  for(let i=0;i<70;i++){const ox=r()*W*1.4,oy=(r()-.5)*(vh-50),ph=r();if(i>=n)continue;const x=((ox+t*sp)%(W+200))-100;ctx.save();ctx.translate(x,vy+oy);ctx.rotate(ph*3);ctx.fillStyle=lerp(0,1,th)>.5?'#7a1420':'#d8324a';ctx.beginPath();ctx.ellipse(0,0,24,15,0,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,0,10,6,0,0,7);ctx.fill();ctx.restore();}
  ctx.restore();
  chip('Sangre espesa',t,39.88,{y:560,bg:'#7a1420'});
  if(lt>2.0){chip('Menos flujo a los riñones',t,40.6,{y:1040,bg:'rgba(0,0,0,.5)',size:26});}
});
// 13 filters fail
const GL=[];{for(let r=0;r<4;r++)for(let c=0;c<3;c++)GL.push([180+c*180,500+r*190]);}
scene(41.7,(lt,t)=>{tissue();const order=[4,0,7,10,2,9,5,1,11,3,8,6];
  GL.forEach(([x,y],i)=>{const k=order.indexOf(i);const off=prog(lt,.2+k*.18,.4+k*.18);glom(x,y,70,1-off,t);if(off>.5){ctx.save();ctx.globalAlpha=prog(off,.5,1);ctx.fillStyle=RED;ctx.beginPath();ctx.arc(x+50,y-50,12,0,7);ctx.fill();ctx.restore();}});
  badge('Daño renal agudo',t,45.4,{y:1230,size:40,bg:RED});
});
// 14 recover
scene(46.5,(lt,t)=>{tissue();const w=eio(prog(lt,.2,1.4));const wy=lerp(300,1300,w);
  ctx.save();ctx.fillStyle='rgba(63,169,245,.22)';ctx.fillRect(0,0,W,wy);ctx.strokeStyle='rgba(160,220,255,.8)';ctx.lineWidth=4;ctx.beginPath();for(let x=0;x<=W;x+=10)ctx.lineTo(x,wy+Math.sin(x*.04+t*6)*8);ctx.stroke();ctx.restore();
  GL.forEach(([x,y])=>{glom(x,y,70,clamp((wy-y)/150),t);});
  chip('✓ Se recuperan',t,47.6,{y:1230,bg:GREEN,size:34});
});
// 15 map Central America
const CAM=new Set(['GTM','SLV','HND','NIC','CRI']);
scene(48.85,(lt,t)=>{const u=eio(prog(lt,.2,2.0));const lon0=lerp(-80,-86,u),lat0=lerp(10,13,u),k=lerp(9,60,u);
  fill(lg(0,0,0,H,['#245a86','#1b4568','#163a58']));const cl=Math.cos(lat0*Math.PI/180);const P=(lo,la)=>[W/2+(lo-lon0)*k*cl,H*.55-(la-lat0)*k];
  for(const f of GEO.features){const g=f.geometry;const polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;const hl=CAM.has(f.id)&&lt>1.4;
    ctx.beginPath();for(const poly of polys)for(const ring of poly){ring.forEach(([lo,la],i)=>{const [x,y]=P(lo,la);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.closePath();}
    ctx.fillStyle=hl?'#e98a3a':'#6f8f73';ctx.fill('evenodd');ctx.strokeStyle=hl?'#ffe0b0':'rgba(20,40,40,.35)';ctx.lineWidth=hl?2.5:1;ctx.stroke();}
  if(lt<1.4){ctx.fillStyle=`rgba(0,0,0,${.35*(1-prog(lt,1,1.4))})`;ctx.fillRect(0,0,W,H);}
  chip('Centroamérica',t,50.4,{y:1000,bg:'#c96a1e',size:34});
});
// field helper
function field(t,dim=0){fill(lg(0,0,0,900,['#5a2a4a','#c8553a','#f2a33a']));
  ctx.save();ctx.fillStyle=rg(W/2,640,20,260,['#fff3c4','#ffcf6a','rgba(255,160,60,0)']);ctx.fillRect(0,0,W,H);ctx.restore();
  ctx.fillStyle='#ffe9a8';ctx.beginPath();ctx.arc(W/2,640,90,0,7);ctx.fill();
  ctx.fillStyle='#3a2a1e';ctx.fillRect(0,880,W,H-880);
  const r=rng(6);for(let layer=0;layer<3;layer++){const n=40;for(let i=0;i<n;i++){const x=r()*W,h=200+r()*260+layer*80,base=900+layer*120;ctx.strokeStyle=['#4a5a2a','#3a4a22','#2a361a'][layer];ctx.lineWidth=6+layer*2;
    ctx.beginPath();ctx.moveTo(x,base);ctx.quadraticCurveTo(x+Math.sin(t+i)*6,base-h/2,x+Math.sin(t*1.3+i)*14,base-h);ctx.stroke();
    ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.ellipse(x+20,base-h*.7,40,7,-.5,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(x-20,base-h*.55,40,7,.5,0,7);ctx.fill();}}
  // workers silhouettes
  for(const [x,s] of [[200,1],[470,1.1]]){ctx.save();ctx.translate(x,1060);ctx.scale(s,s);ctx.fillStyle='#1a120c';ctx.beginPath();ctx.arc(30,-205,22,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(30,-226,36,9,0,0,7);ctx.fill();
    ctx.save();ctx.translate(10,-120);ctx.rotate(.35);rr(-25,-70,50,110,20);ctx.fill();ctx.restore();rr(-15,-60,22,110,10);ctx.fill();rr(15,-60,22,110,10);ctx.fill();
    ctx.save();ctx.translate(50,-170);ctx.rotate(-1.1+Math.sin(t*3+x)*.4);rr(0,-8,80,16,8);ctx.fill();ctx.fillStyle='#8a8f96';ctx.beginPath();ctx.moveTo(78,-6);ctx.lineTo(150,-16);ctx.lineTo(150,4);ctx.lineTo(78,8);ctx.fill();ctx.restore();ctx.restore();}
  ctx.save();ctx.globalAlpha=.12;ctx.strokeStyle='#fff';ctx.lineWidth=3;for(let k=0;k<6;k++){const y=300+k*80;ctx.beginPath();for(let x=0;x<=W;x+=12)ctx.lineTo(x,y+Math.sin(x*.03+t*4+k)*8);ctx.stroke();}ctx.restore();
  if(dim){ctx.fillStyle=`rgba(10,5,5,${dim})`;ctx.fillRect(0,0,W,H);}}
// 16 field
scene(52.7,(lt,t)=>{ctx.save();zoomAt(W/2,900,lerp(1,1.1,prog(lt,0,4.5)));field(t);ctx.restore();
  chip('Jóvenes y sanos',t,52.74,{y:450,bg:'rgba(0,0,0,.5)'});
  chip('Calor brutal',t,56.14,{y:540,bg:RED,size:34});
});
// 17 deaths counter (grid of people turning grey)
scene(57.2,(lt,t)=>{field(t,.72);const u=eout(prog(lt,.4,1.8));const N=200,n=Math.round(N*u);
  for(let i=0;i<N;i++){const c=i%14,r=Math.floor(i/14);const x=95+c*41,y=560+r*44;ctx.save();ctx.globalAlpha=i<n?.9:.25;personIcon(x,y,.55,i<n?'#9aa0a6':'#f2c27a');ctx.restore();}
  badge('+'+fmt(Math.round(20000*u)),t,57.3,{y:430,size:58,key:'dead'});
  chip('muertes documentadas',t,58.98,{y:1230,bg:'rgba(0,0,0,.6)',size:26});
});
// 18 heat + dehydration
scene(59.5,(lt,t)=>{field(t,.45);const u=eio(prog(lt,.9,1.6));
  chip('Calor',t,60.6,{y:700,x:lerp(-120,230,u),bg:RED,size:40,key:'calorc'});chip('Deshidratación',t,61.0,{y:800,x:lerp(W+200,450,u),bg:AMBER,size:40,key:'deshc'});
  chip('+',t,61.6,{y:750,x:300,bg:'rgba(0,0,0,.0)',size:50});
  chip('Principal sospecha (aún en estudio)',t,60.0,{y:1180,bg:'rgba(0,0,0,.6)',size:24});
});
// 19 jug pouring overflow
scene(62.9,(lt,t)=>{spotBg('#16324a','#071420');
  ctx.save();ctx.translate(430,560);ctx.rotate(-.9);ctx.fillStyle='rgba(220,240,255,.25)';ctx.strokeStyle='rgba(230,245,255,.9)';ctx.lineWidth=6;rr(-80,-120,160,240,30);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(63,169,245,.7)';rr(-74,-30,148,144,24);ctx.fill();ctx.restore();
  ctx.fillStyle='#5fc0ff';ctx.fillRect(338,640,18,360);
  glass(350,1080,200,280,1,'#5fc0ff');
  const r=rng(3);for(let i=0;i<16;i++){const ph=(t*1.5+r())%1;ctx.save();ctx.globalAlpha=1-ph;drop(250+r()*200+(r()-.5)*ph*200,820+ph*260,.45);ctx.restore();}
  badge('⚠',t,63.26,{y:450,x:200,size:60,bg:AMBER});
});
// 20 1 L per hour
scene(64.7,(lt,t)=>{spotBg('#16324a','#071420');
  const fl=prog(lt,.4,1.2);ctx.save();ctx.translate(230,800);ctx.rotate(Math.PI*eio(fl));ctx.fillStyle='#d9c7a0';rr(-70,-170,140,18,6);ctx.fill();rr(-70,152,140,18,6);ctx.fill();
  ctx.strokeStyle='rgba(230,245,255,.9)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-55,-152);ctx.quadraticCurveTo(-55,-30,0,0);ctx.quadraticCurveTo(55,-30,55,-152);ctx.moveTo(-55,152);ctx.quadraticCurveTo(-55,30,0,0);ctx.quadraticCurveTo(55,30,55,152);ctx.stroke();ctx.restore();
  const s=prog(lt,1.2,2.7);ctx.save();ctx.fillStyle='#f2d38a';ctx.beginPath();ctx.moveTo(185,648+lerp(0,90,s));ctx.lineTo(275,648+lerp(0,90,s));ctx.lineTo(230,790);ctx.fill();ctx.beginPath();ctx.moveTo(230,952-lerp(0,80,s));ctx.lineTo(180,952);ctx.lineTo(280,952);ctx.fill();ctx.restore();
  glass(510,1000,170,300,.9*eout(prog(lt,1.2,2.7)),'#5fc0ff');ctx.fillStyle='#fff';ctx.font='700 26px P';ctx.textAlign='left';ctx.fillRect(580,1000-270,26,4);ctx.fillText('1 L',612,1000-260);
  kidney(510,560,.5,false,{glow:BLUE});
  badge('1 L / hora',t,66.26,{y:420,size:50,bg:'#1f7fd0'});
});
// 21 salt diluted
scene(67.4,(lt,t)=>{spotBg('#16324a','#071420');
  const u=eio(prog(lt,.6,2.6));const gh=lerp(240,520,u);glass(W/2,1100,300,gh,.95,'rgba(95,192,255,.8)');
  const r=rng(12);for(let i=0;i<60;i++){const a=r(),b=r();const dens=i<lerp(60,20,u);if(!dens)continue;ctx.fillStyle='#fff';ctx.fillRect(W/2+(a-.5)*230,1100-20-b*(gh-50),7,7);}
  chip('Na⁺  sal en sangre',t,69.26,{y:450,bg:'rgba(0,0,0,.5)'});
  chip('Se diluye',t,70.16,{y:530,bg:'#1f7fd0'});
  badge('Peligroso',t,71.3,{y:640,size:44,bg:RED});
});
// 22 check your urine + CTA
scene(72.3,(lt,t)=>{spotBg('#1d2a36','#0a0f14');
  const cw=prog(lt,4.0,4.4);
  if(cw<1){ctx.save();ctx.globalAlpha=1-cw;const m=lt<1.6?Math.round(lerp(0,3,prog(lt,.3,1.2))):Math.round(lerp(3,7,prog(lt,1.6,2.2)));chart(W/2-40,450,m);
    if(lt>2.2){drop(W/2-40+230,450+7*62+25+0,.8);}ctx.restore();}
  if(cw>0){ctx.save();ctx.globalAlpha=cw;const cx=W/2,cy=860;ctx.fillStyle='#f4f1ea';rr(cx-130,cy-120,260,200,40);ctx.fill();ctx.strokeStyle='#f4f1ea';ctx.lineWidth=22;ctx.beginPath();ctx.arc(cx+140,cy-30,55,-1.3,1.3);ctx.stroke();
    ctx.fillStyle='#5a3418';ctx.beginPath();ctx.ellipse(cx,cy-116,124,22,0,0,7);ctx.fill();ctx.fillStyle='#e9e4d8';ctx.beginPath();ctx.ellipse(cx,cy+90,200,26,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=5;for(let k=-1;k<=1;k++){ctx.beginPath();for(let y=0;y<140;y+=6)ctx.lineTo(cx+k*50+Math.sin(y*.06+t*3+k)*12,cy-150-y);ctx.stroke();}ctx.restore();
    chip('Comparte esta historia',t,77.0,{y:1100,bg:'#c96a1e',size:30});}
  if(cw<.3)chip('Oscura = toma agua',t,73.96,{y:1020,bg:AMBER,key:'osc'});
  if(t>75.9){ctx.save();ctx.globalAlpha=prog(t,75.9,76.4)*.85;ctx.fillStyle='#fff';ctx.font='600 20px P';ctx.textAlign='center';ctx.fillText('Información general, no reemplaza a un médico',W/2,1225);ctx.restore();}
  const f=prog(t,80.2,80.8);if(f>0){ctx.fillStyle=`rgba(0,0,0,${f})`;ctx.fillRect(0,0,W,H);}
});
const END=80.8;
