// Video 02 — Diabetes (voz: Esqueleto voz). Tiempos según words.json
function cube(px,py,s,rot=0,a=1){x.save();x.translate(px,py);x.rotate(rot);x.scale(s,s);x.globalAlpha*=a;
 x.fillStyle='#ffffff';x.beginPath();x.moveTo(-20,-10);x.lineTo(0,-20);x.lineTo(20,-10);x.lineTo(0,0);x.closePath();x.fill();
 x.fillStyle='#d8e0ea';x.beginPath();x.moveTo(-20,-10);x.lineTo(0,0);x.lineTo(0,24);x.lineTo(-20,14);x.closePath();x.fill();
 x.fillStyle='#b8c4d2';x.beginPath();x.moveTo(20,-10);x.lineTo(0,0);x.lineTo(0,24);x.lineTo(20,14);x.closePath();x.fill();
 x.fillStyle='rgba(150,160,175,.6)';const R=rnd(Math.floor(px*7+py)%999+3);for(let i=0;i<10;i++)x.fillRect(-16+R()*32,-14+R()*34,2,2);x.restore();}
function sugarArtery(cx,cy,len,rad,t,speed,nCubes,tint){x.save();artery(cx,cy,len,rad,0,t,speed,'#000');
 x.translate(cx,cy);x.beginPath();x.rect(-len/2,-rad,len,2*rad);x.clip();
 if(tint>0){x.fillStyle=`rgba(230,170,40,${tint*.35})`;x.fillRect(-len/2,-rad,len,2*rad);}
 const R=rnd(21);for(let i=0;i<nCubes;i++){const off=R()*len,yy=(R()*2-1)*rad*.7;const xx=((off+t*speed*.9)%len)-len/2;cube(xx,yy,1.1,R()*6+t*R(),1);}
 x.restore();}
function cell(px,py,r,open,glow,t){x.save();x.translate(px,py);
 glowSpot(0,0,r*1.6,glow>0?'#ffd34d':'#7fd8f0',.25+glow*.5);
 const g=x.createRadialGradient(-r*.3,-r*.3,10,0,0,r);g.addColorStop(0,'#7fe0d0');g.addColorStop(.7,'#2a8a9a');g.addColorStop(1,'#145060');
 x.fillStyle=g;x.beginPath();for(let i=0;i<=60;i++){const a=i/60*Math.PI*2,rr2=r*(1+.03*Math.sin(a*5+t*2));x.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2);}x.fill();
 x.strokeStyle='rgba(200,255,250,.6)';x.lineWidth=5;x.stroke();
 x.fillStyle='#6a3a9a';x.beginPath();x.arc(-r*.25,r*.1,r*.28,0,7);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.arc(-r*.32,0,r*.08,0,7);x.fill();
 if(glow>0){x.globalCompositeOperation='lighter';glowSpot(0,0,r,'#ffd34d',glow*.6);x.globalCompositeOperation='source-over';}
 // lock at right edge
 x.save();x.translate(r*.98,0);x.fillStyle='#c9a13a';rr(-34,-20,68,60,10);x.fill();x.strokeStyle='#c9a13a';x.lineWidth=12;x.beginPath();x.arc(0,-20,22,Math.PI,Math.PI*2-open*1.2);x.stroke();
 x.fillStyle='#3a2a10';x.beginPath();x.arc(0,6,8,0,7);x.fill();x.fillRect(-3,6,6,18);x.restore();
 x.restore();}
function key(px,py,s,rot){x.save();x.translate(px,py);x.rotate(rot);x.scale(s,s);x.shadowColor='#ffd34d';x.shadowBlur=24;x.fillStyle='#ffd34d';
 x.beginPath();x.arc(60,0,34,0,7);x.fill();x.fillStyle='#8a6a10';x.beginPath();x.arc(60,0,14,0,7);x.fill();x.fillStyle='#ffd34d';x.fillRect(-80,-9,120,18);x.fillRect(-80,0,14,26);x.fillRect(-56,0,12,20);x.shadowBlur=0;
 x.fillStyle='#2a1a00';x.font='900 20px Inter,Arial';x.textAlign='center';x.textBaseline='middle';x.restore();}
function sodaCan(px,py,s){x.save();x.translate(px,py);x.scale(s,s);const g=x.createLinearGradient(-70,0,70,0);g.addColorStop(0,'#7a0a14');g.addColorStop(.35,'#ff4050');g.addColorStop(.6,'#d01828');g.addColorStop(1,'#5a0810');
 x.fillStyle=g;rr(-70,-120,140,240,20);x.fill();const g2=x.createLinearGradient(-70,0,70,0);g2.addColorStop(0,'#7a8490');g2.addColorStop(.4,'#f0f4f8');g2.addColorStop(1,'#6a7480');x.fillStyle=g2;rr(-62,-136,124,24,10);x.fill();rr(-62,112,124,20,10);x.fill();
 x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=8;x.beginPath();x.moveTo(-70,10);x.bezierCurveTo(-20,-40,20,60,70,0);x.stroke();
 x.fillStyle='rgba(255,255,255,.25)';rr(-48,-100,16,190,8);x.fill();x.restore();}
function glassWater(px,py,s,fill=1){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='rgba(200,230,255,.18)';x.beginPath();x.moveTo(-60,-110);x.lineTo(60,-110);x.lineTo(48,110);x.lineTo(-48,110);x.closePath();x.fill();
 const h=200*fill;const g=x.createLinearGradient(0,-90,0,110);g.addColorStop(0,'#7fd0ff');g.addColorStop(1,'#2a7ad0');x.fillStyle=g;x.beginPath();x.moveTo(-57+ (200-h)/200*9,110-h);x.lineTo(57-(200-h)/200*9,110-h);x.lineTo(48,110);x.lineTo(-48,110);x.closePath();x.fill();
 x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=4;x.beginPath();x.moveTo(-60,-110);x.lineTo(-48,110);x.lineTo(48,110);x.lineTo(60,-110);x.stroke();x.restore();}
function eye(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#f4f6f8';x.beginPath();x.moveTo(-90,0);x.quadraticCurveTo(0,-80,90,0);x.quadraticCurveTo(0,80,-90,0);x.fill();
 x.fillStyle='#3a8ad0';x.beginPath();x.arc(0,0,36,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(0,0,16,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-10,-10,7,0,7);x.fill();
 x.strokeStyle='rgba(220,40,50,.7)';x.lineWidth=2;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-85+i*4,(i-3)*6);x.quadraticCurveTo(-60,(i-3)*12,-40,(i-3)*4);x.stroke();}x.restore();}
function kidney(px,py,s){x.save();x.translate(px,py);x.scale(s,s);const g=x.createRadialGradient(-20,-30,5,0,0,90);g.addColorStop(0,'#e0606a');g.addColorStop(1,'#6a1018');x.fillStyle=g;
 x.beginPath();x.moveTo(10,-80);x.bezierCurveTo(80,-90,90,80,10,85);x.bezierCurveTo(-50,90,-60,30,-20,10);x.bezierCurveTo(-10,0,-10,-10,-25,-20);x.bezierCurveTo(-60,-50,-40,-75,10,-80);x.fill();
 x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(30,-40,14,26,-.4,0,7);x.fill();x.restore();}
function foot(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#e8b090';x.beginPath();x.moveTo(-20,-100);x.lineTo(30,-100);x.lineTo(34,20);x.quadraticCurveTo(100,30,100,70);x.quadraticCurveTo(100,95,60,95);x.lineTo(-20,95);x.quadraticCurveTo(-40,95,-35,50);x.closePath();x.fill();
 x.fillStyle='#d89a7a';for(let i=0;i<5;i++){x.beginPath();x.arc(10+i*20,92-(i==0?2:0),10-i,0,7);x.fill();}
 x.strokeStyle='#ffd34d';x.lineWidth=4;x.shadowColor='#ffd34d';x.shadowBlur=12;for(let i=0;i<3;i++){x.beginPath();x.moveTo(0,-60+i*40);for(let k=0;k<6;k++)x.lineTo(10+k*10,-60+i*40+(k%2?-8:8));x.stroke();}x.restore();}
function glucometer(px,py,s,val){x.save();x.translate(px,py);x.scale(s,s);const g=x.createLinearGradient(0,-120,0,120);g.addColorStop(0,'#f4f7fa');g.addColorStop(1,'#a8b8c8');x.fillStyle=g;rr(-80,-120,160,240,36);x.fill();
 x.fillStyle='#1a2a3a';rr(-60,-95,120,90,12);x.fill();x.fillStyle='#5fe0b0';x.font='900 46px Inter,Arial';x.textAlign='center';x.fillText(String(val),0,-40);x.font='700 16px Inter,Arial';x.fillText('mg/dL',0,-16);
 x.fillStyle='#3fa9c9';x.beginPath();x.arc(0,50,26,0,7);x.fill();x.fillStyle='#f0f0f0';rr(-10,120,20,60,4);x.fill();x.fillStyle='#d01828';x.beginPath();x.arc(0,190,8,0,7);x.fill();x.restore();}
function people(t,n,cols,x0,y0,dx,dy,s,fn){for(let i=0;i<n;i++){const c2=i%cols,r=Math.floor(i/cols);const st=fn(i);person(x0+c2*dx,y0+r*dy,s,st.col,st.h,t,st.a);}}

sc(0,3.75,'blue',(t,lt)=>{const on=pr(lt,.9,1.3);people(t,9,3,170,520,190,210,.5,i=>i===4?{col:on>0?'#ff6b78':'#7fd8f0',h:on,a:1}:{col:'#7fd8f0',h:0,a:1-.4*on});
 badge('1 de 9',W/2,1120,back(pr(lt,1,1.3)),'#ff4d5e','adultos',56);});
sc(3.75,5.6,'blue',(t,lt)=>{const z=1-.35*eo(pr(lt,0,1.8));x.save();x.translate(W/2,700);x.scale(z,z);x.translate(-W/2,-700);
 for(let r=0;r<4;r++)for(let i=-3;i<11;i++)person(i*95+(r%2)*47,560+r*120,.45,'#7fd8f0',((i*3+r)%9===0)?.9:0,t,.35+r*.2);x.restore();
 const n=Math.round(589*eo(pr(lt,.3,1.4)));badge(String(n),W/2,1060,back(pr(lt,.3,.6)),'#ff4d5e','millones',64);});
sc(5.6,8.5,'blue',(t,lt)=>{const q=pr(lt,.6,1.1);people(t,10,5,120,600,120,260,.48,i=>i<4?{col:q>0?'#9aa8b8':'#7fd8f0',h:0,a:1-.45*q}:{col:'#7fd8f0',h:0,a:1});
 x.save();x.fillStyle='#ffd34d';x.font='900 60px Inter,Arial';x.textAlign='center';for(let i=0;i<4;i++){const sc2=back(pr(lt,.7+i*.12,1+i*.12));if(sc2<=0)continue;x.save();x.translate(120+i*120,440);x.scale(sc2,sc2);x.fillText('?',0,0);x.restore();}x.restore();
 badge('4 de 10',W/2,1120,back(pr(lt,.9,1.2)),'#ffd34d','no lo saben',52);});
sc(8.5,11.0,'red',(t,lt)=>{sugarArtery(W/2,680,900,150,t,260,Math.round(26*eo(pr(lt,.6,1.6))),0);chip('AZÚCAR EN LA SANGRE',W/2,960,back(pr(lt,1.2,1.5)),'#ffd34d');});
sc(11.0,16.0,'dark',(t,lt)=>{const kin=eio(pr(lt,.3,1.5)),open=eio(pr(lt,1.7,2.2)),gl=eo(pr(lt,3.0,4.3));
 cell(300,700,210,open,gl,t);key(lerp(780,640,kin),700,1,lerp(.5,0,kin)+(open>0?open*.6:0));
 for(let i=0;i<8;i++){const p2=pr(lt,2.2+i*.18,3.2+i*.18);if(p2<=0||p2>=1)continue;cube(lerp(700,320,eio(p2)),660+Math.sin(i*2)*80,1.3,i+t,1-p2*.6);}
 chip('INSULINA = LLAVE',W/2,380,back(pr(lt,.4,.7)),'#ffd34d');chip('ENERGÍA',W/2,1030,back(pr(lt,4.2,4.5)),'#5fe0b0','#06231a');});
sc(16.0,18.1,'dark',(t,lt)=>{const sh=pr(lt,.4,1.4)>0&&pr(lt,.4,1.4)<1?Math.sin(t*45)*12:0;cell(300,700,210,0,0,t);key(640+sh,700,1,.1*Math.sin(t*30)*(sh?1:0));
 check(560,560,1,false,back(pr(lt,1.3,1.6)));chip('LA LLAVE FALLA',W/2,1030,back(pr(lt,1.2,1.5)),'#ff4d5e','#fff');});
sc(18.1,21.6,'red',(t,lt)=>{sugarArtery(W/2,680,900,150,t,60,60,eo(pr(lt,1.8,2.4)));badge('AZÚCAR ALTO',W/2,980,back(pr(lt,.5,.8)),'#ffd34d','',50);});
sc(21.6,27.2,'blue',(t,lt)=>{const items=[[eye,200,560,.9,2.3],[kidney,520,560,.9,3.05],[foot,200,900,.95,3.85],[(a,b,s)=>heart(a,b,s,1+.06*Math.exp(-((t*1.4)%1)*10)),520,900,.5,5.2]];
 for(const [f,px,py,s,ta] of items){const k=back(pr(lt,ta-.1,ta+.2));if(k<=0)continue;glowSpot(px,py,170,'#ff2a3a',.35*k*(.7+.3*Math.sin(t*6)));f(px,py,s*k);}
 chip('DAÑA TODO LO QUE TOCA',W/2,1150,back(pr(lt,.9,1.2)),'#ff4d5e','#fff');});
sc(27.2,32.75,'red',(t,lt)=>{sodaCan(220,700,1.3*back(pr(lt,.5,.9)));badge('35 g',220,980,back(pr(lt,2.4,2.7)),'#ffd34d','de azúcar',48);
 for(let i=0;i<9;i++){const p2=pr(lt,4.1+i*.08,4.5+i*.08);if(p2<=0)continue;const cx2=440+(i%3)*70,cy2=820-Math.floor(i/3)*52;cube(cx2,lerp(300,cy2,eo(p2)),1.6,0,1);}
 badge('≈ 9',520,980,back(pr(lt,4.5,4.8)),'#ffffff','cubitos',48);});
sc(32.75,37.95,'dark',(t,lt)=>{const k=eio(pr(lt,1.3,3.9));const n=Math.round(lerp(589,853,k));
 for(let r=0;r<4;r++)for(let i=-2;i<10;i++){const vis=((i+2)*4+r)/48<.6+.4*k;if(vis)person(i*80+(r%2)*40+40,520+r*110,.38,'#7fd8f0',((i+r)%3===0)?.7:0,t,(.35+r*.2));}
 chip('AÑO 2050',W/2,380,back(pr(lt,1.1,1.4)),'#ffd34d');badge(String(n),W/2,1060,back(pr(lt,.2,.5)),'#ff4d5e','millones',64);});
sc(37.95,40.5,'green',(t,lt)=>{sodaCan(220,720,1.05);check(220,720,1.5,false,back(pr(lt,1.3,1.6)));glassWater(500,740,1.3*back(pr(lt,1.9,2.2)),eo(pr(lt,2,2.5)));check(560,520,.8,true,back(pr(lt,2.3,2.5)));});
sc(40.5,41.8,'green',(t,lt)=>{runner(W/2,720,1.3*back(pr(lt,0,.3)),t);chip('CAMINA DESPUÉS DE COMER',W/2,1030,back(pr(lt,.3,.6)),'#5fe0b0','#06231a');});
sc(41.8,44.0,'green',(t,lt)=>{glucometer(W/2,680,1.4*back(pr(lt,0,.3)),Math.round(95*eo(pr(lt,.4,1.4))));chip('EXAMEN DE GLUCOSA',W/2,1060,back(pr(lt,.8,1.1)),'#5fe0b0','#06231a');check(560,520,.8,true,back(pr(lt,1.5,1.8)));});
sc(44.0,47.75,'blue',(t,lt)=>{person(W/2,720,1.5,'#7fd8f0',0,t);const R=rnd(4);x.save();x.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const px=W/2+(R()-.5)*180,py=560+R()*420,f=.5+.5*Math.sin(t*3+i);glowSpot(px,py+Math.sin(t+i)*10,22,'#ffd34d',.5*f*(1-.7*pr(lt,2,3.7)));}x.restore();
 chip('NO AVISA',W/2,1100,back(pr(lt,1.1,1.4)),'#ffd34d');});
sc(47.75,60,'dark',(t,lt)=>{sodaCan(W/2,620,.9);shareIcon(W/2,920,back(pr(lt,.6,1)));
 x.save();x.globalAlpha=pr(lt,2.6,3.2);x.fillStyle='#fff';x.textAlign='center';x.font='800 40px Inter,Arial';x.fillText(CTA_TEXT[0],W/2,1100);x.fillText(CTA_TEXT[1],W/2,1150);x.restore();});
