// ---------- scenes ----------
// crowd
function crowd(t,lt,mode){const cols=7,rows=2;let k=0;
 for(let r=0;r<rows;r++)for(let i=0;i<cols;i++){const px=60+i*100+(r?50:0),py=780+r*-90,s=.55-(r?.08:0);
  const sick=(k*7)%2===0; k++;
  let ha=0;if(mode===1)ha=sick?eo(pr(lt,.6,1.4)):0; if(mode===2)ha=sick?1:0;
  person(px,py,s,'#7fd8f0',ha,t,r?.55:1);}
}
sc(0,3.3,'blue',(t,lt)=>{crowd(t,lt,1);badge('1 de 2',W/2,1020,back(pr(lt,1,1.4)),'#ff4d5e','no lo sabe',50);});
sc(3.3,5.7,'blue',(t,lt)=>{const z=1-.35*eo(pr(lt,0,2));x.save();x.translate(W/2,700);x.scale(z,z);x.translate(-W/2,-700);
  for(let r=0;r<4;r++)for(let i=-3;i<11;i++)person(i*95+(r%2)*47,560+r*120,.45,'#7fd8f0',((i+r)%2)?.8:0,t,.35+r*.2);x.restore();
  const n=Math.round(1400*eo(pr(lt,.8,2.2)));badge(n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.'),W/2,1040,back(pr(lt,.7,1)),'#ff4d5e','millones',60);});
sc(5.7,9.7,'red',(t,lt)=>{const ph=(t*1.3)%1,beat=1+.08*Math.exp(-ph*10)+.04*Math.exp(-Math.max(0,ph-.18)*12)*(ph>.18);
  heart(W/2,660,1.15,beat);
  const n=Math.round(100000*eo(pr(lt,.6,1.6)));badge(n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.'),W/2,960,back(pr(lt,.6,.9)),'#ff6b78','latidos/día',50);
  const l=Math.round(7000*eo(pr(lt,2.2,3.2)));badge(l.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.'),W/2,1080,back(pr(lt,2.1,2.4)),'#ffd34d','litros',50);});
sc(9.7,11.4,'blue',(t,lt)=>{for(let i=0;i<40;i++){const cx=i%5,cy=Math.floor(i/5);const ap=pr(lt,i*.022,i*.022+.25);if(ap<=0)continue;tub(110+cx*125,420+cy*80,.55*back(ap),eo(pr(lt,i*.022+.1,i*.022+.5)));}
  badge('x40',W/2,1120,back(pr(lt,.9,1.2)),'#ffd34d','tinas',60);});
sc(11.4,15.5,'red',(t,lt)=>{const z=1+.06*lt/4;x.save();x.translate(W/2,700);x.scale(z,z);artery(0,0,900,130,0,t,320,'#d9b54a');
  const p=.5+.5*Math.sin(t*8);x.strokeStyle=`rgba(255,220,120,${.5+.5*p})`;x.lineWidth=6;x.fillStyle=x.strokeStyle;
  for(const sg of[-1,1])for(let i=-2;i<=2;i++){const ax=i*130,ay=sg*(60+p*20);x.beginPath();x.moveTo(ax,ay-sg*40);x.lineTo(ax,ay);x.stroke();x.beginPath();x.moveTo(ax-12,ay-sg*8);x.lineTo(ax+12,ay-sg*8);x.lineTo(ax,ay+sg*8);x.fill();}
  x.restore();chip('PRESIÓN',W/2,960,back(pr(lt,3.1,3.4)),'#ffd34d');});
sc(15.5,19.6,'dark',(t,lt)=>{const hi=pr(lt,2.4,3.4);const v=lerp(.3,.78,eio(hi));const sys=Math.round(lerp(120,140,eio(hi))),dia=Math.round(lerp(80,90,eio(hi)));
  gauge(W/2,700,230,v+.01*Math.sin(t*30)*hi,sys,dia,hi>.5?'#ff4d5e':'#3fd18a');
  chip(hi>.5?'PRESIÓN ALTA':'NORMAL',W/2,1030,back(pr(lt,.4,.7)),hi>.5?'#ff4d5e':'#3fd18a','#08121a');});
sc(19.6,22.8,'blue',(t,lt)=>{ // hose
  x.save();x.translate(170,720);const sh=Math.sin(t*40)*4;x.rotate(-.1+sh*.004);
  x.strokeStyle='#2fa860';x.lineWidth=34;x.lineCap='round';x.beginPath();x.moveTo(-200,200);x.bezierCurveTo(-100,150,-60,0,40,0);x.stroke();
  x.fillStyle='#c0c8d0';rr(30,-24,70,48,10);x.fill();
  const R=rnd(9);x.globalCompositeOperation='lighter';for(let i=0;i<120;i++){const life=(R()+t*2.2)%1,ang=(R()-.5)*.25,d=life*620;x.fillStyle=`rgba(120,200,255,${.7*(1-life)})`;x.beginPath();x.arc(100+Math.cos(ang)*d,Math.sin(ang)*d+life*life*60,4+R()*6,0,7);x.fill();}
  x.restore();chip('24 HORAS',W/2,1030,back(pr(lt,2,2.3)),'#ff4d5e','#fff');});
sc(22.8,26.4,'red',(t,lt)=>{const n=eio(pr(lt,0,2.2));x.save();x.translate(W/2,560);artery(0,0,820,110,.55*n,t,220,'#e8c860');x.restore();
  const bt=t*(1.4+1.6*pr(lt,1.8,2.6)),ph=bt%1;heart(W/2,960,.55,1+.1*Math.exp(-ph*10));
  chip('ESFUERZO EXTRA',W/2,1160,back(pr(lt,2,2.3)),'#ff4d5e','#fff');});
sc(26.4,31.0,'red',(t,lt)=>{
  if(lt<3.3){x.save();x.translate(W/2,640);artery(0,0,820,110,.55+.45*eio(pr(lt,.8,1.6)),t,lt>1.6?20:220,'#e8c860');x.restore();
   if(lt>1.4){const f=pr(lt,1.4,1.7);x.fillStyle=`rgba(255,30,40,${.35*(1-f)})`;x.fillRect(0,0,W,H);}
   badge('INFARTO',W/2,960,back(pr(lt,2.7,2.95)),'#ff4d5e','',58);}
  else{const r=eo(pr(lt,3.4,4.0));brain(W/2,660,1.3*back(pr(lt,3.3,3.6)),r);badge('DERRAME',W/2,960,back(pr(lt,3.5,3.8)),'#ff4d5e','cerebral',56);}
});
sc(31.0,35.2,'blue',(t,lt)=>{for(let i=0;i<5;i++){const ok=i===2;const hl=pr(lt,1.4,2);person(120+i*120,760,.62,ok?(hl>0?'#5fe0b0':'#7fd8f0'):'#7fd8f0',ok?0:hl*.9,t,ok?1:1-.4*hl);}
  if(lt>1.4)glowSpot(360,700,200,'#3fd18a',.4*pr(lt,1.4,2));badge('1 de 5',W/2,1060,back(pr(lt,1.4,1.7)),'#3fd18a','controlada',52);});
sc(35.2,38.4,'green',(t,lt)=>{shaker(230,760,1.2*back(pr(lt,0,.4)));spoon(480,800,1.1*back(pr(lt,1.3,1.6)));
  chip('MENOS DE 5 g DE SAL',W/2,1030,back(pr(lt,1.6,1.9)),'#5fe0b0','#06231a');check(560,600,1,true,back(pr(lt,2.2,2.5)));});
sc(38.4,41.6,'green',(t,lt)=>{runner(220,720,1.1*back(pr(lt,0,.3)),t);badge('30',230,1010,back(pr(lt,.3,.6)),'#5fe0b0','min',56);
  monitor(500,700,1.05*back(pr(lt,1.2,1.5)),120,80,t);check(520,960,.8,true,back(pr(lt,2.2,2.5)));});
sc(41.6,45.2,'blue',(t,lt)=>{const fade=1-.85*eio(pr(lt,1.8,3.4));x.save();x.globalAlpha=1;person(W/2,720,1.5,'#7fd8f0',fade,t);x.restore();
  chip('NO DUELE',W/2,1060,back(pr(lt,.9,1.2)),'#ffd34d');});
sc(45.2,50,'dark',(t,lt)=>{heart(W/2,620,.8,1+.06*Math.exp(-((t*1.2)%1)*10));shareIcon(W/2,950,back(pr(lt,.6,1)));
  x.save();x.globalAlpha=pr(lt,2.8,3.4);x.fillStyle='#fff';x.textAlign='center';x.font='800 40px Inter,Arial';x.fillText(CTA_TEXT[0],W/2,1100);x.fillText(CTA_TEXT[1],W/2,1150);x.restore();});

