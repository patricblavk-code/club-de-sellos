// Video 06 — Salud dental (voz: Esqueleto voz). Tiempos según words.json
// hole 0..1 (tamaño del agujero), nerve 0..1 (dolor), bact 0..1, gum 0..1 (encía inflamada)
function tooth(px,py,s,hole=0,nerve=0,bact=0,gum=0,t=0,alpha=1){x.save();x.translate(px,py);x.scale(s,s);x.globalAlpha*=alpha;
 // encía
 const gg=x.createLinearGradient(0,40,0,200);gg.addColorStop(0,gum>0?`rgb(${lerp(240,230,gum)|0},${lerp(130,60,gum)|0},${lerp(150,70,gum)|0})`:'#f08a9a');gg.addColorStop(1,'#a84a5a');
 x.fillStyle=gg;rr(-200,60,400,150,60);x.fill();if(gum>0)glowSpot(0,80,220,'#ff2030',.4*gum*(.7+.3*Math.sin(t*6)));
 // diente
 const p=new Path2D();p.moveTo(-100,-130);p.bezierCurveTo(-130,-200,-30,-210,0,-170);p.bezierCurveTo(30,-210,130,-200,100,-130);p.bezierCurveTo(95,-40,80,40,70,120);p.bezierCurveTo(60,190,20,190,15,120);p.lineTo(5,40);p.lineTo(-5,40);p.lineTo(-15,120);p.bezierCurveTo(-20,190,-60,190,-70,120);p.bezierCurveTo(-80,40,-95,-40,-100,-130);p.closePath();
 const g=x.createLinearGradient(-100,-200,100,100);g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#eef2f6');g.addColorStop(1,'#c8d0dc');x.fillStyle=g;x.fill(p);x.strokeStyle='rgba(180,190,205,.8)';x.lineWidth=3;x.stroke(p);
 x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(-50,-140,18,34,-.3,0,7);x.fill();
 // nervio
 if(nerve>0){x.save();x.clip(p);x.strokeStyle=`rgba(255,40,50,${nerve})`;x.lineWidth=10;x.shadowColor='#ff2030';x.shadowBlur=20*nerve;x.beginPath();x.moveTo(0,-80);x.lineTo(-40,140);x.moveTo(0,-80);x.lineTo(40,140);x.stroke();x.restore();}
 // caries
 if(hole>0){x.save();x.clip(p);const hr=lerp(8,70,hole);const hg=x.createRadialGradient(30,-150,2,30,-150+hr*.4,hr);hg.addColorStop(0,'#1a0c06');hg.addColorStop(.7,'#4a2a10');hg.addColorStop(1,'rgba(120,80,30,0)');x.fillStyle=hg;
  x.beginPath();x.ellipse(30,-150+hr*.35,hr,hr*1.05,0,0,7);x.fill();x.restore();}
 // bacterias
 if(bact>0){const R=rnd(101);for(let i=0;i<16;i++){const a=R()*Math.PI,d=110+R()*30;const bx=Math.cos(a+Math.PI)*d*.9,by=-140+Math.sin(a+Math.PI)*60+R()*60;const k=cl(bact*16-i);if(k<=0)continue;
  x.save();x.translate(bx+Math.sin(t*4+i)*4,by+Math.cos(t*3+i)*4);x.rotate(R()*3);x.scale(k,k);x.fillStyle='#5fd05a';rr(-14,-7,28,14,7);x.fill();x.fillStyle='#2f8a2a';x.beginPath();x.arc(-4,0,3,0,7);x.arc(5,1,2,0,7);x.fill();x.restore();}}
 x.restore();}
function acidDrops(px,py,t,a){if(a<=0)return;x.save();x.globalAlpha=a;for(let i=0;i<8;i++){const ph=(t*1.1+i/8)%1;x.fillStyle='#d8f040';x.beginPath();const xx=px-80+i*22,yy=py-60+ph*80;x.moveTo(xx,yy-10);x.bezierCurveTo(xx+7,yy,xx+7,yy+8,xx,yy+8);x.bezierCurveTo(xx-7,yy+8,xx-7,yy,xx,yy-10);x.fill();}x.restore();}
function bolt(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#ffd34d';x.shadowColor='#ffd34d';x.shadowBlur=20;x.beginPath();x.moveTo(10,-50);x.lineTo(-25,5);x.lineTo(0,5);x.lineTo(-12,50);x.lineTo(28,-10);x.lineTo(3,-10);x.closePath();x.fill();x.restore();}
function toothbrush(px,py,s,t){x.save();x.translate(px,py);x.scale(s,s);x.rotate(-.35+Math.sin(t*14)*.05);x.fillStyle='#3fa9c9';rr(-160,-14,240,28,14);x.fill();x.fillStyle='#e8eef4';rr(70,-22,100,30,8);x.fill();
 x.fillStyle='#ffffff';for(let i=0;i<8;i++)rr(76+i*12,-56,8,36,3),x.fill();x.fillStyle='#5fe0b0';rr(74,-70,96,18,9);x.fill();x.restore();}
function floss(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#e8eef4';rr(-60,-40,120,80,20);x.fill();x.fillStyle='#3fa9c9';rr(-60,-40,120,26,12);x.fill();x.strokeStyle='#ffffff';x.lineWidth=3;x.beginPath();x.moveTo(40,-30);x.bezierCurveTo(100,-120,160,-60,120,-160);x.stroke();x.restore();}
function link(x1,y1,x2,y2,k){if(k<=0)return;x.save();x.strokeStyle='rgba(255,77,94,.8)';x.lineWidth=6;x.setLineDash([14,12]);x.lineDashOffset=-NOW*40;x.beginPath();x.moveTo(x1,y1);x.lineTo(lerp(x1,x2,k),lerp(y1,y2,k));x.stroke();x.restore();}

sc(0,3.95,'blue',(t,lt)=>{const on=pr(lt,.9,1.3);for(let i=0;i<10;i++){const px=120+(i%5)*120,py=560+Math.floor(i/5)*300;const hit=i%2===0;person(px,py,.5,hit&&on>0?'#ff6b78':'#7fd8f0',0,t,1);
  if(hit&&on>0){glowSpot(px,py-75,40,'#ff3040',.8*on);}}badge('1 de 2',W/2,1150,back(pr(lt,1,1.3)),'#ff4d5e','personas',56);});
sc(3.95,6.4,'blue',(t,lt)=>{const z=1-.35*eo(pr(lt,0,1.8));x.save();x.translate(W/2,700);x.scale(z,z);x.translate(-W/2,-700);
 for(let r=0;r<4;r++)for(let i=-3;i<11;i++){const hit=(i+r)%2===0;person(i*95+(r%2)*47,560+r*120,.45,hit?'#ff6b78':'#7fd8f0',0,t,.35+r*.2);}x.restore();
 const n=Math.round(3500*eo(pr(lt,.3,1.2)));badge(fmt(n),W/2,1040,back(pr(lt,.3,.6)),'#ff4d5e','millones',62);});
sc(6.4,12.3,'dark',(t,lt)=>{tooth(W/2,700,1.2*back(pr(lt,0,.3)),eo(pr(lt,.3,1.5))*.6,0,0,0,t);chip('CARIES SIN TRATAR',W/2,380,back(pr(lt,.2,.5)),'#ffd34d');chip('LO MÁS COMÚN DEL PLANETA',W/2,1010,back(pr(lt,2.2,2.5)),'#ff4d5e','#fff');
 const n=Math.round(2500*eo(pr(lt,3.9,4.7)));badge(fmt(n),W/2,1110,back(pr(lt,3.9,4.2)),'#ff4d5e','millones',56);});
sc(12.3,15.65,'dark',(t,lt)=>{tooth(W/2,680,1.4,0,0,eio(pr(lt,.6,2.6)),0,t);chip('PLACA = BACTERIAS',W/2,1040,back(pr(lt,1,1.3)),'#5fe0b0','#06231a');});
sc(15.65,18.95,'dark',(t,lt)=>{tooth(W/2,720,1.3,0,0,1,0,t);for(let i=0;i<6;i++){const p2=pr(lt,.5+i*.12,1.2+i*.12);if(p2>0&&p2<1)cube(W/2-100+i*40,lerp(300,500,eio(p2)),1.3,i+t,1-p2);}
 acidDrops(W/2,520,t,pr(lt,2.3,2.7));chip('ÁCIDO',W/2,1060,back(pr(lt,2.6,2.9)),'#d8f040','#1a2000');});
sc(18.95,22.65,'red',(t,lt)=>{tooth(W/2,700,1.4,lerp(.1,.75,eio(pr(lt,.6,2.6))),0,.6,0,t);acidDrops(W/2+40,470,t,.6);chip('ESMALTE = ESCUDO',W/2,1060,back(pr(lt,2,2.3)),'#ffffff','#2a1a20');});
sc(22.65,26.35,'red',(t,lt)=>{const fall=eio(pr(lt,2.6,3.6));const nv=pr(lt,.8,1.2);tooth(W/2,700+fall*180,1.4,.95,nv*(.6+.4*Math.sin(t*12)),.3,0,t,1-fall*.7);
 if(lt>1.4&&lt<2.8){bolt(180,560,1.2*back(pr(lt,1.4,1.6)));bolt(540,520,1*back(pr(lt,1.5,1.7)));}chip('LLEGA AL NERVIO',W/2,380,back(pr(lt,.9,1.2)),'#ff4d5e','#fff');chip('SE PUEDE PERDER',W/2,1100,back(pr(lt,2.7,3)),'#ff4d5e','#fff');});
sc(26.35,31.15,'red',(t,lt)=>{tooth(W/2,640,1.25,0,0,.5,eio(pr(lt,.4,1.4)),t);chip('ENCÍAS',W/2,380,back(pr(lt,.4,.7)),'#ff4d5e','#fff');
 const n=Math.round(1000*eo(pr(lt,2.1,2.8)));badge('+'+fmt(n),W/2,1000,back(pr(lt,2.1,2.4)),'#ff4d5e','millones',56);chip('PERIODONTITIS GRAVE',W/2,1110,back(pr(lt,3.4,3.7)),'#ff4d5e','#fff');});
sc(31.15,37.15,'dark',(t,lt)=>{tooth(W/2,470,.8,0,0,.3,1,t);heart(190,960,.45*back(pr(lt,4.1,4.4)),1+.06*Math.exp(-((t*1.3)%1)*10));glucometer(540,960,.8*back(pr(lt,4.9,5.2)),180);
 link(W/2-40,600,210,880,eio(pr(lt,4.1,4.7)));link(W/2+40,600,520,860,eio(pr(lt,4.9,5.5)));chip('NO SE QUEDA EN LA BOCA',W/2,1160,back(pr(lt,1,1.3)),'#ff4d5e','#fff');});
sc(37.15,43.95,'green',(t,lt)=>{toothbrush(260,560,1*back(pr(lt,1.3,1.6)),t);floss(520,620,1*back(pr(lt,3.8,4.1)));cube(W/2,900,2.6*back(pr(lt,4.9,5.2)),0,1);check(W/2,900,1.2,false,back(pr(lt,5.3,5.6)));
 chip('2 VECES AL DÍA CON FLÚOR',W/2,380,back(pr(lt,1.8,2.1)),'#5fe0b0','#06231a');chip('HILO DENTAL',520,740,back(pr(lt,4,4.3)),'#5fe0b0','#06231a');chip('MENOS AZÚCAR ENTRE COMIDAS',W/2,1080,back(pr(lt,5.4,5.7)),'#5fe0b0','#06231a');});
sc(43.95,46.8,'blue',(t,lt)=>{tooth(W/2,680,1.4,eio(pr(lt,.3,2.6))*.7,0,0,0,t);chip('NO AVISA',W/2,380,back(pr(lt,.8,1.1)),'#ffd34d');chip('AVANZA EN SILENCIO',W/2,1060,back(pr(lt,1.6,1.9)),'#ffd34d');});
sc(46.8,60,'dark',(t,lt)=>{tooth(W/2,600,.85,0,0,0,0,t);shareIcon(W/2,920,back(pr(lt,.6,1)));
 x.save();x.globalAlpha=pr(lt,2.6,3.2);x.fillStyle='#fff';x.textAlign='center';x.font='800 40px Inter,Arial';x.fillText(CTA_TEXT[0],W/2,1100);x.fillText(CTA_TEXT[1],W/2,1150);x.restore();});
