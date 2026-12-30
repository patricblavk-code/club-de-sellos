// Video 05 — Sal (voz: Esqueleto voz). Tiempos según words.json
function saltPile(px,py,s){if(s<=0)return;x.save();x.translate(px,py);x.scale(s,s);const g=x.createLinearGradient(0,-120,0,20);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#b8c4d0');x.fillStyle=g;
 x.beginPath();x.moveTo(-160,20);x.quadraticCurveTo(-60,-130,0,-125);x.quadraticCurveTo(60,-130,160,20);x.closePath();x.fill();const R=rnd(81);x.fillStyle='rgba(140,155,175,.7)';for(let i=0;i<120;i++){const u=R()*2-1,h=(1-u*u)*120*R();x.fillRect(u*150,10-h,3,3);}x.restore();}
function sausage(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.rotate(-.2);const g=x.createLinearGradient(0,-30,0,30);g.addColorStop(0,'#e06a5a');g.addColorStop(1,'#8a2a20');x.fillStyle=g;rr(-90,-30,180,60,30);x.fill();
 x.fillStyle='rgba(255,230,220,.8)';const R=rnd(91);for(let i=0;i<18;i++){x.beginPath();x.arc(-70+R()*140,-18+R()*36,4,0,7);x.fill();}x.fillStyle='#c8a070';x.beginPath();x.arc(-92,0,8,0,7);x.arc(92,0,8,0,7);x.fill();x.restore();}
function soupPack(px,py,s){x.save();x.translate(px,py);x.scale(s,s);const g=x.createLinearGradient(-60,0,60,0);g.addColorStop(0,'#d08a20');g.addColorStop(.5,'#ffb830');g.addColorStop(1,'#b06a10');x.fillStyle=g;rr(-60,-85,120,170,8);x.fill();
 x.fillStyle='#fff3d0';x.beginPath();x.arc(0,10,36,0,7);x.fill();x.fillStyle='#e0802a';x.beginPath();x.arc(0,10,26,0,7);x.fill();x.fillStyle='#8a4a10';x.fillRect(-60,-85,120,14);x.restore();}
function chipsBag(px,py,s){x.save();x.translate(px,py);x.scale(s,s);const g=x.createLinearGradient(-70,0,70,0);g.addColorStop(0,'#2a5ad0');g.addColorStop(.5,'#5a8aff');g.addColorStop(1,'#1a3a90');x.fillStyle=g;
 x.beginPath();x.moveTo(-70,-90);x.lineTo(70,-90);x.lineTo(60,90);x.lineTo(-60,90);x.closePath();x.fill();x.fillStyle='#c0c8d8';x.fillRect(-72,-100,144,14);x.fillRect(-62,86,124,12);
 x.fillStyle='#ffd34d';for(const [a,b] of[[-20,0],[15,15],[-5,35]]){x.beginPath();x.ellipse(a,b,26,18,a*.03,0,7);x.fill();}x.restore();}
function saltRain(px,py,t,a){x.save();x.globalAlpha=a;x.fillStyle='#fff';const R=rnd(13);for(let i=0;i<30;i++){const ox=(R()-.5)*120,ph=(t*1.2+R())%1;x.fillRect(px+ox,py-80+ph*70,3,3);}x.restore();}
function label(px,py,s,hl){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#fff';rr(-110,-140,220,280,10);x.fill();x.fillStyle='#111';x.font='900 26px Inter,Arial';x.textAlign='left';x.fillText('Información',-95,-105);x.fillText('nutricional',-95,-75);
 x.fillRect(-95,-62,190,6);const rows=['Calorías','Grasas','Azúcares','Sodio'];rows.forEach((r2,i)=>{const yy=-30+i*42;if(i===3&&hl>0){x.fillStyle=`rgba(255,77,94,${.35*hl})`;x.fillRect(-100,yy-26,200,38);}x.fillStyle='#111';x.font='700 22px Inter,Arial';x.fillText(r2,-95,yy);x.textAlign='right';x.fillText(['210','8 g','12 g','980 mg'][i],95,yy);x.textAlign='left';x.fillStyle='#ccc';x.fillRect(-95,yy+8,190,2);});x.restore();}
function herbs(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.strokeStyle='#2f8a40';x.lineWidth=5;x.beginPath();x.moveTo(0,90);x.lineTo(0,-60);x.stroke();
 x.fillStyle='#3fb05a';for(let i=0;i<6;i++){const yy=60-i*26,d=i%2?1:-1;x.save();x.translate(0,yy);x.rotate(d*.7);x.beginPath();x.ellipse(d*24,0,28,12,0,0,7);x.fill();x.restore();}
 x.translate(110,40);x.fillStyle='#ffe040';x.beginPath();x.arc(0,0,55,0,7);x.fill();x.fillStyle='#fff6b0';x.beginPath();x.arc(0,0,44,0,7);x.fill();x.strokeStyle='#ffe040';x.lineWidth=4;for(let i=0;i<8;i++){const a=i/8*7;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*44,Math.sin(a)*44);x.stroke();}x.restore();}
function waterBody(px,py,s,lvl,t){person(px,py,s,'#7fd8f0',0,t);x.save();x.translate(px,py);x.scale(s,s);x.beginPath();x.rect(-100,190-380*lvl,200,380*lvl);x.clip();x.fillStyle='rgba(60,150,255,.45)';
 x.beginPath();x.arc(0,-150,34,0,7);x.fill();rr(-80,-112,160,170,30);x.fill();x.fillRect(-48,50,96,140);x.restore();}

sc(0,4.0,'dark',(t,lt)=>{shaker(200,700,.9*back(pr(lt,0,.3)));saltPile(500,800,1.2*eo(pr(lt,.6,1.8)));badge('x2',W/2,1020,back(pr(lt,1.9,2.2)),'#ff4d5e','de lo que deberíamos',48);});
sc(4.0,8.75,'green',(t,lt)=>{chip('RECOMIENDA LA OMS',W/2,380,back(pr(lt,.2,.5)),'#7fd8f0','#06202a');spoon(W/2+40,700,1.6*back(pr(lt,3.3,3.6)));
 badge('< 5 g',W/2,940,back(pr(lt,1.8,2.1)),'#5fe0b0','al día',60);chip('UNA CUCHARADITA',W/2,1060,back(pr(lt,3.4,3.7)),'#5fe0b0','#06231a');check(560,560,.8,true,back(pr(lt,3.8,4.1)));});
sc(8.75,12.2,'red',(t,lt)=>{const k=eo(pr(lt,1.3,2.4));saltPile(W/2,800,lerp(.6,1.9,k));chip('PROMEDIO MUNDIAL',W/2,380,back(pr(lt,.4,.7)),'#ffd34d');
 badge((lerp(5,10.8,k)).toFixed(1).replace('.',',')+' g',W/2,1000,back(pr(lt,1.3,1.6)),'#ff4d5e','al día',64);});
sc(12.2,16.6,'blue',(t,lt)=>{person(W/2,720,1.3,'#7fd8f0',0,t);const R=rnd(3);x.save();x.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const px=W/2+(R()-.5)*200,py=520+R()*400;glowSpot(px,py,26,'#ffd34d',.6*pr(lt,2.0,2.5)*(.5+.5*Math.sin(t*8+i)));}x.restore();
 chip('UN POCO DE SODIO',W/2,380,back(pr(lt,.8,1.1)),'#ffd34d');chip('NERVIOS',190,1060,back(pr(lt,2.6,2.9)),'#5fe0b0','#06231a');chip('MÚSCULOS',530,1060,back(pr(lt,3.5,3.8)),'#5fe0b0','#06231a');});
sc(16.6,20.7,'blue',(t,lt)=>{waterBody(W/2,720,1.3,eio(pr(lt,1.9,3.6)),t);for(let i=0;i<5;i++){const p2=pr(lt,1.6+i*.3,2.6+i*.3);if(p2>0&&p2<1)drop(lerp(i%2?640:80,W/2,eio(p2)),lerp(400,650,p2),.6);}
 chip('DEMASIADA SAL',W/2,380,back(pr(lt,.6,.9)),'#ff4d5e','#fff');chip('RETIENE AGUA',W/2,1100,back(pr(lt,2.1,2.4)),'#7fd8f0','#06202a');});
sc(20.7,23.8,'red',(t,lt)=>{const k=eio(pr(lt,1.4,2.4));gauge(W/2,680,220,lerp(.4,.8,k)+.01*Math.sin(t*30)*k,Math.round(lerp(120,150,k)),Math.round(lerp(80,95,k)),k>.5?'#ff4d5e':'#3fd18a');
 chip('MÁS AGUA EN LA SANGRE',W/2,380,back(pr(lt,.2,.5)),'#7fd8f0','#06202a');chip('MÁS PRESIÓN',W/2,1030,back(pr(lt,1.5,1.8)),'#ff4d5e','#fff');});
sc(23.8,27.3,'red',(t,lt)=>{const bt=(t*2.4)%1;heart(220,700,.6*back(pr(lt,0,.3)),1+.12*Math.exp(-bt*10));kidney(510,700,1.3*back(pr(lt,2,2.3)));
 if(lt>2.3)glowSpot(510,700,170,'#ff3020',.4*(.6+.4*Math.sin(t*7)));chip('EMPUJA MÁS FUERTE',220,960,back(pr(lt,.6,.9)),'#ff4d5e','#fff');chip('TRABAJAN DE MÁS',510,960,back(pr(lt,2.6,2.9)),'#ff4d5e','#fff');});
sc(27.3,36.75,'dark',(t,lt)=>{if(lt<4.1){shaker(W/2,700,1.3*back(pr(lt,0,.3)));check(W/2,700,1.6,false,back(pr(lt,2.6,2.9)));chip('NO VIENE DEL SALERO',W/2,1000,back(pr(lt,2.7,3)),'#ffd34d');}
 else{const it=[[bread,200,560,1.3,5.3],[sausage,520,560,1.1,6.1],[soupPack,200,880,1.15,7.3],[chipsBag,520,880,1.05,8.5]];
  for(const [f,px,py,s,ta] of it){const k=back(pr(lt,ta-.1,ta+.2));if(k<=0)continue;f(px,py,s*k);saltRain(px,py-30,t,pr(lt,ta+.2,ta+.6));}
  chip('SAL ESCONDIDA',W/2,380,back(pr(lt,4.2,4.5)),'#ff4d5e','#fff');}});
sc(36.75,44.05,'dark',(t,lt)=>{chip('SEGÚN LA OMS',W/2,380,back(pr(lt,.3,.6)),'#7fd8f0','#06202a');
 for(let r=0;r<4;r++)for(let i=-2;i<10;i++){const a=pr(lt,1.2+((i+2)*4+r)*.03,1.6+((i+2)*4+r)*.03);if(a>0)person(i*80+(r%2)*40+40,520+r*110,.38,'#ff6b78',0,t,(.3+r*.15)*a);}
 const n=Math.round(1890000*eo(pr(lt,3.5,5)));badge(fmt(n),W/2,1050,back(pr(lt,3.5,3.8)),'#ff4d5e','',62);chip('MUERTES CADA AÑO',W/2,1150,back(pr(lt,5.6,5.9)),'#ff4d5e','#fff');});
sc(44.05,50.4,'green',(t,lt)=>{spoon(200,600,1*back(pr(lt,1.5,1.8)));label(540,620,.9*back(pr(lt,3.1,3.4)),pr(lt,3.6,4.1));herbs(310,930,.9*back(pr(lt,4.5,4.8)));
 chip('PRUEBA ANTES',200,760,back(pr(lt,1.7,2)),'#5fe0b0','#06231a');chip('LEE EL SODIO',540,800,back(pr(lt,3.5,3.8)),'#5fe0b0','#06231a');chip('HIERBAS Y LIMÓN',W/2,1110,back(pr(lt,5,5.3)),'#5fe0b0','#06231a');});
sc(50.4,55.2,'blue',(t,lt)=>{person(220,720,1.05,'#7fd8f0',0,t);const k=eio(pr(lt,1.8,4.2));gauge(510,700,140,lerp(.4,.82,k),Math.round(lerp(120,155,k)),Math.round(lerp(80,95,k)),k>.5?'#ff4d5e':'#3fd18a');
 chip('NO DUELE',W/2,380,back(pr(lt,.7,1)),'#ffd34d');chip('SUBE EN SILENCIO',W/2,1080,back(pr(lt,2.3,2.6)),'#ff4d5e','#fff');});
sc(55.2,66,'dark',(t,lt)=>{shaker(W/2,620,.9);shareIcon(W/2,920,back(pr(lt,.6,1)));
 x.save();x.globalAlpha=pr(lt,2.6,3.2);x.fillStyle='#fff';x.textAlign='center';x.font='800 40px Inter,Arial';x.fillText(CTA_TEXT[0],W/2,1100);x.fillText(CTA_TEXT[1],W/2,1150);x.restore();});
