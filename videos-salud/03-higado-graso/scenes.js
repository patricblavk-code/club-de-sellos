// Video 03 — Hígado graso (voz: Esqueleto voz). Tiempos según words.json
function liverPath(s){const p=new Path2D();p.moveTo(-200*s,-40*s);p.bezierCurveTo(-190*s,-120*s,-40*s,-140*s,120*s,-110*s);p.bezierCurveTo(220*s,-95*s,230*s,-40*s,180*s,0);
 p.bezierCurveTo(120*s,50*s,40*s,90*s,-20*s,110*s);p.bezierCurveTo(-90*s,130*s,-160*s,100*s,-195*s,40*s);p.bezierCurveTo(-210*s,10*s,-205*s,-20*s,-200*s,-40*s);p.closePath();return p;}
// fat 0..1, inflam 0..1, scar 0..1, cirr 0..1
function liver(px,py,s,fat=0,inflam=0,scar=0,cirr=0,t=0){x.save();x.translate(px,py);
 glowSpot(0,0,320*s,inflam>0?'#ff3020':'#ff7050',.25+inflam*.4*(.7+.3*Math.sin(t*6)));
 const k=1-.18*cirr;x.scale(k,k);const p=liverPath(s);
 const g=x.createRadialGradient(-60*s,-60*s,10,0,0,260*s);
 const c1=cirr>0?`rgb(${lerp(200,150,cirr)|0},${lerp(80,110,cirr)|0},${lerp(70,90,cirr)|0})`:'#c85048';
 g.addColorStop(0,cirr>0?'#d09080':'#e07060');g.addColorStop(.6,c1);g.addColorStop(1,'#5a1410');x.fillStyle=g;x.fill(p);
 x.save();x.clip(p);
 if(fat>0){const R=rnd(31);for(let i=0;i<70;i++){const fx=(R()*2-1)*200*s,fy=(R()*2-1)*120*s,fr=(8+R()*20)*s;if(R()>fat)continue;x.fillStyle=`rgba(255,215,90,${.55+.3*R()})`;x.beginPath();x.arc(fx,fy,fr,0,7);x.fill();}}
 if(inflam>0){x.fillStyle=`rgba(255,40,30,${inflam*.35})`;x.fill(p);}
 if(scar>0){x.strokeStyle=`rgba(255,235,225,${.7*scar})`;x.lineWidth=4*s;const R=rnd(41);for(let i=0;i<14*scar;i++){x.beginPath();let sx=(R()*2-1)*180*s,sy=(R()*2-1)*100*s;x.moveTo(sx,sy);for(let j=0;j<4;j++){sx+=(R()*2-1)*40*s;sy+=(R()*2-1)*25*s;x.lineTo(sx,sy);}x.stroke();}}
 if(cirr>0){const R=rnd(51);for(let i=0;i<60;i++){const fx=(R()*2-1)*200*s,fy=(R()*2-1)*120*s;x.fillStyle=`rgba(90,40,30,${cirr*.5})`;x.beginPath();x.arc(fx,fy,(10+R()*12)*s,0,7);x.fill();x.fillStyle=`rgba(230,160,140,${cirr*.4})`;x.beginPath();x.arc(fx-3*s,fy-3*s,(5+R()*5)*s,0,7);x.fill();}}
 x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.ellipse(-60*s,-70*s,90*s,26*s,-.15,0,7);x.fill();
 x.restore();x.strokeStyle='rgba(255,190,170,.35)';x.lineWidth=3;x.stroke(p);
 // gallbladder
 x.fillStyle='#3a9a5a';x.beginPath();x.ellipse(40*s,95*s,22*s,34*s,.3,0,7);x.fill();
 x.restore();}
function bread(px,py,s,rot=0){x.save();x.translate(px,py);x.rotate(rot);x.scale(s,s);const g=x.createLinearGradient(0,-40,0,40);g.addColorStop(0,'#e8a850');g.addColorStop(1,'#a86020');x.fillStyle=g;
 x.beginPath();x.moveTo(-60,30);x.lineTo(-60,-5);x.bezierCurveTo(-60,-45,60,-45,60,-5);x.lineTo(60,30);x.quadraticCurveTo(60,38,52,38);x.lineTo(-52,38);x.quadraticCurveTo(-60,38,-60,30);x.fill();
 x.strokeStyle='#ffd090';x.lineWidth=5;x.lineCap='round';for(const d of[-25,0,25]){x.beginPath();x.moveTo(d-10,-22);x.lineTo(d+10,-10);x.stroke();}x.restore();}
function drop(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#e0283a';x.beginPath();x.moveTo(0,-50);x.bezierCurveTo(30,-10,40,10,40,25);x.arc(0,25,40,0,Math.PI);x.bezierCurveTo(-40,10,-30,-10,0,-50);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(-14,18,8,14,-.4,0,7);x.fill();x.restore();}
function battery(px,py,s,lvl){x.save();x.translate(px,py);x.scale(s,s);x.strokeStyle='#5fe0b0';x.lineWidth=7;rr(-50,-28,92,56,10);x.stroke();x.fillStyle='#5fe0b0';rr(46,-12,10,24,3);x.fill();rr(-42,-20,76*lvl,40,6);x.fill();
 x.fillStyle='#0a2a20';x.beginPath();x.moveTo(-2,-18);x.lineTo(-14,4);x.lineTo(-2,4);x.lineTo(-8,20);x.lineTo(10,-4);x.lineTo(-2,-4);x.closePath();x.fill();x.restore();}
function sponge(px,py,s,oil,t){x.save();x.translate(px,py);x.scale(s,s);
 const g=x.createLinearGradient(0,-90,0,90);g.addColorStop(0,'#ffe680');g.addColorStop(1,'#d8a830');x.fillStyle=g;rr(-160,-90,320,180,28);x.fill();
 x.save();rr(-160,-90,320,180,28);x.clip();const h=180*oil;const og=x.createLinearGradient(0,90-h,0,90);og.addColorStop(0,'rgba(240,170,20,.95)');og.addColorStop(1,'rgba(180,110,0,.95)');x.fillStyle=og;x.beginPath();x.moveTo(-170,90);x.lineTo(-170,90-h);
 for(let i=0;i<=20;i++)x.lineTo(-170+i*17,90-h+Math.sin(i+t*3)*5);x.lineTo(170,90);x.closePath();x.fill();
 const R=rnd(61);for(let i=0;i<40;i++){x.fillStyle='rgba(120,80,0,.45)';x.beginPath();x.ellipse(-150+R()*300,-80+R()*160,6+R()*10,4+R()*7,R()*3,0,7);x.fill();}x.restore();
 for(let i=0;i<6;i++){const ph=(t*.8+i/6)%1;x.fillStyle=`rgba(250,190,40,${1-ph})`;x.beginPath();x.arc(-120+i*48,-130+ph*60,9,0,7);x.fill();}
 x.restore();}
function tube(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='rgba(220,230,240,.35)';rr(-26,-110,52,220,26);x.fill();x.fillStyle='#c01828';rr(-22,-30,44,136,22);x.fill();x.fillStyle='#5a6af0';rr(-30,-130,60,34,8);x.fill();
 x.fillStyle='#fff';rr(-26,-80,52,40,4);x.fill();x.restore();}
function ultrasound(px,py,s,t){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#d8e0e8';rr(-110,-90,220,170,16);x.fill();x.fillStyle='#0a0f18';rr(-95,-75,190,130,8);x.fill();
 x.save();rr(-95,-75,190,130,8);x.clip();x.fillStyle='rgba(200,220,240,.25)';x.beginPath();x.moveTo(0,-75);x.arc(0,-75,170,Math.PI*.3,Math.PI*.7);x.closePath();x.fill();
 const R=rnd(71);for(let i=0;i<120;i++){const a=Math.PI*(.32+R()*.36),d=20+R()*140;x.fillStyle=`rgba(230,240,255,${.15+R()*.4})`;x.fillRect(Math.cos(a)*d,-75+Math.sin(a)*d,2,2);}
 x.strokeStyle='rgba(95,224,176,.8)';x.lineWidth=2;x.beginPath();x.moveTo(-90,-75+((t*60)%130));x.lineTo(90,-75+((t*60)%130));x.stroke();x.restore();
 x.fillStyle='#8a96a4';rr(-30,90,60,24,8);x.fill();x.restore();}

sc(0,4.0,'blue',(t,lt)=>{const on=pr(lt,.8,1.2);for(let i=0;i<6;i++){const px=110+(i%3)*250,py=520+Math.floor(i/3)*330;const hit=i===4;person(px,py,.62,hit&&on>0?'#ffd34d':'#7fd8f0',0,t,hit?1:1-.4*on);
  if(hit&&on>0){glowSpot(px+20,py-45,90,'#ffb020',on*.8);x.fillStyle=`rgba(255,200,60,${on})`;x.beginPath();x.ellipse(px+18,py-42,26,14,0,0,7);x.fill();}}
 badge('1 de 6',W/2,1150,back(pr(lt,.9,1.2)),'#ffd34d','personas',56);});
sc(4.0,7.55,'blue',(t,lt)=>{const z=1-.35*eo(pr(lt,0,1.8));x.save();x.translate(W/2,700);x.scale(z,z);x.translate(-W/2,-700);
 for(let r=0;r<4;r++)for(let i=-3;i<11;i++){const hit=((i+9)*5+r*7)%6===0;person(i*95+(r%2)*47,560+r*120,.45,hit?'#ffd34d':'#7fd8f0',0,t,.35+r*.2);}x.restore();
 const n=Math.round(1300*eo(pr(lt,.3,1.2)));badge(n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.'),W/2,1040,back(pr(lt,.3,.6)),'#ffd34d','millones',62);chip('SIN SÍNTOMAS',W/2,380,back(pr(lt,2.4,2.7)),'#7fd8f0','#06202a');});
sc(7.55,13.3,'dark',(t,lt)=>{liver(W/2,680,1.3*back(pr(lt,0,.4)),0,0,0,0,t);chip('TU LABORATORIO',W/2,380,back(pr(lt,.7,1)),'#ffd34d');
 drop(170,960,back(pr(lt,1.9,2.2)));battery(550,960,1.1*back(pr(lt,2.6,2.9)),eo(pr(lt,2.8,3.6)));badge('+500',W/2,1120,back(pr(lt,4.3,4.6)),'#5fe0b0','funciones',54);});
sc(13.3,17.8,'red',(t,lt)=>{const fat=eo(pr(lt,2.6,4));liver(W/2,820,1.05,fat,0,0,0,t);
 for(let i=0;i<10;i++){const p2=pr(lt,.4+i*.22,1.4+i*.22);if(p2<=0||p2>=1)continue;const sx=i%2?150:570,yy=lerp(330,760,eio(p2)),xx=lerp(sx,W/2+(i%3-1)*60,eio(p2));
  if(i%2)cube(xx,yy,1.6,i+t,1-p2*.5);else bread(xx,yy,.7,i*.3,1);}
 chip('SE GUARDA COMO GRASA',W/2,1140,back(pr(lt,3.6,3.9)),'#ffd34d');});
sc(17.8,20.1,'dark',(t,lt)=>{sponge(W/2,700,1.5*back(pr(lt,0,.35)),eo(pr(lt,.3,2)),t);chip('COMO UNA ESPONJA',W/2,1000,back(pr(lt,.4,.7)),'#ffd34d');});
sc(20.1,26.4,'red',(t,lt)=>{const inf=eo(pr(lt,1.9,2.5)),scar=eo(pr(lt,3.1,3.8)),cir=eio(pr(lt,4.6,5.4));liver(W/2,700,1.25,1-.5*cir,inf*(1-.6*cir),scar,cir,t);
 const lab=lt<1.9?['GRASA','#ffd34d']:lt<3.1?['INFLAMACIÓN','#ff4d5e']:lt<4.9?['CICATRICES','#ffffff']:['CIRROSIS','#ff4d5e'];
 badge(lab[0],W/2,1040,back(pr(lt,.2,.5)),lab[1],'',52);
 const st=['grasa','inflamación','cicatrices','cirrosis'];st.forEach((s2,i)=>{const on=[0,1.9,3.1,4.9][i]<=lt;x.fillStyle=on?'#ff4d5e':'rgba(255,255,255,.2)';x.beginPath();x.arc(W/2-120+i*80,1140,12,0,7);x.fill();});});
sc(26.4,30.85,'dark',(t,lt)=>{const k=eio(pr(lt,1.2,3.4));const n=Math.round(lerp(1300,1800,k));
 for(let r=0;r<4;r++)for(let i=-2;i<10;i++){const vis=((i+2)*4+r)/48<.7+.3*k;if(vis)person(i*80+(r%2)*40+40,520+r*110,.38,((i+r*2)%6===0)?'#ffd34d':'#7fd8f0',0,t,(.35+r*.2));}
 chip('AÑO 2050',W/2,380,back(pr(lt,1.2,1.5)),'#ffd34d');badge(n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.'),W/2,1060,back(pr(lt,.2,.5)),'#ff4d5e','millones',62);});
sc(30.85,37.75,'green',(t,lt)=>{const rec=eio(pr(lt,1.5,5.5));liver(W/2,640,1.15,1-rec,0,0,0,t);glowSpot(W/2,640,300,'#3fd18a',.35*rec);
 chip('SE PUEDE RECUPERAR',W/2,380,back(pr(lt,1.4,1.7)),'#5fe0b0','#06231a');badge('-3 a 5 %',W/2,980,back(pr(lt,3.5,3.8)),'#5fe0b0','de tu peso',50);check(W/2,1120,.8,true,back(pr(lt,5.8,6.1)));});
sc(37.75,40.55,'green',(t,lt)=>{sodaCan(210,720,1);bread(500,740,1.3);check(210,720,1.4,false,back(pr(lt,1.4,1.7)));check(500,740,1.4,false,back(pr(lt,2.1,2.4)));chip('MENOS REFRESCOS Y HARINAS',W/2,1030,back(pr(lt,1.3,1.6)),'#5fe0b0','#06231a');});
sc(40.55,41.95,'green',(t,lt)=>{runner(W/2,720,1.3*back(pr(lt,0,.3)),t);chip('MUÉVETE TODOS LOS DÍAS',W/2,1030,back(pr(lt,.3,.6)),'#5fe0b0','#06231a');});
sc(41.95,44.4,'green',(t,lt)=>{tube(200,720,1.3*back(pr(lt,0,.3)));ultrasound(480,720,1.2*back(pr(lt,1.4,1.7)),t);chip('SANGRE O ECOGRAFÍA',W/2,1030,back(pr(lt,.6,.9)),'#5fe0b0','#06231a');check(560,540,.8,true,back(pr(lt,1.9,2.2)));});
sc(44.4,47.4,'blue',(t,lt)=>{person(W/2,720,1.5,'#7fd8f0',0,t);const f=1-.85*eio(pr(lt,1.5,2.9));glowSpot(W/2+30,640,110,'#ffb020',.8*f);x.fillStyle=`rgba(255,200,60,${f})`;x.beginPath();x.ellipse(W/2+28,644,40,22,0,0,7);x.fill();
 chip('SUFRE EN SILENCIO',W/2,1100,back(pr(lt,1.7,2)),'#ffd34d');});
sc(47.4,60,'dark',(t,lt)=>{sodaCan(W/2-90,640,.75);bread(W/2+100,680,1.1);shareIcon(W/2,920,back(pr(lt,.6,1)));
 x.save();x.globalAlpha=pr(lt,2.6,3.2);x.fillStyle='#fff';x.textAlign='center';x.font='800 40px Inter,Arial';x.fillText(CTA_TEXT[0],W/2,1100);x.fillText(CTA_TEXT[1],W/2,1150);x.restore();});
