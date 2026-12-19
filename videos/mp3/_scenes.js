// ================= SCENES (MP3) =================
const S=[];
function scene(s,f){S.push({s,f});}
const BLUE='#3fa9f5', AMBER='#f2a33a', RED='#e2483d', GREEN='#2fa36b', ORANGE='#e8892f';
function rrp(x,y,w,h,r){ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function warmBg(){fill(lg(0,0,0,H,['#3a2418','#6a3a1c','#2a1a12']));ctx.save();ctx.fillStyle=rg(W/2,520,40,700,['rgba(255,170,80,.45)','rgba(255,170,80,0)']);ctx.fillRect(0,0,W,H);ctx.restore();
  const r=rng(9);ctx.save();for(let i=0;i<40;i++){ctx.globalAlpha=.2+.5*r();ctx.fillStyle='#ffcf8a';ctx.beginPath();ctx.arc(r()*W,r()*H*.7,1+r()*3,0,7);ctx.fill();}ctx.restore();}
function pedestal(x,y,w){ctx.save();ctx.fillStyle='#222326';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x+w/2,y);ctx.lineTo(x+w/2+30,y+60);ctx.lineTo(x-w/2-30,y+60);ctx.closePath();ctx.fill();
  ctx.fillStyle='#c98a4a';ctx.fillRect(x-w/2-30,y+60,w+60,8);ctx.fillStyle='#1a1b1d';ctx.fillRect(x-w/2-30,y+68,w+60,50);ctx.restore();}
// the player (drawn from the user's photo: tall slab, screen on top, click wheel)
function player(x,y,s,silver,t,{eq=1,wheel=0,glow=0}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const w=250,h=560;ctx.shadowColor=glow?'rgba(255,190,110,.6)':'rgba(0,0,0,.55)';ctx.shadowBlur=glow?60:40;ctx.shadowOffsetY=18;
  ctx.fillStyle=silver?lg(-w/2,0,w/2,0,['#9ea4aa','#e9ecef','#c3c8cd','#8e949a']):lg(-w/2,0,w/2,0,['#0c0c0e','#2a2b2f','#141416','#050506']);ctx.beginPath();rrp(-w/2,-h/2,w,h,30);ctx.fill();ctx.shadowColor='transparent';
  ctx.strokeStyle=silver?'rgba(255,255,255,.7)':'rgba(255,200,140,.35)';ctx.lineWidth=3;ctx.stroke();
  // screen
  const sx=-w/2+28,sy=-h/2+34,sw=w-56,sh=200;ctx.fillStyle='#050608';ctx.beginPath();rrp(sx-6,sy-6,sw+12,sh+12,10);ctx.fill();
  ctx.fillStyle=lg(0,sy,0,sy+sh,['#0d1a3a','#16245a','#0a1230']);ctx.fillRect(sx,sy,sw,sh);
  ctx.fillStyle='#fff';ctx.font='600 15px P';ctx.textAlign='left';ctx.fillText('09:38',sx+10,sy+22);ctx.fillRect(sx+sw-34,sy+11,22,11);
  ctx.textAlign='center';ctx.font='600 15px P';ctx.fillText('Reproduciendo',sx+sw/2,sy+50);
  const nb=14,bw=(sw-24)/nb;for(let i=0;i<nb;i++){const hh=eq?(18+60*Math.abs(Math.sin(t*6+i*1.3)*Math.sin(t*3.1+i*.6))):12;
    ctx.fillStyle=lg(0,sy+150-hh,0,sy+150,['#e07ad8','#7a8cff','#4fd1ff']);ctx.fillRect(sx+12+i*bw,sy+150-hh,bw-3,hh);}
  ctx.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(sx+20+i*((sw-40)/6),sy+178,5,0,7);ctx.fill();}
  // wheel
  const wy=h/2-150;ctx.save();ctx.translate(0,wy);ctx.rotate(wheel);ctx.fillStyle=silver?'#f4f5f6':'#0a0a0b';ctx.beginPath();ctx.arc(0,0,98,0,7);ctx.fill();
  ctx.strokeStyle=silver?'rgba(0,0,0,.12)':'rgba(255,255,255,.18)';ctx.lineWidth=2;ctx.stroke();ctx.restore();
  ctx.fillStyle=silver?'#3a3d42':'#d7d9dc';ctx.font='700 20px P';ctx.textAlign='center';ctx.fillText('MENU',0,wy-62);ctx.fillText('VOL',0,wy+76);
  for(const d of [-1,1]){ctx.save();ctx.translate(d*68,wy);ctx.scale(d,1);ctx.beginPath();ctx.moveTo(-6,-9);ctx.lineTo(6,0);ctx.lineTo(-6,9);ctx.fill();ctx.beginPath();ctx.moveTo(4,-9);ctx.lineTo(16,0);ctx.lineTo(4,9);ctx.fill();ctx.fillRect(16,-9,3,18);ctx.restore();}
  ctx.fillStyle=silver?lg(0,wy-36,0,wy+36,['#d9dcdf','#aeb3b8']):lg(0,wy-36,0,wy+36,['#2a2b2e','#0c0c0d']);ctx.beginPath();ctx.arc(0,wy,36,0,7);ctx.fill();
  ctx.restore();}
function phone(x,y,s,content){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=40;ctx.shadowOffsetY=16;
  ctx.fillStyle='#111214';ctx.beginPath();rrp(-160,-320,320,640,46);ctx.fill();ctx.shadowColor='transparent';ctx.fillStyle=lg(0,-300,0,300,['#20314a','#13203a']);ctx.beginPath();rrp(-146,-306,292,612,36);ctx.fill();
  ctx.fillStyle='#000';ctx.beginPath();rrp(-40,-296,80,22,11);ctx.fill();ctx.save();ctx.beginPath();rrp(-146,-306,292,612,36);ctx.clip();content&&content();ctx.restore();ctx.restore();}
function notif(x,y,w,title,col,a=1){ctx.save();ctx.globalAlpha=a;ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=16;ctx.fillStyle='rgba(245,247,250,.96)';ctx.beginPath();rrp(x-w/2,y-34,w,68,18);ctx.fill();ctx.shadowColor='transparent';
  ctx.fillStyle=col;ctx.beginPath();rrp(x-w/2+12,y-20,40,40,10);ctx.fill();ctx.fillStyle='#222';ctx.font='700 20px P';ctx.textAlign='left';ctx.fillText(title,x-w/2+64,y-4);ctx.fillStyle='#777';ctx.font='600 16px P';ctx.fillText('ahora',x-w/2+64,y+18);ctx.restore();}
function strike(x,y,r,u){if(u<=0)return;ctx.save();ctx.translate(x,y);ctx.strokeStyle=RED;ctx.lineWidth=10;ctx.lineCap='round';ctx.globalAlpha=clamp(u*2);ctx.beginPath();ctx.arc(0,0,r,0,7*eout(u));ctx.stroke();
  if(u>.5){ctx.beginPath();ctx.moveTo(-r*.7,-r*.7);ctx.lineTo(lerp(-r*.7,r*.7,prog(u,.5,1)),lerp(-r*.7,r*.7,prog(u,.5,1)));ctx.stroke();}ctx.restore();}
function icon(kind,x,y,s,col='#fff'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=7;ctx.lineCap='round';ctx.lineJoin='round';
  if(kind==='wifi'){for(let i=1;i<=3;i++){ctx.beginPath();ctx.arc(0,24,i*18,-Math.PI*.78,-Math.PI*.22);ctx.stroke();}ctx.beginPath();ctx.arc(0,24,6,0,7);ctx.fill();}
  else if(kind==='data'){ctx.font='800 46px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('4G',0,4);}
  else if(kind==='signal'){for(let i=0;i<4;i++){ctx.fillRect(-30+i*17,20-i*14,11,14+i*14);}}
  else if(kind==='bell'){ctx.beginPath();ctx.moveTo(-26,18);ctx.quadraticCurveTo(-22,-30,0,-30);ctx.quadraticCurveTo(22,-30,26,18);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(0,26,8,0,7);ctx.fill();}
  else if(kind==='heart'){ctx.beginPath();ctx.moveTo(0,26);ctx.bezierCurveTo(-46,-6,-24,-44,0,-16);ctx.bezierCurveTo(24,-44,46,-6,0,26);ctx.fill();}
  else if(kind==='chat'){ctx.beginPath();rrp(-30,-26,60,42,14);ctx.fill();ctx.beginPath();ctx.moveTo(-12,14);ctx.lineTo(-20,30);ctx.lineTo(4,14);ctx.fill();}
  else if(kind==='bt'){ctx.beginPath();ctx.moveTo(-16,-16);ctx.lineTo(16,14);ctx.lineTo(0,30);ctx.lineTo(0,-30);ctx.lineTo(16,-14);ctx.lineTo(-16,16);ctx.stroke();}
  else if(kind==='note'){ctx.beginPath();ctx.ellipse(-10,22,12,9,-.4,0,7);ctx.fill();ctx.fillRect(-1,-30,6,52);ctx.beginPath();ctx.moveTo(4,-30);ctx.quadraticCurveTo(24,-22,20,-4);ctx.stroke();}
  else if(kind==='bus'){ctx.beginPath();rrp(-40,-34,80,62,12);ctx.fill();ctx.fillStyle='#1a2a3a';ctx.fillRect(-32,-26,64,22);ctx.fillStyle=col;ctx.beginPath();ctx.arc(-24,32,9,0,7);ctx.arc(24,32,9,0,7);ctx.fill();}
  else if(kind==='gym'){ctx.fillRect(-36,-4,72,8);ctx.fillRect(-46,-20,12,40);ctx.fillRect(34,-20,12,40);ctx.fillRect(-56,-12,8,24);ctx.fillRect(48,-12,8,24);}
  else if(kind==='mount'){ctx.beginPath();ctx.moveTo(-50,30);ctx.lineTo(-14,-30);ctx.lineTo(4,0);ctx.lineTo(18,-14);ctx.lineTo(50,30);ctx.closePath();ctx.fill();}
  ctx.restore();}
function wave(x0,x1,y,amp,col,t,{steps=0,lw=6}={}){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.beginPath();for(let x=x0;x<=x1;x+=3){let v=Math.sin(x*.045+t*4)*.6+Math.sin(x*.11-t*3)*.3+Math.sin(x*.23+t*5)*.1;if(steps)v=Math.round(v*steps)/steps;ctx.lineTo(x,y-v*amp);}ctx.stroke();ctx.restore();}
function headphones(x,y,s,col='#e9ecef'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=col;ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,90,Math.PI*1.05,Math.PI*1.95);ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();rrp(-112,-10,44,80,20);ctx.fill();ctx.beginPath();rrp(68,-10,44,80,20);ctx.fill();ctx.restore();}
function runner(x,y,s,t,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=22;ctx.lineCap='round';const p=Math.sin(t*9);
  ctx.beginPath();ctx.arc(10,-190,24,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(0,-150);ctx.lineTo(-10,-60);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-10,-60);ctx.lineTo(-10+40*p,-10);ctx.lineTo(-30+50*p,40);ctx.stroke();ctx.beginPath();ctx.moveTo(-10,-60);ctx.lineTo(-10-40*p,-10);ctx.lineTo(-40-30*p,30);ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,-140);ctx.lineTo(-30*p+10,-95);ctx.lineTo(-20*p+40,-120);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-140);ctx.lineTo(30*p-20,-95);ctx.lineTo(20*p,-70);ctx.stroke();
  ctx.fillStyle='#111';ctx.fillRect(-26*p-14,-110,22,34);ctx.restore();}
function notes(t,n=10,seed=3,col='rgba(255,220,160,.8)'){const r=rng(seed);for(let i=0;i<n;i++){const ph=(t*.25+r())%1,x=r()*W;ctx.save();ctx.globalAlpha=Math.sin(ph*Math.PI)*.8;icon('note',x+Math.sin(t*2+i)*20,H*.85-ph*H*.6,.8,col);ctx.restore();}}

// 1 hook: "obsoleto" stamp then removed
scene(0,(lt,t)=>{warmBg();pedestal(W/2,1010,300);player(W/2,720,1,false,t,{eq:lt>2.2?1:0});
  const u=prog(lt,1.3,1.6),off=eio(prog(lt,2.15,2.75));if(u>0){sfx('st1',1.3,'stamp');ctx.save();ctx.translate(W/2+off*600,700-off*200);ctx.rotate(-.22+off*1.2);ctx.scale(lerp(2.4,1,eout(u)),lerp(2.4,1,eout(u)));ctx.globalAlpha=clamp(u*2)*(1-off);
    ctx.strokeStyle=RED;ctx.lineWidth=10;rr(-210,-60,420,120,16);ctx.stroke();ctx.fillStyle=RED;ctx.font='800 76px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('OBSOLETO',0,6);ctx.restore();}
  badge('¿?',t,2.2,{y:400,size:56,bg:ORANGE});
});
// 2 phone checks
scene(2.85,(lt,t)=>{spotBg('#1c2430','#080b10');const sh=Math.sin(t*60)*(lt>3?3:0);
  phone(W/2+sh,760,1,()=>{ctx.fillStyle='#fff';ctx.font='800 92px P';ctx.textAlign='center';ctx.fillText('09:41',0,-140);ctx.font='600 26px P';ctx.fillText('viernes',0,-96);
    const n=Math.round(186*eout(prog(lt,1.3,3.6)));for(let i=0;i<Math.min(5,Math.floor(n/30));i++)notif(0,-10+i*82,270,['Mensaje','Me gusta','Correo','Oferta','Video'][i],[GREEN,'#e1306c',BLUE,AMBER,RED][i]);});
  chip('Encuesta EE. UU.',t,3.0,{y:330,bg:'#3d5a80'});
  badge(Math.round(186*eout(prog(lt,1.3,3.6)))+' veces',t,3.6,{y:1180,size:46,key:'chk'});chip('al día',t,4.6,{y:1255,bg:'rgba(0,0,0,.5)',size:24});
});
// 3 song interrupted
scene(7.9,(lt,t)=>{spotBg('#1c2430','#080b10');
  const pills=[[1.6,'Mensaje',GREEN],[2.3,'Otro mensaje',GREEN],[2.85,'Notificación',BLUE],[3.4,'Me gusta','#e1306c'],[3.8,'Oferta',AMBER]];
  phone(W/2,780,1,()=>{const art=lg(-110,-240,110,-20,['#ff8a3a','#c23a7a']);ctx.fillStyle=art;ctx.beginPath();rrp(-110,-250,220,220,22);ctx.fill();icon('note',0,-140,1.6,'rgba(255,255,255,.85)');
    ctx.fillStyle='#fff';ctx.font='700 26px P';ctx.textAlign='center';ctx.fillText('Tu canción',0,20);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(-110,50,220,6);ctx.fillStyle='#fff';ctx.fillRect(-110,50,220*((lt*.05)%1),6);
    pills.forEach(([tt,txt,c],i)=>{const a=prog(lt,tt,tt+.25);if(a>0){sfx('n'+i,7.9+tt,'ding');notif(0,lerp(-420,-250+i*80,eout(a)),270,txt,c);}});});
  if(lt>4.6){ctx.save();ctx.globalAlpha=prog(lt,4.6,5);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(0,0,W,H);ctx.restore();chip('…sonando sola',t,12.56,{y:1240,bg:'rgba(0,0,0,.6)'});}
});
// 4 MP3: only music
scene(13.35,(lt,t)=>{warmBg();notes(t,12);const r=eout(prog(lt,0,.7));pedestal(W/2,1060,280);player(W/2,lerp(1000,810,r),.9,false,t,{glow:1,wheel:t*.6});
  chip('Solo música',t,15.26,{y:330,bg:ORANGE,size:34});
  [['bell',16.0,140],['heart',17.38,360],['chat',17.94,580]].forEach(([k,tt,x])=>{if(t<tt)return;const u=prog(t,tt,tt+.3);ctx.save();ctx.globalAlpha=u;icon(k,x,420,1,'#fff');ctx.restore();strike(x,420,52,prog(t,tt+.1,tt+.45));});
});
// 5 no internet + places
scene(18.85,(lt,t)=>{warmBg();
  const pl=prog(lt,3.3,3.6);
  [['wifi',20.98,170],['data',20.36,360],['signal',21.58,550]].forEach(([k,tt,x])=>{const a=prog(t,tt-.15,tt+.15)*(1-pl);if(a<=0)return;ctx.save();ctx.globalAlpha=a;icon(k,x,560,1.4);ctx.restore();ctx.save();ctx.globalAlpha=1-pl;strike(x,560,70,prog(t,tt,tt+.4));ctx.restore();});
  chip('Sin internet',t,19.48,{y:330,bg:RED,size:34});
  if(pl>0){[['bus',22.42,170],['gym',23.0,360],['mount',23.64,550]].forEach(([k,tt,x])=>{const u=prog(t,tt,tt+.3);if(u<=0)return;ctx.save();ctx.globalAlpha=u;ctx.translate(x,560);ctx.scale(back(u),back(u));ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.arc(0,0,82,0,7);ctx.fill();icon(k,0,0,1.25);ctx.restore();});}
  player(W/2,1000,.62,false,t,{glow:1});
  if(t>24.24){ctx.save();ctx.globalAlpha=prog(t,24.24,24.6);for(let k=0;k<3;k++){const ph=(t*.9+k/3)%1;ctx.strokeStyle=`rgba(255,200,120,${1-ph})`;ctx.lineWidth=4;ctx.beginPath();ctx.arc(W/2,1000,180+ph*160,-Math.PI*.9,-Math.PI*.1);ctx.stroke();}ctx.restore();}
});
// 6 ownership: subscription cloud breaks, catalog tiles vanish
scene(25.3,(lt,t)=>{spotBg('#1c2430','#080b10');
  badge('Tu música es tuya',t,26.5,{y:330,size:42,bg:ORANGE});
  const br=prog(lt,3.0,3.6);
  ctx.save();ctx.translate(W/2,560);for(const sd of [-1,1]){ctx.save();ctx.translate(sd*br*60,br*br*120);ctx.rotate(sd*br*.25);ctx.globalAlpha=1-br*.8;ctx.fillStyle='#8fa3b6';ctx.beginPath();
    ctx.save();ctx.beginPath();ctx.rect(sd<0?-200:0,-120,200,240);ctx.clip();ctx.beginPath();ctx.arc(-60,0,60,0,7);ctx.arc(10,-30,75,0,7);ctx.arc(80,10,55,0,7);rrp(-120,0,250,60,30);ctx.fill();ctx.restore();ctx.restore();}
  ctx.fillStyle='#1c2430';ctx.font='700 26px P';ctx.textAlign='center';ctx.globalAlpha=1-br;ctx.fillText('Suscripción',0,30);ctx.restore();
  if(br>0&&br<.4){sfx('crk',25.3+3.0,'crack');ctx.save();ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(W/2,450);ctx.lineTo(W/2-15,520);ctx.lineTo(W/2+12,580);ctx.lineTo(W/2-8,660);ctx.stroke();ctx.restore();}
  // catalog grid (app) vs mp3 list
  const vg=prog(lt,3.9,5.8);const cols=['#e1306c','#7a5cd6','#3fa9f5','#2fa36b','#f2a33a','#e2483d'];
  for(let i=0;i<12;i++){const c=i%3,r=Math.floor(i/3);const gone=[1,6,10,4].indexOf(i);const a=gone>=0?1-prog(vg,gone*.22,gone*.22+.2):1;const x=90+c*90,y=800+r*90;ctx.save();ctx.globalAlpha=a*prog(lt,.6,1);ctx.fillStyle=cols[i%6];ctx.beginPath();rrp(x,y,74,74,14);ctx.fill();icon('note',x+37,y+37,.55,'rgba(255,255,255,.8)');ctx.restore();}
  if(lt>.6){chip('App',t,25.9,{y:770,x:225,bg:'rgba(0,0,0,.5)',size:24});player(530,970,.55,true,t);chip('Tu MP3',t,25.9,{y:770,x:530,bg:ORANGE,size:24,key:'tump3'});}
});
// 7 microSD
scene(32.0,(lt,t)=>{warmBg();const u=eout(prog(lt,.2,.8));
  ctx.save();ctx.translate(W/2,760);ctx.scale(lerp(.4,1,back(u)),lerp(.4,1,back(u)));ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=40;ctx.fillStyle=lg(-140,0,140,0,['#1a1c20','#34373d','#1a1c20']);
  ctx.beginPath();ctx.moveTo(-140,-190);ctx.lineTo(60,-190);ctx.lineTo(140,-110);ctx.lineTo(140,190);ctx.lineTo(-140,190);ctx.closePath();ctx.fill();ctx.shadowColor='transparent';
  ctx.fillStyle='#d4a64a';for(let i=0;i<8;i++)ctx.fillRect(-120+i*30,-170,18,50);ctx.fillStyle='#fff';ctx.font='800 64px P';ctx.textAlign='center';ctx.fillText('micro',0,40);ctx.fillStyle=ORANGE;ctx.fillText('SD',0,110);ctx.restore();
  const n=Math.round(10000*eout(prog(lt,1.4,3.0)));
  for(let i=0;i<24;i++){const ph=((t*.7+i/24)%1);if(lt<1.4)break;ctx.save();ctx.globalAlpha=Math.sin(ph*Math.PI);icon('note',W/2+Math.cos(i*2.4)*(320-ph*260),760+Math.sin(i*2.4)*(420-ph*340),.6,'#ffd39a');ctx.restore();}
  badge('128 GB',t,32.96,{y:400,size:50});
  badge('+'+fmt(n)+' canciones',t,33.6,{y:1150,size:42,bg:ORANGE,key:'songs'});chip('en MP3',t,35.82,{y:1235,bg:'rgba(0,0,0,.5)',size:24});
});
// 8 lossless + DAC
scene(36.6,(lt,t)=>{spotBg('#1c2430','#080b10');
  chip('Comprimido',t,37.2,{y:420,x:200,bg:'#555b63',size:26});wave(80,640,520,70,'#8a9096',t,{steps:3,lw:5});
  const fu=prog(lt,1.8,2.3);if(fu>0){ctx.save();ctx.globalAlpha=fu;wave(80,640,760,90,ORANGE,t,{lw:7});ctx.restore();chip('FLAC · WAV',t,38.45,{y:640,x:220,bg:ORANGE,size:30});chip('Sin pérdida',t,40.1,{y:640,x:500,bg:GREEN,size:26});}
  const du=prog(lt,4.7,5.1);if(du>0){ctx.save();ctx.translate(W/2,1030);ctx.scale(back(du),back(du));ctx.fillStyle='#1a1c20';ctx.beginPath();rrp(-90,-90,180,180,18);ctx.fill();ctx.strokeStyle='#d4a64a';ctx.lineWidth=6;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*22,-90);ctx.lineTo(i*22,-112);ctx.moveTo(i*22,90);ctx.lineTo(i*22,112);ctx.moveTo(-90,i*22);ctx.lineTo(-112,i*22);ctx.moveTo(90,i*22);ctx.lineTo(112,i*22);ctx.stroke();}
    ctx.fillStyle='#fff';ctx.font='800 40px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('DAC',0,-12);ctx.fillStyle=ORANGE;ctx.font='700 24px P';ctx.fillText('Hi-Fi',0,28);ctx.restore();}
});
// 9 wired headphones
scene(42.55,(lt,t)=>{warmBg();player(220,820,.75,true,t,{glow:1});headphones(500,560,1.15);
  ctx.save();ctx.strokeStyle='#e9ecef';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(220,610);ctx.bezierCurveTo(220,420,380,700,420,640);ctx.moveTo(420,640);ctx.lineTo(395,645);ctx.moveTo(420,640);ctx.bezierCurveTo(470,700,600,700,615,640);ctx.stroke();ctx.restore();
  if(lt>1.2){ctx.save();ctx.globalAlpha=prog(lt,1.2,1.6);wave(370,640,900,40,ORANGE,t,{lw:5});wave(370,640,960,25,'#ffd39a',t*1.3,{lw:3});ctx.restore();}
  chip('Máxima calidad: con cable',t,43.32,{y:330,bg:ORANGE,size:28});
});
// 10 bluetooth + FM
scene(46.1,(lt,t)=>{warmBg();player(W/2,900,.7,false,t,{glow:1});
  const b=prog(lt,1.0,1.4);if(b>0){ctx.save();ctx.translate(190,520);ctx.scale(back(b),back(b));ctx.fillStyle='#2a6fd6';ctx.beginPath();ctx.arc(0,0,80,0,7);ctx.fill();icon('bt',0,0,1.5);ctx.restore();chip('Bluetooth',t,47.54,{y:640,x:190,bg:'#2a6fd6'});}
  const f=prog(lt,3.2,3.6);if(f>0){ctx.save();ctx.translate(530,520);ctx.scale(back(f),back(f));ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,60);ctx.lineTo(0,-30);ctx.stroke();
    for(let k=0;k<3;k++){const ph=(t*1.2+k/3)%1;ctx.globalAlpha=1-ph;ctx.beginPath();ctx.arc(0,-30,20+ph*70,-Math.PI*.85,-Math.PI*.15);ctx.stroke();}ctx.restore();chip('Radio FM',t,49.4,{y:640,x:530,bg:'#c96a1e'});}
});
// 11 phone battery intact
scene(50.25,(lt,t)=>{spotBg('#1c2430','#080b10');
  phone(220,760,.8,()=>{ctx.strokeStyle='#fff';ctx.lineWidth=10;ctx.beginPath();rrp(-70,-150,140,260,20);ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(-28,-172,56,16);ctx.fillStyle=GREEN;ctx.beginPath();rrp(-54,-134,108,228,12);ctx.fill();
    ctx.fillStyle='#fff';ctx.font='800 44px P';ctx.textAlign='center';ctx.fillText('100%',0,180);});
  player(530,800,.62,true,t,{glow:1});notes(t,6,8);
  chip('Batería intacta',t,52.42,{y:330,bg:GREEN,size:32});
});
// 12 lifestyle: run + kids
scene(54.7,(lt,t)=>{warmBg();const k=prog(lt,2.9,3.3);
  if(k<1){ctx.save();ctx.globalAlpha=1-k;ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(0,1000,W,280);ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=5;for(let i=0;i<8;i++){const x=((i*140-t*400)%(W+140)+W+140)%(W+140)-70;ctx.beginPath();ctx.moveTo(x,1100);ctx.lineTo(x+70,1100);ctx.stroke();}
    runner(W/2,1000,2.2,t,'#f2e6d8');ctx.restore();chip('Pequeño y liviano',t,54.86,{y:330,bg:ORANGE});chip('Entrenar · Correr',t,56.44,{y:420,bg:'rgba(0,0,0,.5)'});}
  if(k>0){ctx.save();ctx.globalAlpha=k;ctx.fillStyle='#f2e6d8';ctx.beginPath();ctx.arc(W/2,640,110,0,7);ctx.fill();ctx.beginPath();rrp(W/2-150,760,300,420,120);ctx.fill();headphones(W/2,640,1.05,ORANGE);player(W/2+120,960,.38,true,t);notes(t,8,4);ctx.restore();
    chip('Niños: música sin redes',t,58.2,{y:330,bg:GREEN,size:30});}
});
// 13 focused + CTA
scene(60.75,(lt,t)=>{warmBg();
  const c=prog(lt,1.9,2.4);
  pedestal(250,1060,230);pedestal(490,1110,230);player(250,820,.78,false,t,{glow:1});player(490,870,.78,true,t,{glow:1});
  if(c<1){ctx.save();ctx.globalAlpha=1-c;const u=prog(lt,0,.3);ctx.save();ctx.translate(W/2,450);ctx.rotate(-.15);ctx.scale(lerp(2,1,eout(u)),lerp(2,1,eout(u)));ctx.strokeStyle='#999';ctx.lineWidth=8;rr(-200,-52,400,104,14);ctx.stroke();ctx.fillStyle='#999';ctx.font='800 66px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('OBSOLETO',0,5);
    const s2=prog(lt,.7,1.0);ctx.strokeStyle=RED;ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(-220,0);ctx.lineTo(lerp(-220,220,s2),0);ctx.stroke();ctx.restore();ctx.restore();}
  badge('ENFOCADO',t,61.9,{y:450,size:60,bg:ORANGE});
  chip('Escríbenos y llévate el tuyo',t,62.7,{y:1230,bg:'#c96a1e',size:30});
  const f=prog(t,64.9,65.5);if(f>0){ctx.fillStyle=`rgba(0,0,0,${f})`;ctx.fillRect(0,0,W,H);}
});
const END=65.5;
