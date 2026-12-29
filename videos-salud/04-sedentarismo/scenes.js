// Video 04 — Sedentarismo (voz: Esqueleto voz). Tiempos según words.json
function arm(px,py,s,str=1){x.save();x.translate(px,py);x.scale(s,s);const g=x.createLinearGradient(-80,-80,80,80);g.addColorStop(0,'#f0b890');g.addColorStop(1,'#b87050');x.fillStyle=g;
 x.beginPath();x.moveTo(-110,60);x.lineTo(-20,60);x.bezierCurveTo(30,60,60,40,70,0);x.lineTo(80,-70);x.bezierCurveTo(85,-95,55,-100,45,-80);x.lineTo(30,-30);
 const b=40*str;x.bezierCurveTo(10,-30-b,-60,-30-b,-70,-10);x.lineTo(-110,10);x.closePath();x.fill();
 x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(-30,-20-b*.5,30,10+b*.3,0,0,7);x.fill();x.restore();}
function bone(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#f4ecd8';rr(-80,-16,160,32,16);x.fill();for(const [a,b] of[[-80,-18],[-80,18],[80,-18],[80,18]]){x.beginPath();x.arc(a,b,24,0,7);x.fill();}
 x.fillStyle='rgba(180,160,120,.35)';rr(-70,4,140,8,4);x.fill();x.restore();}
function sofa(px,py,s,dim=0){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#7a4a9a';rr(-180,-90,360,110,30);x.fill();x.fillStyle='#8e5ab0';rr(-200,0,400,80,26);x.fill();rr(-220,-40,60,130,26);x.fill();rr(160,-40,60,130,26);x.fill();
 x.fillStyle='#4a2a5a';x.fillRect(-180,80,20,30);x.fillRect(160,80,20,30);
 // seated person
 x.globalAlpha=1-.5*dim;x.strokeStyle='#7fd8f0';x.fillStyle='rgba(127,216,240,.2)';x.lineWidth=6;x.shadowColor='#7fd8f0';x.shadowBlur=14;
 x.beginPath();x.arc(0,-150,32,0,7);x.fill();x.stroke();rr(-45,-112,90,120,30);x.fill();x.stroke();x.beginPath();x.moveTo(-30,10);x.lineTo(-30,40);x.lineTo(60,40);x.lineTo(60,110);x.moveTo(30,10);x.lineTo(30,30);x.lineTo(110,30);x.lineTo(110,110);x.stroke();
 x.shadowBlur=0;x.fillStyle='#1a2230';rr(60,-80,70,44,6);x.fill();x.fillStyle=`rgba(120,200,255,${.8-dim*.5})`;rr(64,-76,62,36,4);x.fill();x.restore();}
function dumbbell(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#5a6a7a';rr(-70,-8,140,16,6);x.fill();x.fillStyle='#2a3440';for(const d of[-1,1]){rr(d*70-(d>0?0:30),-44,30,88,8);x.fill();rr(d*100-(d>0?0:20),-30,20,60,6);x.fill();}x.restore();}
function calendar(px,py,s,fill){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#f4f7fa';rr(-250,-110,500,220,20);x.fill();x.fillStyle='#ff4d5e';rr(-250,-110,500,50,20);x.fill();x.fillRect(-250,-80,500,20);
 const d=['L','M','M','J','V','S','D'];x.textAlign='center';x.textBaseline='middle';for(let i=0;i<7;i++){const cx=-210+i*70;x.fillStyle='#fff';x.font='800 24px Inter,Arial';x.fillText(d[i],cx,-85);
  const on=i<5?cl(fill*5-i):0;x.fillStyle='#e2e8ee';x.beginPath();x.arc(cx,10,28,0,7);x.fill();if(on>0){x.fillStyle='#3fd18a';x.beginPath();x.moveTo(cx,10);x.arc(cx,10,28,-Math.PI/2,-Math.PI/2+on*Math.PI*2);x.closePath();x.fill();}
  if(i<5){x.fillStyle='#4a5a6a';x.font='700 18px Inter,Arial';x.fillText('30\'',cx,62);}}x.restore();}
function stairs(px,py,s,t){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#d8e0e8';for(let i=0;i<5;i++){x.fillRect(-120+i*48,60-i*40,48+(4-i)*0,40+i*40);}
 x.fillStyle='#a8b4c0';for(let i=0;i<5;i++)x.fillRect(-120+i*48,60-i*40,48,6);
 x.strokeStyle='#5fe0b0';x.lineWidth=8;x.lineCap='round';x.beginPath();x.moveTo(-120,20);x.lineTo(110,-170);x.stroke();x.fillStyle='#5fe0b0';x.beginPath();x.moveTo(130,-186);x.lineTo(90,-180);x.lineTo(118,-150);x.closePath();x.fill();x.restore();}
function clock(px,py,s,t){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#f4f7fa';x.beginPath();x.arc(0,0,80,0,7);x.fill();x.strokeStyle='#2a3440';x.lineWidth=6;x.stroke();
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=4;x.beginPath();x.moveTo(Math.cos(a)*64,Math.sin(a)*64);x.lineTo(Math.cos(a)*72,Math.sin(a)*72);x.stroke();}
 const m=t*2;x.lineCap='round';x.lineWidth=6;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(m-Math.PI/2)*56,Math.sin(m-Math.PI/2)*56);x.stroke();x.lineWidth=8;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(m/12-Math.PI/2)*36,Math.sin(m/12-Math.PI/2)*36);x.stroke();x.restore();}
function bar(px,py,w,v,col,lab){x.save();x.fillStyle='rgba(255,255,255,.12)';rr(px-w/2,py-22,w,44,22);x.fill();x.fillStyle=col;rr(px-w/2,py-22,Math.max(44,w*v/.5),44,22);x.fill();x.fillStyle='#fff';x.font='800 26px Inter,Arial';x.textAlign='left';x.textBaseline='middle';x.fillText(lab,px-w/2,py-50);x.restore();}

sc(0,3.85,'blue',(t,lt)=>{const on=pr(lt,.9,1.4);for(let i=0;i<9;i++){const px=170+(i%3)*190,py=500+Math.floor(i/3)*220;const lazy=i%3===1&&i!==4||i===3;const L=[1,3,8].includes(i);person(px,py,.48,L&&on>0?'#8a96a6':'#7fd8f0',0,t,L?1-.5*on:1);}
 badge('1 de 3',W/2,1150,back(pr(lt,1,1.3)),'#ffd34d','adultos',56);});
sc(3.85,6.4,'blue',(t,lt)=>{const z=1-.35*eo(pr(lt,0,1.8));x.save();x.translate(W/2,700);x.scale(z,z);x.translate(-W/2,-700);
 for(let r=0;r<4;r++)for(let i=-3;i<11;i++){const L=((i+9)*2+r)%3===0;person(i*95+(r%2)*47,560+r*120,.45,L?'#8a96a6':'#7fd8f0',0,t,(.35+r*.2)*(L?.6:1));}x.restore();
 const n=Math.round(1800*eo(pr(lt,.3,1.2)));badge(fmt(n),W/2,1040,back(pr(lt,.3,.6)),'#ffd34d','millones',62);});
sc(6.4,8.2,'green',(t,lt)=>{runner(W/2,720,1.6*back(pr(lt,0,.3)),t);chip('HECHO PARA MOVERSE',W/2,1040,back(pr(lt,.6,.9)),'#5fe0b0','#06231a');});
sc(8.2,14.9,'green',(t,lt)=>{const a1=back(pr(lt,1.1,1.4)),a2=back(pr(lt,3.3,3.6)),a3=back(pr(lt,5,5.3));
 if(a1>0){arm(220,520,1.1*a1,1);for(let i=0;i<4;i++){const p2=pr(lt,1.6+i*.2,2.4+i*.2);if(p2>0&&p2<1)cube(lerp(430,240,eio(p2)),lerp(420,500,p2),1.3,i,1-p2);}chip('MÚSCULOS',220,660,a1,'#5fe0b0','#06231a');}
 if(a2>0){heart(520,560,.48*a2,1+.08*Math.exp(-((t*1.3)%1)*10));chip('CORAZÓN',520,700,a2,'#5fe0b0','#06231a');}
 if(a3>0){bone(W/2,930,1.2*a3);chip('HUESOS',W/2,1040,a3,'#5fe0b0','#06231a');}});
sc(14.9,17.65,'dark',(t,lt)=>{const dim=eio(pr(lt,1.6,2.6));sofa(W/2,760,1.3*back(pr(lt,0,.3)),dim);x.fillStyle=`rgba(0,0,0,${dim*.45})`;x.fillRect(0,0,W,H);chip('TODO SE APAGA',W/2,1060,back(pr(lt,2.2,2.5)),'#ff4d5e','#fff');});
sc(17.65,22.6,'red',(t,lt)=>{const c1=pr(lt,.4,1.4);for(let i=0;i<Math.round(12*c1);i++)cube(136+(i%4)*36,560-Math.floor(i/4)*30+(i%2)*4,1.2,0,1);if(c1>0)chip('AZÚCAR ALTO',190,640,back(pr(lt,.4,.7)),'#ffd34d');
 const a2=pr(lt,1.9,2.6);if(a2>0){arm(520,520,.9*back(pr(lt,1.9,2.2)),1-.85*eio(a2));chip('MÚSCULO DÉBIL',520,640,back(pr(lt,2,2.3)),'#ff4d5e','#fff');}
 const a3=pr(lt,3.5,4.3);if(a3>0){heart(W/2-100,940,.42*back(pr(lt,3.5,3.8)),1+.03*Math.exp(-((t*.8)%1)*10),'#b06070','#3a0a14');battery(W/2+130,940,1.4,1-.8*eio(a3));}});
sc(22.6,28.0,'dark',(t,lt)=>{chip('SEGÚN LA OMS',W/2,400,back(pr(lt,.4,.7)),'#7fd8f0','#06202a');people(t,5,5,120,760,120,0,.62,i=>i===2?{col:'#ff6b78',h:.0,a:1}:{col:'#7fd8f0',h:0,a:.7});
 const g=pr(lt,3.1,3.8);if(g>0)glowSpot(360,700,200,'#ff2030',.5*g);badge('+20 a 30 %',W/2,1040,back(pr(lt,3.1,3.4)),'#ff4d5e','',60);chip('MÁS RIESGO DE MORIR',W/2,1140,back(pr(lt,4.5,4.8)),'#ff4d5e','#fff');});
sc(28.0,33.5,'dark',(t,lt)=>{chip('AÑO 2030',W/2,400,back(pr(lt,1.8,2.1)),'#ffd34d');const k=eio(pr(lt,3.2,4.2));
 bar(W/2,640,560,.31,'#ffd34d','2022');bar(W/2,800,560,lerp(.31,.35,k),'#ff4d5e','2030');badge(Math.round(lerp(31,35,k))+' %',W/2,1020,back(pr(lt,3.2,3.5)),'#ff4d5e','de los adultos',56);});
sc(33.5,41.5,'green',(t,lt)=>{if(lt<2.9){dumbbell(W/2,640,1.8*back(pr(lt,1.2,1.5)));check(W/2,640,1.8,false,back(pr(lt,1.9,2.2)));chip('SIN GIMNASIO',W/2,860,back(pr(lt,2,2.3)),'#5fe0b0','#06231a');}
 else{badge('150 min',W/2,480,back(pr(lt,3,3.3)),'#5fe0b0','a la semana',58);calendar(W/2,760,1.15*back(pr(lt,3.1,3.4)),eio(pr(lt,5.6,7.2)));chip('30 MIN × 5 DÍAS',W/2,1010,back(pr(lt,6.6,6.9)),'#5fe0b0','#06231a');}});
sc(41.5,47.1,'green',(t,lt)=>{runner(180,560,.75*back(pr(lt,1.2,1.5)),t);stairs(540,620,.9*back(pr(lt,2.5,2.8)),t);clock(W/2,920,1.1*back(pr(lt,3.8,4.1)),t);
 chip('CAMINA',180,720,back(pr(lt,1.3,1.6)),'#5fe0b0','#06231a');chip('ESCALERAS',540,720,back(pr(lt,2.6,2.9)),'#5fe0b0','#06231a');chip('LEVÁNTATE CADA HORA',W/2,1060,back(pr(lt,4.1,4.4)),'#5fe0b0','#06231a');});
sc(47.1,50.6,'blue',(t,lt)=>{const dim=eio(pr(lt,1.4,3.2));sofa(W/2,760,1.3,dim);x.fillStyle=`rgba(0,0,0,${dim*.55})`;x.fillRect(0,0,W,H);chip('TE APAGA EN SILENCIO',W/2,1080,back(pr(lt,1.8,2.1)),'#ffd34d');});
sc(50.6,62,'dark',(t,lt)=>{sofa(W/2,640,.85,0);shareIcon(W/2,920,back(pr(lt,.6,1)));
 x.save();x.globalAlpha=pr(lt,2.6,3.2);x.fillStyle='#fff';x.textAlign='center';x.font='800 40px Inter,Arial';x.fillText(CTA_TEXT[0],W/2,1100);x.fillText(CTA_TEXT[1],W/2,1150);x.restore();});
