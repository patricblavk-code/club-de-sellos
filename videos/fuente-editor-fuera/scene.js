import * as THREE from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {FontLoader} from 'three/addons/loaders/FontLoader.js';
import {TextGeometry} from 'three/addons/geometries/TextGeometry.js';
const W=1080,H=1920,OR='#ff7a3d',SL='#8fa6bd',GW=810,GH=1440;
const font=await new FontLoader().loadAsync('/node_modules/three/examples/fonts/helvetiker_bold.typeface.json');
const src=(await (await fetch('scene.js')).text()).split('\n').filter(l=>l.length>25);
await document.fonts.ready;
// ---------- utilidades
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ramp=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)};
const pop=(t,a,d=.45)=>{const x=cl((t-a)/d);if(x<=0)return 0;if(x>=1)return 1;const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const pulse=(t,a,d=.6)=>t<a?0:Math.exp(-(t-a)/d*3);
const lerp=(a,b,k)=>a+(b-a)*k;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
R.setSize(GW,GH,false);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.88;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;
const S=new THREE.Scene();S.background=new THREE.Color('#1a1230');
S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.32;
const C=new THREE.PerspectiveCamera(38,GW/GH,.1,60);
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.45,metalness:.05,...o});
const glowM=(c,i=2)=>new THREE.MeshStandardMaterial({color:new THREE.Color(c).multiplyScalar(.22),emissive:c,emissiveIntensity:Math.min(i,.85),roughness:.5,toneMapped:false});
const mesh=(g,m,x=0,y=0,z=0,p=S,sh=true)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;p.add(o);return o};
const grp=(x=0,y=0,z=0,p=S)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;return {c,x,tx,w,h}};
const rr=(x,a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}};
const txt=(x,s,a,b,sz,f='#fff',w=700,al='left',fam='Inter')=>{x.font=`${w} ${sz}px ${fam}`;x.fillStyle=f;x.textAlign=al;x.fillText(s,a,b)};
const gt=cvs(128,128);{const g=gt.x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');gt.x.fillStyle=g;gt.x.fillRect(0,0,128,128)}
const glow=(c,s,x,y,z,p=S,o=.6)=>{const q=new THREE.Sprite(new THREE.SpriteMaterial({map:gt.tx,color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false}));q.scale.setScalar(s);q.position.set(x,y,z);p.add(q);return q};
const t3=(s,size,m,p,x,y,z,d=.14)=>{const B=size<.4?.004:.02;const g=new TextGeometry(s,{font,size,depth:d,curveSegments:6,bevelEnabled:true,bevelSize:B,bevelThickness:B,bevelSegments:2});g.center();return mesh(g,m,x,y,z,p)};
const plane=(tx,w,h,x,y,z,p,o={})=>mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx,toneMapped:false,depthWrite:!o.transparent,...o}),x,y,z,p,false);
// ---------- escenario: ventanal al atardecer
{const c=cvs(4096,820),x=c.x,g=x.createLinearGradient(0,0,0,820);[[0,'#120e2e'],[.4,'#3a2058'],[.68,'#a2405f'],[.85,'#f08a52'],[1,'#ffc27a']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,0,4096,820);x.filter='blur(3px)';
for(let k=0;k<2;k++)for(let i=0;i<4096;){const w=50+rnd()*90,h=(k?120:230)+rnd()*170;x.fillStyle=k?'#1b1436':'#4a2856';x.fillRect(i,820-h,w,h);if(k)for(let a=i+9;a<i+w-10;a+=17)for(let b=820-h+14;b<810;b+=22)if(rnd()<.38){x.fillStyle=rnd()<.7?'#ffcf87':'#8fd0ff';x.fillRect(a,b,7,10)}i+=w+4}
c.tx.wrapS=THREE.RepeatWrapping;plane(c.tx,62,12.4,13,3.6,-8,S);
const fr=mat('#20172a',{roughness:.7});for(let i=-16;i<44;i+=4)mesh(new THREE.BoxGeometry(.16,14,.2),fr,i+1.9,4,-6,S,false);[4.9].forEach(y=>mesh(new THREE.BoxGeometry(70,.16,.2),fr,13,y,-6,S,false))}
// mesa
const wood=cvs(1024,512);{const x=wood.x;x.fillStyle='#4b2a1c';x.fillRect(0,0,1024,512);for(let i=0;i<420;i++){const y=rnd()*512;x.strokeStyle=`rgba(${rnd()<.5?'20,8,4':'150,88,52'},${.06+rnd()*.17})`;x.lineWidth=.6+rnd()*2.4;x.beginPath();const f=1+Math.floor(rnd()*3),A=2+rnd()*7;for(let a=0;a<=1024;a+=32)x.lineTo(a,y+Math.sin(a/1024*6.283*f)*A);x.stroke()}}
wood.tx.wrapS=wood.tx.wrapT=THREE.RepeatWrapping;wood.tx.repeat.set(9,1);
const tableM=new THREE.MeshStandardMaterial({map:wood.tx,roughness:.38,transparent:true,opacity:.74});
const table=mesh(new THREE.BoxGeometry(66,.02,8.4),tableM,13,-.01,-.6);table.castShadow=false;table.renderOrder=1;
mesh(new THREE.BoxGeometry(66,.35,.1),mat('#3a1f14'),13,-.2,3.62);
const refl=new Reflector(new THREE.PlaneGeometry(66,8.4),{textureWidth:405,textureHeight:720,color:0x9a8a88});refl.rotation.x=-Math.PI/2;refl.position.set(13,-.03,-.6);S.add(refl);
// guirnalda de focos
const bulbs=[];{const pts=[];for(let i=0;i<=132;i++){const x=-16+i*.5;pts.push(new THREE.Vector3(x,4.35-.75*Math.abs(Math.sin((x+.1)/4*Math.PI)),-2.6))}
mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),400,.018,5),mat('#111'),0,0,0,S,false);
for(let i=1;i<132;i+=2){const p=pts[i],b=mesh(new THREE.SphereGeometry(.085,12,10),glowM('#ffb45e',3),p.x,p.y-.13,p.z,S,false);b.g=glow('#ff9a45',1,p.x,p.y-.13,p.z+.02,S,.5);bulbs.push(b)}}
const bok=[];for(let i=0;i<90;i++){const s=.05+rnd()*.17,m=new THREE.Mesh(new THREE.CircleGeometry(s,20),new THREE.MeshBasicMaterial({color:['#ff9d5c','#c86bff','#6fb8ff','#ffd08a'][i%4],transparent:true,opacity:.07+rnd()*.12,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.set(-8+rnd()*42,1.2+rnd()*5,-5+rnd()*1.5);m.b=m.position.y;S.add(m);bok.push(m)}
const plant=(x,z,s=1)=>{const g=grp(x,0,z);g.scale.setScalar(s);mesh(new THREE.CylinderGeometry(.3,.22,.45,20),mat('#d9c9b4'),0,.23,0,g);for(let i=0;i<14;i++){const l=mesh(new THREE.SphereGeometry(.2,10,8),mat(i%2?'#3f8f63':'#57ab76'),0,.5,0,g);const a=i*2.4,r=.08+i%5*.05;l.scale.set(.32,1.7,.75);l.position.set(Math.cos(a)*r,.72+(i%4)*.05,Math.sin(a)*r);l.rotation.set(Math.sin(a)*.75,-a,-Math.cos(a)*.75)}return g};
plant(-1.95,-1.6);plant(8.9,-1.8,1.1);plant(20.8,-1.9,1);plant(24.2,-2,1.2);
const books=(x,z)=>['#d8654a','#e9d9bd','#3d6a80'].forEach((c,i)=>{const b=mesh(new RB(1.2-.1*i,.17,.8,2,.03),mat(c),x,.09+.175*i,z);b.rotation.y=i*.16-.1});books(5.3,-1.8);books(16.1,-1.9);
// luces
S.add(new THREE.HemisphereLight('#b9a4ff','#5a2a18',.55));
const key=new THREE.DirectionalLight('#ffd9b0',2.3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:20});key.shadow.bias=-.001;key.shadow.radius=3;S.add(key,key.target);
const rim=new THREE.PointLight('#ff6a3a',30,12);S.add(rim);const cool=new THREE.PointLight('#5f8dff',16,12);S.add(cool);
// ---------- piezas
const spark=(s,p,x,y,z)=>{const g=grp(x,y,z,p),m=glowM(OR,1.1);for(let i=0;i<11;i++){const a=i/11*6.283,L=i%2?.42:.52,r=mesh(new THREE.CapsuleGeometry(.055,L,4,8),m,Math.sin(a)*(L/2+.06),Math.cos(a)*(L/2+.06),0,g,false);r.rotation.z=-a}glow('#ff6a2a',2.6,0,0,-.1,g,.55);g.scale.setScalar(s);g.s=s;return g};
const parts=(n,c)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));const o=new THREE.Points(g,new THREE.PointsMaterial({color:c,size:.11,map:gt.tx,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));o.frustumCulled=false;S.add(o);o.d=[...Array(n)].map(()=>[rnd()*6.283,.5+rnd()*2,1.5+rnd()*3.2,rnd()]);return o};
const burst=parts(90,'#ffb066'),rings=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.94,1,72),new THREE.MeshBasicMaterial({color:'#ff9a55',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=3;S.add(m);return m});
const HITS=[[2.1,0,.2,.3],[3.42,0,.5,.3],[9.96,0,.5,.3],[11.72,7,.3,.6],[16.9,7,.6,.8],[27.54,14,1.4,-.4],[32.6,14,2.4,.2],[33.6,14,.9,.2],[34.7,14,.9,.2],[41.34,19,.8,.2],[44.84,25,1,.2],[47.14,25,1.5,0],[49.74,25,.6,0]];
// mundo en miniatura
const world=(p)=>{const g=grp(0,0,0,p);mesh(new THREE.CylinderGeometry(1.05,.85,.18,40),mat('#5fae6d'),0,.09,0,g);mesh(new THREE.CylinderGeometry(.85,.4,.25,24),mat('#8a5a3c'),0,-.1,0,g);
g.h=[[-.48,-.1,'#f4d7a4','#d8573c',.62],[.12,-.38,'#b9ccd8','#3f6f9b',.95],[.55,.12,'#f2b28d','#7a3f63',.55]].map(([x,z,c,r,h])=>{const q=grp(x,.18,z,g);mesh(new RB(.4,h,.4,2,.02),mat(c),0,h/2,0,q);const k=mesh(new THREE.ConeGeometry(.36,.3,4),mat(r),0,h+.15,0,q);k.rotation.y=Math.PI/4;for(let i=0;i<Math.floor(h/.28);i++)[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.09,.12,.02),glowM('#ffd27a',1.6),s*.09,.17+i*.27,.205,q,false));return q});
g.tr=[[-.15,.45],[.3,.6],[-.75,.35],[.85,-.25],[-.35,-.6]].map(([x,z])=>{const q=grp(x,.18,z,g);mesh(new THREE.CylinderGeometry(.03,.04,.18,8),mat('#6b432b'),0,.09,0,q);mesh(new THREE.ConeGeometry(.15,.38,9),mat('#2f7d55'),0,.34,0,q);return q});return g};
const phone=(tx,s,p,x,y,z)=>{const g=grp(x,y,z,p);mesh(new RB(1.1,2.2,.11,4,.05),mat('#15161c',{metalness:.6,roughness:.25}),0,0,0,g);plane(tx,1.02,2.12,0,0,.058,g);g.scale.setScalar(s);return g};
// Estación 0: monitor viejo + celular + mundo
const mon=cvs(640,400),monG=grp(0,0,-1.5);mesh(new RB(2.9,1.86,.14,3,.05),mat('#1b1c22'),0,1.62,0,monG);plane(mon.tx,2.72,1.7,0,1.62,.075,monG);mesh(new THREE.CylinderGeometry(.09,.12,.7,12),mat('#2a2b33'),0,.4,-.05,monG);mesh(new THREE.CylinderGeometry(.6,.65,.07,28),mat('#2a2b33'),0,.04,0,monG);
const drawMon=t=>{const x=mon.x;x.fillStyle='#14181f';x.fillRect(0,0,640,400);rr(x,16,16,390,180,6,'#26303c');rr(x,420,16,204,180,6,'#1d2530');const cs=['#5f7f9d','#7c6fa0','#5d9385','#8d7a5b'];seed=99;for(let r=0;r<5;r++)for(let a=16;a<620;){const w=20+rnd()*80;rr(x,a,214+r*35,Math.min(w,624-a),28,4,cs[(r+Math.floor(a/50))%4]);a+=w+5}x.fillStyle='#e8eef5';x.fillRect(100+t*90,206,3,184);const off=ramp(t,.75,1.05);if(off>0){x.fillStyle=`rgba(4,5,8,${off})`;x.fillRect(0,0,640,400);if(off<1){x.fillStyle='#dff';x.fillRect(320-300*(1-off),198,600*(1-off),4)}}mon.tx.needsUpdate=true};
const ph0=cvs(270,560);{const x=ph0.x,g=x.createLinearGradient(0,0,0,560);g.addColorStop(0,'#ffb36b');g.addColorStop(1,'#d3482a');x.fillStyle=g;x.fillRect(0,0,270,560);for(let i=0;i<13;i++){const h=18+Math.abs(Math.sin(i*1.7))*62;rr(x,32+i*16,430-h/2,9,h,4,'#fff')}x.fillStyle='#fff';x.beginPath();x.arc(135,510,24,0,7);x.fill();x.fillStyle='#e0322a';x.beginPath();x.arc(135,510,18,0,7);x.fill()}
const p0=phone(ph0.tx,1.12,S,0,.07,.55);p0.rotation.set(-Math.PI/2,0,.0);const w0=world(S);w0.position.set(0,.32,.5);const sp0=spark(.95,S,0,2.9,.3);const pg=glow('#ff8a40',3.4,0,.5,.5,S,.5);
const moon=mesh(new THREE.SphereGeometry(.15,18,14),glowM('#fff0c8',1.5),0,0,0,S,false);
// Estación 7: laptop
const lapC=cvs(1024,660),lap=grp(7,0,-.5);mesh(new RB(2.9,.1,1.9,3,.04),mat('#8b8f9c',{metalness:.7,roughness:.35}),0,.06,.3,lap);for(let r=0;r<4;r++)for(let i=0;i<12;i++)mesh(new THREE.BoxGeometry(.17,.03,.17),mat('#23252e'),-1.15+i*.21,.12,-.35+r*.22,lap,false);mesh(new THREE.BoxGeometry(.9,.012,.5),mat('#747887',{metalness:.6}),0,.113,.85,lap,false);
const lid=grp(0,.1,-.62,lap);mesh(new RB(2.9,1.95,.07,3,.03),mat('#8b8f9c',{metalness:.7,roughness:.35}),0,.97,0,lid);plane(lapC.tx,2.76,1.78,0,.98,.04,lid);
const MSG='Hazme un video como este, con mi tema';
const drawLap=t=>{const x=lapC.x;x.fillStyle='#0e0f14';x.fillRect(0,0,1024,660);x.fillStyle='#1b1d26';x.fillRect(0,0,1024,64);['#ff5f57','#febc2e','#28c840'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.arc(36+i*32,32,10,0,7);x.fill()});txt(x,'Claude Code',150,43,30,'#e9e4dc',700);
rr(x,30,92,964,92,14);x.strokeStyle=OR;x.lineWidth=3;x.stroke();
let m=MSG,st=11.9,lines=[];
if(t>=15){m='Analiza el estilo de este video';st=15.5;lines=[['Ritmo',17.5],['Color',18.0],['Cámara',18.5],['Subtítulos',18.95]]}
if(t>=19.75){m='Escríbeme un guion de 45 segundos';st=20.2;lines=[['Guion listo',22.6]]}
const n=Math.floor(cl((t-st)*30,0,m.length));txt(x,'› '+m.slice(0,n)+((t*2.5%1<.5)?'▍':''),54,152,42,'#fff',600);
if(!lines.length&&t>13.2){lines=[['Preparar la escena',13.3],['Sincronizar la voz',13.7],['Poner subtítulos',14.1]]}
lines.forEach(([s,a],i)=>{if(t>a){const k=ramp(t,a,a+.2);x.globalAlpha=k;rr(x,46,232+i*92,46,46,10,'#2ea866');x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.moveTo(57,256+i*92);x.lineTo(66,266+i*92);x.lineTo(82,246+i*92);x.stroke();txt(x,s,116,269+i*92,42,'#efe9e0',600);x.globalAlpha=1}});
if(!lines.length||t<lines[0][1])if(n>=m.length)txt(x,'✳ Pensando'+'.'.repeat(1+Math.floor(t*4)%3),46,262,40,OR,600);lapC.tx.needsUpdate=true};
const br=t3('</>',.55,mat('#7d93ab',{metalness:.3}),S,7,2.75,.2);const sp1=spark(.5,S,7,2.75,.2);
// tarjeta de video + lupa
const vc=cvs(360,560);{const x=vc.x,g=x.createLinearGradient(0,0,0,560);g.addColorStop(0,'#5b3a9c');g.addColorStop(1,'#ff8a5c');x.fillStyle=g;x.fillRect(0,0,360,560);x.fillStyle='#ffe2b0';x.beginPath();x.arc(180,190,70,0,7);x.fill();x.fillStyle='#2b1b45';x.beginPath();x.moveTo(0,420);x.lineTo(110,260);x.lineTo(210,400);x.lineTo(280,310);x.lineTo(360,430);x.lineTo(360,560);x.lineTo(0,560);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(145,225);x.lineTo(145,335);x.lineTo(235,280);x.fill();rr(x,60,460,240,44,8,'#fff');rr(x,110,466,140,32,6,OR)}
const card=grp(7,0,.95);mesh(new RB(1.02,1.56,.07,3,.03),mat('#f3ece2'),0,0,0,card);plane(vc.tx,.94,1.47,0,0,.04,card);
const lup=grp(7,0,1.3);mesh(new THREE.TorusGeometry(.33,.045,12,40),mat('#e8b04c',{metalness:.8,roughness:.25}),0,0,0,lup);mesh(new THREE.CircleGeometry(.32,32),new THREE.MeshBasicMaterial({color:'#fff2d8',transparent:true,opacity:.22,depthWrite:false}),0,0,0,lup,false);const mg=mesh(new THREE.CapsuleGeometry(.055,.45,4,10),mat('#5a2f1f'),.42,-.42,0,lup);mg.rotation.z=Math.PI/4;glow('#ffd9a0',1.3,0,0,.02,lup,.5);
// hoja de guion
const pc=cvs(420,560),sheet=grp(7,0,.6);mesh(new RB(1.4,1.86,.03,2,.012),mat('#fbf5ea'),0,0,0,sheet);plane(pc.tx,1.36,1.81,0,0,.02,sheet);
const drawSheet=t=>{const x=pc.x;x.fillStyle='#fdf8ee';x.fillRect(0,0,420,560);txt(x,'GUION',34,64,44,'#241a2c',800);rr(x,270,26,118,50,25,OR);txt(x,'45 s',329,62,30,'#fff',800,'center');
['Gancho','Prueba','Pasos','Llamado'].forEach((s,i)=>{const a=21.7+i*.45;if(t>a){txt(x,s,34,128+i*108,27,'#d3552c',800);[350,300,230].forEach((w,j)=>rr(x,34,144+i*108+j*20,w*cl((t-a-j*.12)/.3),10,5,'#8b8090'))}});pc.tx.needsUpdate=true};
const nums=[[15.06,18.2,7],[19.95,24.3,7],[24.9,27.2,14],[29.25,32,14]].map(([a,b,x],i)=>{const o=t3(''+(i+1),.85,glowM(OR,.55),S,x-.88,2.9,.1,.22);o.a=a;o.b=b;return o});
// Estación 14: celular en trípode, aro de luz, micro
const recC=cvs(270,560),stand=grp(14,0,0);const rp=phone(recC.tx,.98,stand,0,1.55,0);
const legs=grp(0,0,0,stand);for(let i=0;i<3;i++){const l=mesh(new THREE.CylinderGeometry(.03,.03,.75,8),mat('#22232b'),Math.sin(i*2.094)*.22,.32,Math.cos(i*2.094)*.22,legs);l.rotation.set(-Math.cos(i*2.094)*.6,0,Math.sin(i*2.094)*.6)}
const ringM=glowM('#fff0d6',0),ring=mesh(new THREE.TorusGeometry(1.32,.085,14,64),ringM,0,1.62,-.45,stand);const ringG=glow('#ffdca8',5.2,0,1.62,-.7,stand,0);mesh(new THREE.CylinderGeometry(.04,.04,.4,8),mat('#22232b'),0,.16,-.45,legs);
const mic=grp(15.05,0,.75);mesh(new THREE.CylinderGeometry(.3,.33,.06,24),mat('#1c1d24'),0,.03,0,mic);mesh(new THREE.CylinderGeometry(.03,.03,.7,10),mat('#8f94a3',{metalness:.8}),0,.38,0,mic);mesh(new THREE.CapsuleGeometry(.17,.28,6,18),mat('#33363f',{metalness:.7,roughness:.3}),0,.95,0,mic);mesh(new THREE.TorusGeometry(.175,.022,8,28),glowM(OR,1.5),0,.86,0,mic).rotation.x=Math.PI/2;
const eco=[0,1,2].map(i=>mesh(new THREE.TorusGeometry(.32+i*.17,.014,6,40),new THREE.MeshBasicMaterial({color:'#9fc0e6',transparent:true}),0,.95,0,mic,false));
const person=(x,cx,cy,s,t,talk)=>{x.fillStyle='#e8a07a';x.beginPath();x.arc(cx,cy,46*s,0,7);x.fill();x.fillStyle='#2c1e33';x.beginPath();x.arc(cx,cy-10*s,50*s,Math.PI,0);x.fill();rr(x,cx-85*s,cy+58*s,170*s,190*s,60*s,'#2f7f86');x.fillStyle='#e8a07a';x.fillRect(cx-16*s,cy+36*s,32*s,34*s);x.fillStyle='#2c1e33';[-1,1].forEach(q=>{x.beginPath();x.arc(cx+q*17*s,cy+4*s,5*s,0,7);x.fill()});x.fillStyle='#8c2f2c';x.beginPath();x.ellipse(cx,cy+25*s,11*s,(2+talk*7)*s,0,0,7);x.fill()};
const drawRec=t=>{const x=recC.x,g=x.createLinearGradient(0,0,0,560);const l=ramp(t,27.5,27.75);g.addColorStop(0,l>.5?'#6d5a86':'#2a2438');g.addColorStop(1,l>.5?'#c98663':'#3a2c3c');x.fillStyle=g;x.fillRect(0,0,270,560);person(x,135,255,1.25,t,Math.abs(Math.sin(t*11)));if(l<1){x.fillStyle=`rgba(10,8,20,${.4*(1-l)})`;x.fillRect(0,0,270,560)}rr(x,70,26,130,38,19,'rgba(0,0,0,.55)');if(t%1<.6){x.fillStyle='#ff3b30';x.beginPath();x.arc(92,45,9,0,7);x.fill()}txt(x,'REC',112,55,26,'#fff',800);recC.tx.needsUpdate=true};
// bloques: 3D, Aa, sonido
const blk=(c,x,y)=>{const g=grp(14+x,y,.35);mesh(new RB(.86,.86,.36,4,.1),mat(c,{roughness:.3}),0,0,0,g);return Object.assign(g,{hx:14+x,hy:y})};
const b1=blk('#7a4fd0',-.98,2.3);t3('3D',.34,mat('#fff'),b1,0,0,.22,.08);const b2=blk('#f0603a',.98,1.9);t3('Aa',.34,mat('#fff'),b2,0,0,.22,.08);const b3=blk('#1f8f8c',-.98,1.15);const bb=[0,1,2,3,4].map(i=>mesh(new RB(.075,.4,.08,2,.03),mat('#fff'),-.26+i*.13,0,.22,b3));
// Estación 19: mundo torcido
const w1=world(S);w1.position.set(19,.75,.1);w1.scale.setScalar(1.25);const base=mesh(new THREE.CylinderGeometry(.75,.95,.42,40),mat('#2a2033',{roughness:.3}),19,.21,.1);
const bubC=cvs(760,200),bub=plane(bubC.tx,2.7,.71,19,3.1,.3,S,{transparent:true});
const drawBub=t=>{const x=bubC.x;x.clearRect(0,0,760,200);rr(x,6,6,748,160,40,'#fff8ee');x.beginPath();x.moveTo(350,160);x.lineTo(410,160);x.lineTo(380,198);x.fill();const m='Endereza la casa azul';txt(x,m.slice(0,Math.floor(cl((t-39.85)*22,0,m.length))),380,106,54,'#241a2c',700,'center');bubC.tx.needsUpdate=true};
// Estación 25: persona -> onda de voz ; y tarjetas finales
const fig=grp(25,0,0);mesh(new THREE.SphereGeometry(.42,28,22),mat('#e8a07a'),0,2.05,0,fig);const hair=mesh(new THREE.SphereGeometry(.46,28,16,0,6.3,0,1.45),mat('#2c1e33'),0,2.1,-.03,fig);hair.rotation.x=-.25;mesh(new THREE.CapsuleGeometry(.55,.55,8,24),mat('#2f7f86'),0,.85,0,fig);[-.14,.14].forEach(x=>mesh(new THREE.SphereGeometry(.05,10,8),mat('#20151f'),x,2.08,.4,fig));mesh(new THREE.TorusGeometry(.1,.022,8,16,Math.PI),mat('#8c2f2c'),0,1.93,.4,fig).rotation.z=Math.PI;
const vf=grp(25,1.5,.9),vm=new THREE.MeshBasicMaterial({color:'#fff'});[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b])=>{mesh(new THREE.BoxGeometry(.4,.045,.03),vm,a*1.0,b*1.25,0,vf,false);mesh(new THREE.BoxGeometry(.045,.4,.03),vm,a*1.18,b*1.07,0,vf,false)});const no=mesh(new THREE.BoxGeometry(3,.12,.05),glowM('#ff4a3a',1),25,1.5,1,S,false);no.rotation.z=.75;
const wave=[...Array(17)].map((_,i)=>mesh(new RB(.1,1,.16,2,.045),glowM(i%2?OR:'#ffb36b',.9),25-1.28+i*.16,1.3,.2));
const uiC=cvs(900,900),ui=plane(uiC.tx,3.0,3.0,25,1.95,.5,S,{transparent:true});const sp2=spark(.8,S,25,.62,.6);
const drawUI=t=>{const x=uiC.x;x.clearRect(0,0,900,900);const at=(k,cy,f)=>{if(k<=0)return;x.save();x.translate(450,cy);x.scale(k,k);x.translate(-450,-cy);f();x.restore()};
at(pop(t,45.8),105,()=>{const f=t>46.45;rr(x,40,30,820,150,38,'#17141f');x.fillStyle=OR;x.beginPath();x.arc(120,105,46,0,7);x.fill();txt(x,'▶',122,124,48,'#fff',800,'center');txt(x,'Videos con Claude',190,122,46,'#fff',700);rr(x,628,64,200,82,41,f?'#3b3648':OR);txt(x,f?'Siguiendo':'Seguir',728,118,f?34:40,'#fff',700,'center')});
at(pop(t,46.7),310,()=>{rr(x,40,235,820,150,75,'#fff8ee');const n=Math.floor(cl((t-47.0)*13,0,5));txt(x,'VIDEO'.slice(0,n)+(t%.5<.25&&t<47.9?'|':''),100,334,66,'#17141f',800);rr(x,600,266,228,88,44,t>47.8?'#c9552b':OR);txt(x,'Publicar',714,324,42,'#fff',700,'center')});
at(pop(t,48.2),600,()=>{rr(x,40,440,820,330,38,'#17141f');rr(x,72,470,430,76,24,'#332d42');txt(x,'Aquí tienes los prompts',94,520,34,'#fff',600);rr(x,72,570,756,170,26,'#fff8ee');rr(x,98,596,118,118,18,'#d8452e');txt(x,'PDF',157,668,40,'#fff',800,'center');txt(x,'Los 4 prompts',246,650,50,'#17141f',800);txt(x,'Guía paso a paso',246,702,34,'#6a6070',600)});uiC.tx.needsUpdate=true};
// ---------- cámara
const K=[[0,0,2.7,8.6,0,1.45,0],[1.9,0,3.0,7.9,0,1.3,0],[4.2,.5,3.4,7.0,0,1.0,0],[6.6,-.5,3.3,7.2,0,1.05,0],[7.6,-.4,2.6,7.8,0,1.1,0],[10.6,.3,2.8,8.4,0,1.4,0],
[11.4,7,2.5,7.8,7,1.35,0],[14.8,7.4,2.4,7.0,7,1.35,0],[15.5,7,2.6,8.3,7,1.45,0],[19.4,6.4,2.4,7.6,7,1.35,0],[20.4,7.2,2.7,8.2,7,1.5,0],[24.3,7.5,2.4,7.3,7,1.5,0],
[25.2,14,2.4,8.7,14,1.5,0],[28.6,14.4,2.1,7.9,14.05,1.45,0],[29.6,13.9,2.3,8.4,14,1.45,0],[34.9,14.1,2.2,8.1,14,1.45,0],[36.1,19,3.1,8,19,1.6,0],[39.4,18.2,2.9,7.4,19,1.5,0],[41.9,19.7,3,7.8,19,1.65,0],[42.7,25,2.2,8.4,25,1.35,0],[45.4,25.3,2.1,7.8,25,1.3,0],[46.2,25,2.1,8.4,25,1.45,0],[52.5,24.8,2.1,7.9,25,1.42,0]];
const cam=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],k=ramp(t,a[0],b[0]),v=a.map((q,j)=>lerp(q,b[j],k));C.position.set(v[1]+Math.sin(t*.7)*.06,v[2]+Math.sin(t*.5)*.05,v[3]);C.lookAt(v[4],v[5],v[6]);return v[4]};
// ---------- subtítulos (*clave* ; color o=naranja s=azul gris w=blanco)
const CAP=[[0,'¿Qué pasa'],[.5,'si te grabas'],[1.22,'con el *celular*','w'],[1.92,'y *Claude*','o'],[2.5,'te hace toda'],[3.18,'la *animación*?','o'],[4.8,'Pues eso es'],[5.56,'lo que estás *viendo*','w'],[7,'Esta *mesa*','o'],[8.08,'estas *luces*','o'],[8.74,'y estas *letras*','o'],[9.68,'son *código*','w'],[11.02,'Se hace en'],[11.72,'*Claude Code*','o'],[12.42,'y no tienes'],[13.34,'que saber *programar*','s'],[15.06,'*Uno*','o'],[15.82,'le subes un video'],[16.68,'que te *guste*','w'],[17.46,'y le pides'],[18.06,'que analice'],[18.76,'el *estilo*','o'],[19.95,'*Dos*','o'],[20.78,'le pides un *guion*','o'],[21.68,'de *45 segundos*','w'],[23.28,'con tu *tema*','w'],[24.9,'*Tres*','o'],[25.62,'te *grabas* leyéndolo','w'],[26.78,'con buena *luz*','o'],[27.86,'y sin *eco*','s'],[29.25,'*Cuatro*','o'],[30.08,'subes tu *grabación*','w'],[31.08,'y le pides'],[31.74,'la escena en *3D*','o'],[33.5,'los *subtítulos*','o'],[34.3,'y los *sonidos*','o'],[35.68,'Y *ojo*:','w'],[36.5,'la primera versión'],[37.4,'casi nunca'],[38.16,'queda *perfecta*','s'],[39.7,'Le dices'],[40.12,'qué *cambiar*','w'],[40.72,'y lo *corrige*','o'],[42.4,'¿No quieres salir'],[43.16,'en *cámara*?','s'],[44.24,'Usa solo'],[44.84,'tu *voz*','o'],[45.86,'*Sígueme*','o'],[46.76,'comenta *VIDEO*','w'],[48.06,'y te mando'],[48.54,'los *prompts* que usé','o'],[49.74,'*paso a paso*','o']];
const ENDS=[4.15,6.7,10.7,14.6,19.55,24.5,28.75,35.1,39.2,42,45.55,60];
const out=document.getElementById('out').getContext('2d');out.imageSmoothingQuality='high';const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
const pill=(x,parts,cx,y,sz,col,k)=>{x.font=`800 ${sz}px Inter`;x.textBaseline='alphabetic';const sp=sz*.26,ws=parts.map(p=>x.measureText(p.s).width+(p.k?sz*.5:0));const tot=ws.reduce((a,b)=>a+b,0)+sp*(parts.length-1);const fit=Math.min(1,900/tot);x.save();x.translate(cx,y);x.scale(fit,fit);let a=-tot/2;x.textAlign='left';parts.forEach((p,i)=>{if(p.k){x.save();x.translate(a+ws[i]/2,-sz*.36);x.scale(k,k);x.transform(1,0,-.12,1,0,0);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=18;rr(x,-ws[i]/2,-sz*.66,ws[i],sz*1.32,sz*.16,{o:'#f0602f',s:SL,w:'#fff'}[col]);x.restore();x.save();x.translate(a+ws[i]/2,0);x.fillStyle=col=='o'?'#fff':'#191322';x.textAlign='center';x.fillText(p.s,0,0);x.restore()}else{x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=16;x.fillStyle='#fff';x.fillText(p.s,a,0);x.shadowBlur=0}a+=ws[i]+(parts[i+1]&&/^[?:]$/.test(parts[i+1].s)?sp*.15:sp)});x.restore()};
const parse=s=>s.split(/(\*[^*]+\*[?:]?)/).map(q=>q.trim()).filter(Boolean).flatMap(q=>q[0]=='*'?[{s:q.replace(/\*/g,'').replace(/[?:]$/,'').toUpperCase(),k:1},...(/[?:]$/.test(q)?[{s:q.at(-1)}]:[])]:[{s:q}]);
const tag=(x,s,cx,cy,k,al=1)=>{if(k<=0||al<=0)return;x.save();x.globalAlpha=al;x.translate(cx,cy);x.scale(k,k);x.font='600 36px "DejaVu Sans Mono"';const w=x.measureText(s).width+56;rr(x,-w/2,-38,w,76,16,'rgba(16,13,26,.92)');x.strokeStyle=OR;x.lineWidth=3;x.stroke();x.fillStyle='#ffd3a8';x.textAlign='center';x.fillText(s,0,13);x.restore()};
const wire=new THREE.MeshBasicMaterial({color:'#ff9a5c',wireframe:true});
window.DUR=52.2;
window.draw=t=>{
 const cx=cam(t);key.position.set(cx+3.2,7.5,5);key.target.position.set(cx,0,0);rim.position.set(cx-2.8,2.6,-1.8);cool.position.set(cx+3,3,-2.2);
 // luces: responden a "luces"
 const lb=t>8.2&&t<8.95?(Math.floor((t-8.2)*8)%2?1.9:.12):1;bulbs.forEach((b,i)=>{const f=lb*(.9+.1*Math.sin(t*2+i));b.material.emissiveIntensity=.85*f;b.g.material.opacity=.5*f});key.intensity=2.3*(.45+.55*Math.min(lb,1.2));rim.intensity=30*lb;
 bok.forEach((m,i)=>m.position.y=m.b+Math.sin(t*.35+i)*.18);
 const near=x=>Math.abs(cx-x)<4.6;
 // 0
 const s0=near(0);[monG,p0,w0,pg,moon].forEach(o=>o.visible=s0);sp0.visible=s0;if(s0){if(t<1.6)drawMon(t);const mo=ramp(t,1.0,1.75);monG.position.set(0,-mo*3.2,-1.5-mo*.6);monG.rotation.x=-mo*.5;monG.visible=mo<1;const pin=pop(t,1.15,.5);p0.scale.setScalar(Math.max(.001,1.12*pin));const d=ramp(t,1.75,2.25);sp0.position.set(0,lerp(1.95,.35,d*d),lerp(.2,.55,d));sp0.rotation.z=t*1.3;sp0.scale.setScalar(Math.max(.001,pop(t,.95,.4)*.95*(1-ramp(t,2.15,2.4))));
  const wk=pop(t,2.3,.8);w0.visible=wk>0;w0.scale.setScalar(Math.max(.001,wk*1.12));w0.position.y=.4+Math.sin(t*1.6)*.05;w0.rotation.y=t*.28;w0.h.forEach((h,i)=>h.scale.set(1,Math.max(.001,pop(t,2.75+i*.22,.5)),1));w0.tr.forEach((h,i)=>h.scale.setScalar(Math.max(.001,pop(t,3.05+i*.1,.4))));pg.material.opacity=.5*ramp(t,1.2,2.2);const mk=pop(t,3.4,.5);moon.scale.setScalar(Math.max(.001,mk));moon.position.set(Math.cos(t*.9)*1.35,1.75,.5+Math.sin(t*.9)*.9)}
 // 7
 const s7=near(7);[lap,br,sp1,card,lup,sheet].forEach(o=>o.visible=s7);if(s7){lid.rotation.x=lerp(1.5,-.2,ramp(t,11.0,11.75));drawLap(t);
  const bk=pop(t,12.5,.4)*(1-ramp(t,14.0,14.45));br.scale.setScalar(Math.max(.001,bk));br.rotation.set(0,Math.sin(t*2)*.3,ramp(t,13.8,14.4)*2);br.position.y=2.95-ramp(t,13.8,14.4)*.6;br.visible=bk>.01;const sk=pop(t,11.7,.4)*(1-ramp(t,12.3,12.55));sp1.visible=sk>.01;sp1.scale.setScalar(Math.max(.001,sk*.7));sp1.position.y=2.95;sp1.rotation.z=t;
  const cu=ramp(t,15.7,16.35),co=ramp(t,19.45,19.85);card.visible=cu>0&&co<1;card.position.set(7.52+co*3,lerp(5,.86,cu*cu),1.05);card.rotation.set(-.12,-.22+Math.sin(t*1.5)*.05,.05);card.scale.setScalar(1);
  const lk=pop(t,17.1,.4)*(1-co);lup.visible=lk>.01;lup.scale.setScalar(Math.max(.001,lk));lup.position.set(7.52+Math.sin(t*2.6)*.27,.95+Math.cos(t*1.9)*.42,1.45);
  const sh=ramp(t,20.85,21.6);sheet.visible=sh>0&&t<24.9;sheet.position.set(7.35,lerp(0,1.78,sh),lerp(-.5,1.0,sh));sheet.rotation.set(-.12,-.15+Math.sin(t)*.05,0);sheet.scale.setScalar(lerp(.2,.88,sh));if(sh>0)drawSheet(t)}
 nums.forEach(o=>{const k=pop(t,o.a,.4)*(1-ramp(t,o.b,o.b+.3));o.visible=k>.01;o.scale.setScalar(Math.max(.001,k));o.rotation.y=Math.sin(t*1.8)*.35});
 // 14
 const s14=near(14);[stand,mic,b1,b2,b3].forEach(o=>o.visible=s14);if(s14){drawRec(t);const on=ramp(t,27.45,27.7);ringM.emissiveIntensity=.12+on*.9;ringG.material.opacity=on*.55;const out4=ramp(t,29.3,29.9);ring.visible=out4<1;ring.position.y=1.62+out4*4;ringG.position.y=ring.position.y;mic.scale.setScalar(Math.max(.001,pop(t,25.6,.5)*(1-ramp(t,29.2,29.7))));mic.visible=t<29.7;eco.forEach((e,i)=>{const f=(t*.9+i/3)%1;e.scale.setScalar(.6+f*1.5);e.material.opacity=(1-f)*.8*(1-ramp(t,28.2,28.55))*ramp(t,25.9,26.3)});rp.rotation.y=Math.sin(t*.9)*.12;
  const tele=(b,a,dx,dy)=>{const k=ramp(t,a-.35,a+.05);b.visible=k>0;b.position.set(b.hx+dx*(1-k),b.hy+dy*(1-k)+Math.sin(t*2+a)*.04,.35);b.rotation.set((1-k)*3,(1-k)*4+Math.sin(t*1.5+a)*.18,0);b.scale.setScalar(.86+pulse(t,a+.05,.3)*.2)};tele(b1,32.6,-3,2);tele(b2,33.75,3,2);tele(b3,34.8,-3,-.3);bb.forEach((q,i)=>q.scale.y=.45+.55*Math.abs(Math.sin(t*7+i*1.3)))}
 // 19
 const s19=near(19);[w1,base,bub].forEach(o=>o.visible=s19);if(s19){w1.rotation.y=-.35+Math.sin(t*.5)*.3;const f=ramp(t,41.15,41.45),wob=pulse(t,41.4,.5)*Math.sin((t-41.4)*22)*.12;w1.h[1].rotation.z=lerp(-.5+Math.sin(t*3)*.05,0,f)+wob;w1.h[1].position.y=.18-(1-f)*.03;const k=pop(t,39.7,.4)*(1-ramp(t,41.9,42.2));bub.visible=k>.01;bub.scale.setScalar(Math.max(.001,k));if(k>0)drawBub(t)}
 // 25
 const s25=near(25);[fig,vf,no,ui,sp2].forEach(o=>o.visible=s25);wave.forEach(o=>o.visible=s25);if(s25){const f=ramp(t,44.2,44.75);fig.visible=f<1;fig.scale.set(1+f*.6,Math.max(.001,1-f),1);fig.position.y=f*1.3;fig.rotation.y=Math.sin(t*1.3)*.2;vf.visible=t<44.3;vf.scale.setScalar(1.05+Math.sin(t*3)*.02);const nk=pop(t,43.4,.3);no.visible=nk>0&&t<44.35;no.scale.set(Math.max(.001,nk),1,1);const wo=ramp(t,45.5,45.9);wave.forEach((o,i)=>{o.visible=f>0&&wo<1;const e=1-Math.abs(i-8)/10;o.scale.set(1,Math.max(.02,f*(1-wo)*e*(.25+1.75*Math.abs(Math.sin(t*6.5+i*.9)*Math.cos(t*3.1+i*.5)))),1)});ui.visible=t>45.75;if(ui.visible){drawUI(t);ui.rotation.y=Math.sin(t*.9)*.06}sp2.visible=false}
 // chispas y ondas
 const rec=HITS.filter(h=>t>=h[0]).slice(-2).reverse();burst.visible=false;rings.forEach(r=>r.visible=false);rec.forEach((h,i)=>{const a=t-h[0];if(a<1.1){const r=rings[i];r.visible=true;r.position.set(h[1],.02,h[3]);r.scale.setScalar(.4+a*4.2);r.material.opacity=.85*(1-a/1.1)}});if(rec[0]&&t-rec[0][0]<1){const h=rec[0],a=t-h[0],p=burst.geometry.attributes.position;burst.d.forEach(([g,v,u],i)=>p.setXYZ(i,h[1]+Math.cos(g)*v*a*1.4,Math.max(.02,h[2]+u*a-3.6*a*a),h[3]+Math.sin(g)*v*a));p.needsUpdate=true;burst.visible=true;burst.material.opacity=1-a}
 // render + modo código
 R.setScissorTest(false);R.setViewport(0,0,GW,GH);R.render(S,C);
 const wk=ramp(t,9.75,10.15)*(1-ramp(t,10.65,11.0));
 out.globalCompositeOperation='source-over';out.filter='none';out.globalAlpha=1;out.drawImage(R.domElement,0,0,W,H);
 bx.filter='brightness(.72) contrast(2.6) blur(3px)';bx.drawImage(R.domElement,0,0,135,240);out.globalCompositeOperation='lighter';out.globalAlpha=.24;out.drawImage(bl,0,0,W,H);out.globalCompositeOperation='source-over';out.globalAlpha=1;
 if(wk>0){const hide=[refl,...bok,burst,...rings,...bulbs.map(b=>b.g),pg],v=hide.map(o=>o.visible);hide.forEach(o=>o.visible=false);const bg=S.background;S.background=new THREE.Color('#0d0a18');S.overrideMaterial=wire;R.render(S,C);S.overrideMaterial=null;S.background=bg;hide.forEach((o,i)=>o.visible=v[i]);const y=H*wk;out.save();out.beginPath();out.rect(0,0,W,y);out.clip();out.drawImage(R.domElement,0,0,W,H);out.font='500 25px "DejaVu Sans Mono"';out.textAlign='left';for(let i=0;i<46;i++){out.fillStyle=i%5?'rgba(255,200,160,.34)':'rgba(143,190,255,.5)';out.fillText(src[(i+28+Math.floor(t*9))%src.length].trim().slice(0,68),36,60+i*42)}out.restore();if(wk<1){out.fillStyle='#ffd9b0';out.shadowColor=OR;out.shadowBlur=40;out.fillRect(0,y-3,W,6);out.shadowBlur=0}}
 // viñeta
 let g=out.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(8,5,18,.45)');g.addColorStop(.14,'rgba(8,5,18,0)');g.addColorStop(.62,'rgba(8,5,18,0)');g.addColorStop(1,'rgba(8,5,18,.8)');out.fillStyle=g;out.fillRect(0,0,W,H);
 // etiquetas de código reales
 const tg=(a,b,s,x,y)=>tag(out,s,x,y,pop(t,a,.3),1-ramp(t,b,b+.2));tg(7.1,8.0,'new BoxGeometry(66, .02, 8.4)',540,1500);tg(8.25,8.85,"new PointLight('#ff6a3a', 30)",540,520);tg(9.1,9.7,"fillText('LETRAS')",540,1470);
 // título gancho
 if(t<4.5){const al=1-ramp(t,4.1,4.45);out.globalAlpha=al;pill(out,[{s:'Editor fuera.',k:t<.95}],540,330,84,'s',1);const k=pop(t,.95,.35);if(k>0){out.save();out.translate(540,470);out.scale(k,k);pill(out,[{s:'Claude dentro.',k:1}],0,0,84,'o',1);out.restore()}out.globalAlpha=1}
 // subtítulo
 let i=CAP.length-1;while(i>=0&&CAP[i][0]>t+.04)i--;if(i>=0){const c=CAP[i],e=ENDS.find(q=>q>c[0]);if(t<e){const k=.8+.2*pop(t+.04,c[0],.22);pill(out,parse(c[1]),540,1375,78,c[2]||'w',k)}}
};
window.draw(0);window.ready=true;
