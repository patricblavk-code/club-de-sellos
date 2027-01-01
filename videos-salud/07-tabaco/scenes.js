// Video 07 — Tabaco (voz: Esqueleto voz). Tiempos según words.json
function smoke(px,py,t,a,spread=1,n=14,col='200,200,210'){if(a<=0)return;x.save();for(let i=0;i<n;i++){const ph=(t*.35+i/n)%1;const xx=px+Math.sin(ph*6+i)*30*spread*ph,yy=py-ph*260*spread,r=14+ph*60*spread;
 const g=x.createRadialGradient(xx,yy,0,xx,yy,r);g.addColorStop(0,`rgba(${col},${.35*a*(1-ph)})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.beginPath();x.arc(xx,yy,r,0,7);x.fill();}x.restore();}
function cigarette(px,py,s,t,rot=-.15,broken=0){x.save();x.translate(px,py);x.rotate(rot);x.scale(s,s);
 if(broken>0){x.save();x.translate(-20,0);x.rotate(-.35*broken);x.translate(20,0);}
 x.fillStyle='#d88a3a';rr(-160,-18,70,36,6);x.fill();x.fillStyle='rgba(120,60,20,.5)';for(let i=0;i<6;i++){x.beginPath();x.arc(-150+i*11,-6+(i%2)*10,3,0,7);x.fill();}
 x.fillStyle='#f4f4f0';x.fillRect(-90,-18,70,36);if(broken>0){x.restore();x.save();x.translate(20,0);x.rotate(.35*broken);x.translate(-20,0);}
 x.fillStyle='#f4f4f0';x.fillRect(-20,-18,150,36);x.fillStyle='#666';x.fillRect(130,-18,12,36);
 if(!broken){const gl=.7+.3*Math.sin(t*9);x.fillStyle=`rgba(255,${90+60*gl|0},30,1)`;x.fillRect(138,-16,10,32);glowSpot(148,0,40,'#ff6020',.6*gl);}
 if(broken>0)x.restore();x.restore();if(!broken)smoke(px+150*s*Math.cos(rot),py+150*s*Math.sin(rot)-10,t,1,s);}
function lungs(px,py,s,tar=0,dark=0,t=0,breath=0){x.save();x.translate(px,py);const b=1+.04*Math.sin(t*2)*breath;x.scale(s*b,s*b);
 x.fillStyle='#e8c0c8';rr(-14,-190,28,110,10);x.fill();x.strokeStyle='#e8c0c8';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(0,-90);x.lineTo(-60,-40);x.moveTo(0,-90);x.lineTo(60,-40);x.stroke();
 for(const d of[-1,1]){const p=new Path2D();p.moveTo(d*20,-110);p.bezierCurveTo(d*120,-160,d*190,-40,d*180,80);p.bezierCurveTo(d*175,150,d*90,170,d*40,130);p.bezierCurveTo(d*20,100,d*25,0,d*20,-110);p.closePath();
  const c0=[240,130,150],c1=[70,60,65];const mix=(i)=>Math.round(lerp(c0[i],c1[i],dark));const g=x.createRadialGradient(d*80,-40,10,d*90,20,200);g.addColorStop(0,`rgb(${mix(0)+15},${mix(1)+30},${mix(2)+30})`);g.addColorStop(1,`rgb(${mix(0)-60},${mix(1)-40},${mix(2)-40})`);
  x.fillStyle=g;x.fill(p);x.save();x.clip(p);if(tar>0){const R=rnd(d>0?121:131);for(let i=0;i<40;i++){if(R()>tar)continue;x.fillStyle=`rgba(40,25,15,${.5+.3*R()})`;x.beginPath();x.arc(d*(30+R()*150),-120+R()*270,6+R()*16,0,7);x.fill();}}
  x.strokeStyle=`rgba(255,220,225,${.35*(1-dark)})`;x.lineWidth=3;for(let i=0;i<5;i++){x.beginPath();x.moveTo(d*40,-40+i*10);x.quadraticCurveTo(d*100,-60+i*40,d*150,-20+i*45);x.stroke();}x.restore();
  x.strokeStyle='rgba(255,200,210,.3)';x.lineWidth=3;x.stroke(p);}
 x.restore();}
function molecule(px,py,s,t,col){x.save();x.translate(px,py);x.rotate(t*.6);x.scale(s,s);x.strokeStyle=col;x.lineWidth=5;const pts=[[0,0],[40,-20],[40,25],[-40,15],[-30,-30]];for(let i=1;i<pts.length;i++){x.beginPath();x.moveTo(0,0);x.lineTo(pts[i][0],pts[i][1]);x.stroke();}
 x.fillStyle=col;for(const [a,b] of pts){x.beginPath();x.arc(a,b,a===0&&b===0?16:11,0,7);x.fill();}x.restore();}
function noSmoke(px,py,s,t){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#fff';x.beginPath();x.arc(0,0,90,0,7);x.fill();x.restore();cigarette(px-10*s,py,.5*s,t,0);x.save();x.translate(px,py);x.scale(s,s);x.strokeStyle='#ff3040';x.lineWidth=16;x.beginPath();x.arc(0,0,82,0,7);x.stroke();x.beginPath();x.moveTo(-58,-58);x.lineTo(58,58);x.stroke();x.restore();}
function hand(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#e8b090';rr(-50,-20,100,90,26);x.fill();for(let i=0;i<4;i++){rr(-48+i*25,-90+Math.abs(i-1.5)*10,22,80,11);x.fill();}rr(40,-10,60,24,12);x.fill();x.restore();}

sc(0,3.35,'dark',(t,lt)=>{cigarette(W/2-40,680,1.5*back(pr(lt,0,.3)),t);const n=Math.round(8*eo(pr(lt,1.4,2.2)));badge('+'+n,W/2,1000,back(pr(lt,1.4,1.7)),'#ff4d5e','millones',64);chip('MUERTES CADA AÑO',W/2,1110,back(pr(lt,2.6,2.9)),'#ff4d5e','#fff');});
sc(3.35,7.05,'blue',(t,lt)=>{person(200,720,1,'#8a96a6',0,t);cigarette(265,650,.35,t,-.4);person(520,720,1,'#7fd8f0',0,t);smoke(420,760,t,pr(lt,1.5,2.5),1.6,16);
 badge('1,3',W/2,1020,back(pr(lt,.2,.5)),'#ff4d5e','millones',60);chip('NI SIQUIERA FUMAN',W/2,1120,back(pr(lt,1.2,1.5)),'#ffd34d');chip('HUMO AJENO',520,420,back(pr(lt,2.3,2.6)),'#7fd8f0','#06202a');});
sc(7.05,10.2,'blue',(t,lt)=>{const on=pr(lt,.7,1.1);for(let i=0;i<5;i++){const hit=i===2;person(120+i*120,740,.62,hit&&on>0?'#8a96a6':'#7fd8f0',0,t,1);if(hit&&on>0){cigarette(120+i*120+40,680,.22*on,t,-.4);}}
 badge('1 de 5',W/2,1040,back(pr(lt,.8,1.1)),'#ffd34d','adultos',56);});
sc(10.2,13.1,'dark',(t,lt)=>{cigarette(W/2-40,780,1.3,t);const cols=['#ff4d5e','#ffd34d','#5fe0b0','#a080ff','#7fd8f0','#ff9040'];for(let i=0;i<6;i++){const a=back(pr(lt,.5+i*.15,.8+i*.15));if(a<=0)continue;molecule(140+(i%3)*220,440+Math.floor(i/3)*150+Math.sin(t+i)*8,.9*a,t+i,cols[i]);}
 chip('MILES DE QUÍMICOS',W/2,1010,back(pr(lt,1.4,1.7)),'#ff4d5e','#fff');});
sc(13.1,16.65,'red',(t,lt)=>{const tar=eio(pr(lt,1.6,3.2));lungs(W/2,720,1.25,tar,tar*.25,t,1);smoke(W/2,420,t,1-pr(lt,2,3),.9,10,'170,170,180');chip('ALQUITRÁN',W/2,1060,back(pr(lt,2.8,3.1)),'#ffd34d');});
sc(16.65,20.95,'red',(t,lt)=>{x.save();x.translate(W/2,540);artery(0,0,820,100,.5*eio(pr(lt,.2,1)),t,240,'#8a6a40');x.restore();const bt=(t*2.6)%1;heart(W/2,930,.5*back(pr(lt,1.2,1.5)),1+.12*Math.exp(-bt*10));
 chip('SE CIERRAN',W/2,380,back(pr(lt,.6,.9)),'#ff4d5e','#fff');chip('MENOS OXÍGENO',W/2,1160,back(pr(lt,3,3.3)),'#7fd8f0','#06202a');});
sc(20.95,27.25,'dark',(t,lt)=>{const d=eio(pr(lt,1.2,2.8));lungs(W/2,640,1.15,1,.3+.6*d,t,1-d);
 chip('CÁNCER',W/2,960,back(pr(lt,4.4,4.7)),'#ff4d5e','#fff');chip('INFARTOS',W/2,1040,back(pr(lt,4.9,5.2)),'#ff4d5e','#fff');chip('DERRAMES',W/2,1120,back(pr(lt,5.4,5.7)),'#ff4d5e','#fff');});
sc(27.25,36.05,'green',(t,lt)=>{const r=eio(pr(lt,1.5,8));lungs(W/2,580,1,1-r,.9*(1-r),t,1);glowSpot(W/2,580,300,'#3fd18a',.35*r);chip('TU CUERPO SE RECUPERA',W/2,380,back(pr(lt,1.6,1.9)),'#5fe0b0','#06231a');
 badge('20 min',165,920,back(pr(lt,4.4,4.7)),'#5fe0b0','',44);chip('BAJA EL PULSO',480,920,back(pr(lt,5.2,5.5)),'#5fe0b0','#06231a');badge('1 año',165,1050,back(pr(lt,6.4,6.7)),'#5fe0b0','',44);chip('½ RIESGO DE INFARTO',480,1050,back(pr(lt,7.9,8.2)),'#5fe0b0','#06231a');});
sc(36.05,41.15,'green',(t,lt)=>{hand(190,600,1*back(pr(lt,1.2,1.5)));chip('PIDE AYUDA',190,730,back(pr(lt,1.4,1.7)),'#5fe0b0','#06231a');smoke(520,700,t,back(pr(lt,2.6,2.9)),.8,10);check(520,600,1,false,back(pr(lt,2.8,3.1)));chip('ALÉJATE DEL HUMO',520,730,back(pr(lt,2.9,3.2)),'#5fe0b0','#06231a');
 noSmoke(230,960,.9*back(pr(lt,3.8,4.1)),t);person(520,980,.55,'#7fd8f0',0,t);chip('NO CERCA DE LOS NIÑOS',W/2,1160,back(pr(lt,4.2,4.5)),'#5fe0b0','#06231a');});
sc(41.15,44.75,'blue',(t,lt)=>{person(W/2,720,1.5,'#7fd8f0',0,t);const f=1-.85*eio(pr(lt,1.8,3.2));glowSpot(W/2-10,610,140,'#ff9aa8',.6*f);x.save();x.globalAlpha=f;lungs(W/2-8,620,.32,0,0,t,1);x.restore();
 chip('NO AVISA',W/2,380,back(pr(lt,.9,1.2)),'#ffd34d');chip('TE APAGA EN SILENCIO',W/2,1100,back(pr(lt,2,2.3)),'#ffd34d');});
sc(44.75,58,'dark',(t,lt)=>{cigarette(W/2-20,620,1.1,t,-.1,eo(pr(lt,.2,.8)));shareIcon(W/2,920,back(pr(lt,.6,1)));
 x.save();x.globalAlpha=pr(lt,2.6,3.2);x.fillStyle='#fff';x.textAlign='center';x.font='800 40px Inter,Arial';x.fillText(CTA_TEXT[0],W/2,1100);x.fillText(CTA_TEXT[1],W/2,1150);x.restore();});
