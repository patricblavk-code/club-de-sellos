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
const S=new THREE.Scene();S.background=new THREE.Color('#0c4a6e');
S.fog=new THREE.Fog('#0e5a7c',11,30);S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.32;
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
// ---------- escenario: fondo del mar
{const c=cvs(2048,820),x=c.x,g=x.createLinearGradient(0,0,0,820);[[0,'#2fa6b8'],[.3,'#14718f'],[.65,'#0c4a6e'],[1,'#0a2f4f']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,0,2048,820);x.filter='blur(5px)';
for(let k=0;k<2;k++){x.fillStyle=k?'#093049':'#0d4865';for(let i=-40;i<2090;i+=70+rnd()*60){const h=(k?70:150)+rnd()*150;x.beginPath();x.ellipse(i,830,50+rnd()*70,h,0,0,7);x.fill()}}
plane(c.tx,66,13.4,13,3.6,-8,S)}
const rays=[];{const c=cvs(128,512),x=c.x;const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'rgba(190,255,250,.9)');g.addColorStop(1,'rgba(190,255,250,0)');x.filter='blur(10px)';x.fillStyle=g;x.beginPath();x.moveTo(50,0);x.lineTo(78,0);x.lineTo(112,512);x.lineTo(16,512);x.fill();for(let i=0;i<30;i++){const m=plane(c.tx,1.6+rnd()*1.8,9,-9+i*1.75,3.6,-6+rnd()*3,S,{transparent:true,opacity:.2,blending:THREE.AdditiveBlending});m.rotation.z=-.22;m.f=rnd()*6;rays.push(m)}}
const sand=cvs(1024,512);{const x=sand.x;x.fillStyle='#b99a6c';x.fillRect(0,0,1024,512);for(let i=0;i<34;i++){x.strokeStyle=i%2?'rgba(90,66,40,.2)':'rgba(255,232,184,.2)';x.lineWidth=5;x.beginPath();for(let a=0;a<=1024;a+=16)x.lineTo(a,i*15.4+Math.sin(a/1024*6.283*3+i*.8)*6);x.stroke()}for(let i=0;i<4000;i++){x.fillStyle=rnd()<.5?'rgba(60,42,28,.25)':'rgba(255,240,205,.25)';x.fillRect(rnd()*1024,rnd()*512,2,2)}}
sand.tx.wrapS=THREE.RepeatWrapping;sand.tx.repeat.set(9,1);
const table=mesh(new THREE.BoxGeometry(70,.3,12),mat('#fff',{map:sand.tx,roughness:.95}),13,-.15,-1);table.castShadow=false;
const bulbs=[],bok=[];for(let i=0;i<130;i++){const s=.03+rnd()*.09,m=mesh(new THREE.SphereGeometry(s,12,10),new THREE.MeshStandardMaterial({color:'#c8fbff',roughness:.05,transparent:true,opacity:.42,depthWrite:false}),-6+rnd()*48,0,-4+rnd()*4,S,false);m.v=.35+rnd()*.5;m.f=rnd()*7;bok.push(m)}
const weeds=[];const weed=(x,z,n,c)=>{for(let i=0;i<n;i++){const g=grp(x+(rnd()-.5)*.9,0,z+(rnd()-.5)*.5);const h=5+Math.floor(rnd()*4);let p=g;for(let k=0;k<h;k++){const q=grp(0,k?.3:0,0,p);const l=mesh(new THREE.SphereGeometry(.13,8,6),mat(c),0,.15,0,q);l.scale.set(1-.07*k,1.6,.3);q.f=k*.5+i;weeds.push(q);p=q}}};
const coral=(x,z,c,s=1)=>{const g=grp(x,0,z);g.scale.setScalar(s);const m=mat(c,{roughness:.7});const br=(p,l,r,d)=>{mesh(new THREE.CapsuleGeometry(r,l,4,10),m,0,l/2,0,p);if(d)for(let i=0;i<3;i++){const q=grp(0,l*.9,0,p);q.rotation.set((rnd()-.5)*1.1,rnd()*6,(rnd()-.5)*1.5);br(q,l*.72,r*.72,d-1)}};br(g,.5,.1,2)};
const rock=(x,z,s)=>{const m=mesh(new THREE.IcosahedronGeometry(s,1),mat('#4a6272',{roughness:.9,flatShading:true}),x,s*.3,z);m.scale.y=.7;m.rotation.y=rnd()*6};
for(let i=0;i<13;i++){const x=-4+i*3.6;weed(x-1.5,-3.1,3,i%2?'#2f9e75':'#7fae3c');coral(x+.3,-3.5,['#ff7a5c','#ffb03b','#c86bd6'][i%3],.85+rnd()*.4);rock(x+1.5,-3.2,.45+rnd()*.35)}
// luces
S.add(new THREE.HemisphereLight('#9beaff','#6b5a3c',.85));
const key=new THREE.DirectionalLight('#fff0d2',2.2);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:20});key.shadow.bias=-.001;key.shadow.radius=3;S.add(key,key.target);
const rim=new THREE.PointLight('#ff8fc0',22,12);S.add(rim);const cool=new THREE.PointLight('#4fe0ff',18,12);S.add(cool);
// ---------- piezas
const spark=(s,p,x,y,z)=>{const g=grp(x,y,z,p),m=glowM(OR,1.1);for(let i=0;i<11;i++){const a=i/11*6.283,L=i%2?.42:.52,r=mesh(new THREE.CapsuleGeometry(.055,L,4,8),m,Math.sin(a)*(L/2+.06),Math.cos(a)*(L/2+.06),0,g,false);r.rotation.z=-a}glow('#ff6a2a',2.6,0,0,-.1,g,.55);g.scale.setScalar(s);g.s=s;return g};
const parts=(n,c)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));const o=new THREE.Points(g,new THREE.PointsMaterial({color:c,size:.11,map:gt.tx,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));o.frustumCulled=false;S.add(o);o.d=[...Array(n)].map(()=>[rnd()*6.283,.5+rnd()*2,1.5+rnd()*3.2,rnd()]);return o};
const burst=parts(90,'#ffb066'),rings=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.94,1,72),new THREE.MeshBasicMaterial({color:'#ff9a55',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=3;S.add(m);return m});
const phone=(tx,s,p,x,y,z)=>{const g=grp(x,y,z,p);mesh(new RB(1.1,2.2,.11,4,.05),mat('#15161c',{metalness:.6,roughness:.25}),0,0,0,g);plane(tx,1.02,2.12,0,0,.058,g);g.scale.setScalar(s);return g};
const HITS=[[.1,0,1.7,.6],[3.15,0,1.7,.6],[5.45,0,1.3,.6],[12.45,5,1.5,.8],[16.4,8.8,2.6,.6],[21.9,17,1.7,.8],[25.7,17.8,1.6,.8],[30.3,24,2.6,.6],[36.25,24,3.1,.4],[39.6,24,1.6,.8],[46.4,37,2.6,.5]];
const vis=(o,k)=>{o.visible=k>.01;o.scale.setScalar(Math.max(.001,k)*(o.s||1))};
const tagP=(w,h,pw,x,y,z,draw)=>{const c=cvs(w,h);draw(c.x);const g=grp(x,y,z);plane(c.tx,pw,pw*h/w,0,0,0,g,{transparent:true,fog:false});return g};
const lab=(s,pw,x,y,z,bg='rgba(6,28,44,.94)',fc='#d8f8ff')=>{const w=90+s.length*52;return tagP(w,130,pw,x,y,z,q=>{rr(q,5,5,w-10,120,42,bg);q.strokeStyle='rgba(255,255,255,.75)';q.lineWidth=4;q.stroke();txt(q,s,w/2,90,72,fc,800,'center')})};
// ---------- corazones
const hG=(()=>{const s=new THREE.Shape();s.moveTo(0,-.5);s.bezierCurveTo(-.75,.0,-.55,.52,-.25,.5);s.bezierCurveTo(-.08,.48,0,.34,0,.27);s.bezierCurveTo(0,.34,.08,.48,.25,.5);s.bezierCurveTo(.55,.52,.75,.0,0,-.5);const g=new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelSize:.09,bevelThickness:.1,bevelSegments:6,curveSegments:18});g.center();return g})();
const mkH=(p,x,y,z,s)=>{const g=grp(x,y,z,p);g.s=s;g.m=mat('#f0304a',{roughness:.25,emissive:'#7a0818',emissiveIntensity:.7});mesh(hG,g.m,0,0,0,g);return g};
const RED=new THREE.Color('#f0304a'),GRY=new THREE.Color('#7d8894'),ERD=new THREE.Color('#7a0818'),BLK=new THREE.Color('#10151a');
const beat=t=>{const f=(t*1.35)%1;return 1+.16*Math.exp(-f*9)+.09*Math.exp(-Math.abs(f-.28)*16)};
const stopH=(h,k)=>{h.m.color.copy(RED).lerp(GRY,k);h.m.emissive.copy(ERD).lerp(BLK,k)};
const big3=[-1,0,1].map(q=>mkH(S,q*.9,q?1.6:2.15,.8,q?.56:.76));
// ---------- pulpo
const PC='#e8507f',O=grp(0,0,0);const oM=mat(PC,{roughness:.32}),bM=mat(PC,{roughness:.3,transparent:true}),sM=mat('#ffc4d2',{roughness:.5});
const B=grp(0,0,0,O);const mantle=mesh(new THREE.SphereGeometry(.68,40,30),bM,0,1.62,-.12,B);mantle.scale.set(1,1.22,.95);const head=mesh(new THREE.SphereGeometry(.5,36,26),oM,0,.82,0,B);head.scale.set(1.12,.92,1);
[[-.3,2.05,.42,.09],[.22,2.2,.36,.07],[.42,1.9,.36,.1],[-.1,2.32,.22,.06]].forEach(a=>{const m=mesh(new THREE.SphereGeometry(a[3],12,10),mat('#f589a8'),a[0],a[1],a[2],B,false);m.scale.z=.5;m.sp=1;(B.sp=B.sp||[]).push(m)});
const eyes=[-1,1].map(q=>{const g=grp(q*.31,1.02,.4,B);mesh(new THREE.SphereGeometry(.225,24,18),mat('#fff',{roughness:.12}),0,0,0,g);g.p=grp(0,0,0,g);const m=mesh(new THREE.SphereGeometry(.13,18,14),mat('#1d1226',{roughness:.1}),0,0,.135,g.p,false);m.scale.set(1,.8,.8);mesh(new THREE.SphereGeometry(.036,8,8),glowM('#fff'),.05,.05,.235,g.p,false);g.l=mesh(new THREE.SphereGeometry(.24,24,12,0,6.3,0,1.45),oM,0,0,0,g,false);g.l.rotation.x=-.35;return g});
const smile=mesh(new THREE.TorusGeometry(.11,.024,8,18,Math.PI),mat('#7a1f3c'),0,.72,.475,B,false);smile.rotation.z=Math.PI;
const hIn=[mkH(B,-.3,1.55,.12,.27),mkH(B,.3,1.55,.12,.27),mkH(B,0,1.38,.3,.38)];
const gill=[-1,1].map(q=>{const g=grp(q*.42,1.95,.05,B);g.rotation.z=-q*.35;for(let i=0;i<7;i++){const m=mesh(new THREE.CapsuleGeometry(.022,.24-.02*Math.abs(i-3),4,8),mat('#7fe6ff',{emissive:'#1e7fa0',emissiveIntensity:.7}),0,(i-3)*.075,0,g,false);m.rotation.z=1.57+q*.35}return g});
const flowM=glowM('#48c8ff'),flow=[...Array(30)].map(()=>mesh(new THREE.SphereGeometry(.03,8,6),flowM,0,0,0,B,false));
const NR=28,MR=12,arms=[...Array(8)].map((_,i)=>{const g=new THREE.BufferGeometry(),n=(NR+1)*(MR+1);g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n*3),3));const id=[];for(let j=0;j<NR;j++)for(let k=0;k<MR;k++){const a=j*(MR+1)+k,b=a+MR+1;id.push(a,b,a+1,b,b+1,a+1)}g.setIndex(id);const m=mesh(g,oM,0,0,0,O);m.frustumCulled=false;return {g,a:(i+.5)/8*6.283,i,lift:0,tip:new THREE.Vector3(),tp:0,ty:0}});
const suck=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),sM,8*32);suck.frustumCulled=false;O.add(suck);
const neu=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),glowM('#fff27a',.85),8*20);neu.frustumCulled=false;O.add(neu);
const MM=new THREE.Matrix4();
const poseArms=(t,o)=>{const {swim=0,wav=1,neuK=0,spd=2.2,L=1.75}=o;let si=0,ni=0;arms.forEach(A=>{const P=A.g.attributes.position.array,Q=A.g.attributes.normal.array;let x=Math.cos(A.a)*.33,y=.5,z=Math.sin(A.a)*.33;const ds=L/NR,pu=.5+.5*Math.sin(t*5.2);for(let j=0;j<=NR;j++){const s=j/NR;
 const pr=-1.15*(1-ramp(s,.05,.42))+2.6*Math.pow(Math.max(0,s-.62)/.38,1.4)*(.7+.3*Math.sin(t*1.7+A.i*2));
 const ps=-1.5+(.25+.75*pu)*(1-s)*.95+Math.sin(t*5.2-s*4+A.i)*.12;
 const pl=-.35+1.75*ramp(s,0,.35)+Math.sin(t*4.2-s*4.5+A.i*1.9)*.42*s;
 let p=lerp(pr,ps,swim);p=lerp(p,pl,A.lift);
 const yw=A.a+Math.sin(t*spd-s*4.6+A.i*1.7)*.75*s*wav*(1-swim*.8);
 const r=.175*Math.pow(1-s,.75)+.028,cp=Math.cos(p),sp=Math.sin(p),cy=Math.cos(yw),sy=Math.sin(yw);
 const T=[cp*cy,sp,cp*sy],sd=[-sy,0,cy],up=[sd[1]*T[2]-sd[2]*T[1],sd[2]*T[0]-sd[0]*T[2],sd[0]*T[1]-sd[1]*T[0]];
 if(j){x+=T[0]*ds;y+=T[1]*ds;z+=T[2]*ds}
 if(swim<.05&&y<r)y=r;
 for(let k=0;k<=MR;k++){const h=k/MR*6.283,c=Math.cos(h),q=Math.sin(h),o3=(j*(MR+1)+k)*3;for(let e=0;e<3;e++){const n=sd[e]*c+up[e]*q;Q[o3+e]=n;P[o3+e]=[x,y,z][e]+n*r}}
 if(j>5&&j<=21)for(const w of[-.42,.42]){const rr2=r*.3;MM.makeScale(rr2,rr2,rr2);MM.setPosition(x+(-up[0]*.88+sd[0]*w)*r,y+(-up[1]*.88+sd[1]*w)*r,z+(-up[2]*.88+sd[2]*w)*r);suck.setMatrixAt(si++,MM)}
 if(j>2&&j<=22){const on=cl(neuK*24-j+2)*(.7+.5*Math.sin(t*9-j*.9+A.i)),q=Math.max(.0001,.052*on);MM.makeScale(q,q,q);MM.setPosition(x+(up[0]*.95+sd[0]*Math.sin(j*2.3)*.5)*r,y+(up[1]*.95+sd[1]*Math.sin(j*2.3)*.5)*r,z+(up[2]*.95+sd[2]*Math.sin(j*2.3)*.5)*r);neu.setMatrixAt(ni++,MM)}
 if(j==NR-3){A.tip.set(x,y,z);A.tp=p;A.ty=yw}}
 A.g.attributes.position.needsUpdate=A.g.attributes.normal.needsUpdate=true});suck.instanceMatrix.needsUpdate=neu.instanceMatrix.needsUpdate=true;neu.visible=neuK>0};
// ---------- sangre
const dropG=(()=>{const p=[];for(let i=0;i<=30;i++){const a=i/30*Math.PI,r=Math.sin(a)*.6*Math.pow(Math.sin(a/2+.0001),1.0);p.push(new THREE.Vector2(Math.max(0,r),Math.cos(a)*.85))}return new THREE.LatheGeometry(p.reverse(),40)})();
const mkD=(c,s,z)=>{const g=grp();const m=mat(c,{roughness:.08,metalness:.1,emissive:c,emissiveIntensity:.18,side:THREE.DoubleSide});mesh(dropG,m,0,0,0,g);g.m=m;const w=mesh(new THREE.SphereGeometry(.1,12,10),glowM('#fff'),-.2,.02,.44,g,false);w.scale.set(.7,1.5,.3);if(s)t3(s,.42,mat('#fff',{roughness:.4}),g,0,-.3,.6,.08);return g};
const dA=mkD('#9fb4c0'),qD=t3('?',.62,mat('#fff'),dA,0,-.3,.6,.08),dR=mkD('#e02a3c','Fe'),dB=mkD('#1f6dff','Cu');const G1=new THREE.Color('#9fb4c0'),BLU=new THREE.Color('#1f6dff');
const lA=lab('AZUL',1.1,17,3.1,.8,'#1f6dff','#fff'),lR=lab('HIERRO',1.15,16.36,3.0,.8,'#c22334','#fff'),lB=lab('COBRE',1.05,17.64,3.0,.8,'#1f5fe0','#fff');
const mini=mkH(S,16.22,.5,1.0,.001);mini.visible=false;
// ---------- etiquetas y cerebro
const lG=[lab('BRANQUIA',.86,4.42,2.95,.9),lab('BRANQUIA',.86,5.58,2.95,.9)],lC=lab('RESTO DEL CUERPO',1.5,5,.62,1.35);
const t23=t3('2/3',.78,glowM('#fff27a'),S,24,3.15,.3,.2);
const brain=grp(24,3.2,.35);{const m=mat('#ffb3c4',{roughness:.5});for(let i=0;i<26;i++){const a=i*2.4,h=1-2*(i+.5)/26,r=Math.sqrt(1-h*h);const q=mesh(new THREE.SphereGeometry(.15,12,10),m,Math.cos(a)*r*.36,h*.26,Math.sin(a)*r*.3,brain,false)}}
const brX=[1,-1].map(q=>{const b=mesh(new RB(1.35,.14,.08,2,.04),glowM('#ff4038'),24,3.2,.95,S,false);b.rotation.z=q*.7;return b});
const shell=grp(25.05,0,1.45);{const m=mat('#ffd9a0',{roughness:.4});for(let i=0;i<7;i++){const q=mesh(new THREE.SphereGeometry(.2,12,8),i%2?m:mat('#f2a06a'),0,.18,0,shell);q.scale.set(.3,1.2,.35);q.rotation.z=(i-3)*.32;q.position.x=-(i-3)*.075}}
const shrimp=grp(22.95,0,1.45);{const m=mat('#ff8a4a',{roughness:.35});for(let i=0;i<7;i++){const a=-.4+i*.42;mesh(new THREE.SphereGeometry(.13-.011*i,12,10),m,Math.cos(a)*.24,.3+Math.sin(a)*.24,0,shrimp)}mesh(new THREE.SphereGeometry(.03,8,8),mat('#111'),.26,.26,.11,shrimp)}
const w3=['TOCAR','SABOREAR','MOVERSE'].map((s,i)=>lab(s,[.9,1.25,1.15][i],24+[-.82,0,.76][i],[2.95,3.4,2.95][i],.9,['#e8507f','#ff7a3d','#1c9a86'][i],'#fff'));
const cap=arms.map((A,i)=>{const g=grp(0,0,0,O),y=mat(['#ffc62e','#ff7a3d','#4fd0a0','#6fb8ff'][i%4],{roughness:.35});mesh(new THREE.SphereGeometry(.155,18,10,0,6.3,0,1.57),y,0,.1,0,g);mesh(new THREE.CylinderGeometry(.2,.2,.025,20),y,0,.1,0,g);mesh(new THREE.SphereGeometry(.13,14,12),oM,0,.02,0,g);[-.055,.055].forEach(x=>{mesh(new THREE.SphereGeometry(.05,10,8),mat('#fff'),x,.04,.105,g,false);mesh(new THREE.SphereGeometry(.026,8,8),mat('#160e1e'),x+.008*(i%3-1),.04,.148,g,false)});return g});
// ---------- persona con brazos rebeldes
const D=grp(31,0,0);{const sk=mat('#d9956c'),co=mat('#2f9e8c',{roughness:.6});mesh(new THREE.CapsuleGeometry(.48,.6,8,26),co,0,.84,0,D);mesh(new THREE.BoxGeometry(1.0,.13,.99),mat('#ffd36a'),0,.72,0,D).scale.set(.98,1,.98);
const h=grp(0,1.98,0,D);D.hd=h;mesh(new THREE.SphereGeometry(.4,28,22),sk,0,0,0,h);const a=mesh(new THREE.SphereGeometry(.435,28,16,0,6.3,0,1.3),mat('#3a2418'),0,.05,-.05,h);a.rotation.x=-.3;D.ey=[-.15,.15].map(x=>{mesh(new THREE.SphereGeometry(.085,12,10),mat('#fff'),x,.04,.34,h,false);return mesh(new THREE.SphereGeometry(.045,10,8),mat('#20151f'),x,.04,.41,h,false)});mesh(new THREE.SphereGeometry(.07,14,10),mat('#6b1f22'),0,-.17,.36,h,false).scale.z=.4;
const gl=mesh(new THREE.SphereGeometry(.62,32,24),new THREE.MeshStandardMaterial({color:'#d6fbff',roughness:.04,transparent:true,opacity:.2,depthWrite:false}),0,.02,0,h,false);mesh(new THREE.TorusGeometry(.42,.06,10,32),mat('#c98a3a',{metalness:.7,roughness:.3}),0,-.45,0,h).rotation.x=1.57;
D.arm=[-1,1].map(q=>{const s=grp(q*.46,1.22,.05,D),seg=[];let p=s;for(let i=0;i<7;i++){const g=grp(0,i?-.2:0,0,p);mesh(new THREE.SphereGeometry(.125-.004*i,14,10),i<5?co:sk,0,0,0,g);mesh(new THREE.CapsuleGeometry(.115-.004*i,.12,4,12),i<5?co:sk,0,-.1,0,g);seg.push(g);p=g}const hd=grp(0,-.28,0,p);mesh(new THREE.SphereGeometry(.14,14,10),sk,0,0,0,hd);s.scale.setScalar(.88);s.seg=seg;s.hd=hd;return s});
const pz=grp(0,-.2,.05,D.arm[0].hd);const sl=mesh(new THREE.CylinderGeometry(.34,.34,.05,3),mat('#ffcf5a'),0,-.08,0,pz);sl.rotation.x=1.57;[[-.08,0],[.09,-.05],[0,-.2]].forEach(a=>mesh(new THREE.CylinderGeometry(.05,.05,.03,12),mat('#d3402c'),a[0],a[1],.035,pz,false).rotation.x=1.57);
const ph=mesh(new RB(.26,.46,.05,3,.03),mat('#15161c'),0,-.18,.05,D.arm[1].hd);mesh(new THREE.PlaneGeometry(.22,.4),glowM('#58d6ff'),0,0,.03,ph,false)}
const qs=[-1,1].map(q=>t3('?',.55,glowM(OR),S,31+q*.95,3.25,.2,.14));
// ---------- cierre
const uC=cvs(900,470),uP=plane(uC.tx,2.95,1.541,37,3.05,.4,S,{transparent:true,fog:false});
const drawU=t=>{const x=uC.x;x.clearRect(0,0,900,470);const at=(k,cy,f)=>{if(k<=0)return;x.save();x.translate(450,cy);x.scale(k,k);x.translate(-450,-cy);f();x.restore()};
at(pop(t,46.35),105,()=>{const f=t>46.95;rr(x,40,30,820,150,38,'#17141f');x.fillStyle=OR;x.beginPath();x.arc(120,105,46,0,7);x.fill();txt(x,'▶',122,124,48,'#fff',800,'center');txt(x,'Videos con Claude',190,122,46,'#fff',700);rr(x,628,64,200,82,41,f?'#3b3648':OR);txt(x,f?'Siguiendo':'Seguir',728,118,f?34:40,'#fff',700,'center')});
at(pop(t,47.3),320,()=>{rr(x,40,215,820,215,42,'#fff8ee');txt(x,'Comentarios',84,280,38,'#8a7f90',700);const s='Mis brazos harían…',n=Math.floor(cl((t-47.6)/1.1)*s.length);txt(x,s.slice(0,n)+(Math.sin(t*12)>0?'|':''),84,366,60,'#17141f',800)});uC.tx.needsUpdate=true};
// ---------- cámara y subtítulos
const K=[[0,0,2,7.6,0,1.55,0],[2.9,0.2,2,7,0,1.6,0],[4.9,0,2.2,8.2,0,1.6,0],[6.3,0,2.1,8.6,0,1.17,0],[8.3,5,2.2,8.2,5,1.22,0],[9.3,5,2.1,6.9,5,1.47,0],[13.6,5.1,2,6.5,5,1.32,0],[14.9,7,2.3,9,7.2,1.72,0],[17.9,12.4,2.3,9,12.6,1.72,0],[18.6,13.1,2,8.6,13,1.17,0],[19.9,15.2,2,8.4,15.2,1.17,0],[20.7,17,2,7.8,17,1.65,0],[26.1,17.1,2,7.4,17,1.65,0],[27.4,24,2.4,9,24,1.22,0],[29.3,24,3.1,8.4,24,1.12,0],[32.6,23.8,2.6,8.8,24,1.32,0],[38,24.2,2.3,8.8,24,1.42,0],[39.2,24,2.4,9,24,1.32,0],[42,24.1,2.2,7.9,24,1.27,0],[42.9,31,2,9.1,31,1.37,0],[45.9,31.2,1.9,8.3,31,1.42,0],[46.6,37,2,8.6,37,1.42,0],[50.5,37,2,8.1,37,1.42,0]];
const cam=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],k=ramp(t,a[0],b[0]),v=a.map((q,j)=>lerp(q,b[j],k));if(t>14.9&&t<17.9){const f=(t-14.9)/3;v[1]=lerp(7,12.4,f);v[4]=lerp(7.2,12.6,f)}C.position.set(v[1]+Math.sin(t*.7)*.08,v[2]+Math.sin(t*.55)*.07,v[3]);C.lookAt(v[4],v[5],v[6]);return v[4]};
const CAP=[[0,'Este animal tiene'],[1.04,'*tres corazones*','o'],[2.44,'Y uno puede'],[3.12,'*detenerse*','w'],[3.76,'cuando *nada*','o'],[5.14,'Es el *pulpo*','o'],[6.3,'Y eso es lo'],[7.04,'*menos raro*','w'],[8.42,'*Dos corazones*','o'],[9.36,'mandan sangre'],[10.24,'a las *branquias*','w'],[11.5,'El *tercero*','o'],[12.45,'al resto'],[13.04,'del *cuerpo*','w'],[14.36,'Al *nadar*','o'],[15.24,'ese tercero'],[16.0,'puede *dejar*','w'],[16.72,'de *latir*','w'],[17.12,'unos *momentos*','o'],[18.44,'Por eso prefiere'],[19.28,'*caminar*','o'],[20.5,'¿Y su *sangre*?','w'],[21.68,'Es *azul*','w'],[23.1,'La nuestra lleva'],[23.99,'*hierro*','o'],[24.76,'La suya lleva'],[25.67,'*cobre*','w'],[26.67,'Pero lo *más extraño*','o'],[27.75,'está en sus'],[28.39,'*brazos*','w'],[29.33,'Ahí tiene unas'],[30.23,'*dos terceras partes*','o'],[31.6,'de sus *neuronas*','w'],[33.1,'Cada brazo'],[33.75,'puede *tocar*','o'],[34.75,'*saborear*','o'],[35.45,'y *moverse*','o'],[36.0,'sin esperar *órdenes*','w'],[37.2,'del *cerebro*','w'],[38.42,'Es como tener'],[39.27,'*ocho ayudantes*','o'],[40.23,'que a veces'],[40.87,'*deciden solos*','w'],[42.62,'Si tus *brazos*','o'],[43.42,'pensaran *solos*','w'],[44.9,'¿qué harían'],[45.42,'*primero*?','o'],[46.42,'*Sígueme*','o'],[47.02,'y te leo en'],[47.74,'los *comentarios*','o']];
const ENDS=[4.75,6.15,8.15,11.4,14.0,18.25,20.2,21.45,22.7,26.4,29.2,32.95,38.2,42.4,46.2,60];
const out=document.getElementById('out').getContext('2d');out.imageSmoothingQuality='high';const bl=document.createElement('canvas');bl.width=135;bl.height=240;const bx=bl.getContext('2d');
const pill=(x,parts,cx,y,sz,col,k)=>{x.font=`800 ${sz}px Inter`;x.textBaseline='alphabetic';const sp=sz*.26,ws=parts.map(p=>x.measureText(p.s).width+(p.k?sz*.5:0));const tot=ws.reduce((a,b)=>a+b,0)+sp*(parts.length-1);const fit=Math.min(1,900/tot);x.save();x.translate(cx,y);x.scale(fit,fit);let a=-tot/2;x.textAlign='left';parts.forEach((p,i)=>{if(p.k){x.save();x.translate(a+ws[i]/2,-sz*.36);x.scale(k,k);x.transform(1,0,-.12,1,0,0);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=18;rr(x,-ws[i]/2,-sz*.66,ws[i],sz*1.32,sz*.16,{o:'#f0602f',s:SL,w:'#fff'}[col]);x.restore();x.save();x.translate(a+ws[i]/2,0);x.fillStyle=col=='o'?'#fff':'#191322';x.textAlign='center';x.fillText(p.s,0,0);x.restore()}else{x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=16;x.fillStyle='#fff';x.fillText(p.s,a,0);x.shadowBlur=0}a+=ws[i]+(parts[i+1]&&/^[?:]$/.test(parts[i+1].s)?sp*.15:sp)});x.restore()};
const parse=s=>s.split(/(\*[^*]+\*[?:]?)/).map(q=>q.trim()).filter(Boolean).flatMap(q=>q[0]=='*'?[{s:q.replace(/\*/g,'').replace(/[?:]$/,'').toUpperCase(),k:1},...(/[?:]$/.test(q)?[{s:q.at(-1)}]:[])]:[{s:q}]);
const tag=(x,s,cx,cy,k,al=1)=>{if(k<=0||al<=0)return;x.save();x.globalAlpha=al;x.translate(cx,cy);x.scale(k,k);x.font='600 36px "DejaVu Sans Mono"';const w=x.measureText(s).width+56;rr(x,-w/2,-38,w,76,16,'rgba(16,13,26,.92)');x.strokeStyle=OR;x.lineWidth=3;x.stroke();x.fillStyle='#ffd3a8';x.textAlign='center';x.fillText(s,0,13);x.restore()};
const wire=new THREE.MeshBasicMaterial({color:'#ff9a5c',wireframe:true});
window.DUR=49.8;
const seg=(t,a)=>{for(let i=a.length-1;i>=0;i--)if(t>=a[i][0]){const n=a[i+1];return n?lerp(a[i][1],n[1],ramp(t,a[i][0],n[0])):a[i][1]}return a[0][1]};
window.draw=t=>{
 const cx=cam(t);key.position.set(cx+2.6,8,5);key.target.position.set(cx,0,0);rim.position.set(cx-2.6,2.8,-1.6);cool.position.set(cx+2.8,3,-1.8);
 bok.forEach(m=>{const y=(m.f+t*m.v)%7;m.position.y=y-.2;m.position.x+=0;m.rotation.z=0;m.scale.setScalar(.7+y*.09)});
 rays.forEach((m,i)=>m.material.opacity=.17+.1*Math.sin(t*.8+m.f));weeds.forEach(q=>q.rotation.z=Math.sin(t*1.3+q.f)*.11);
 const near=x=>Math.abs(cx-x)<3.6;
 // corazones del gancho
 big3.forEach((h,i)=>{const st=i==1?ramp(t,3.05,3.35):0,k=(.75+.25*pop(t,-.1+i*.12,.4))*(1-ramp(t,5.15,5.5));vis(h,k*lerp(beat(t+i*.13),1,st));stopH(h,st);const f=ramp(t,5.05,5.5);h.position.set(lerp((i-1)*.9,0,f),lerp(i==1?2.15:1.6,1.5,f)+Math.sin(t*1.6+i)*.06,.8);h.rotation.y=Math.sin(t*1.5+i)*.3*(1-st);h.rotation.z=st*.12});
 // pulpo: recorrido
 const ox=seg(t,[[0,0],[6.25,0],[8.3,5],[14.35,5],[14.9,6.4],[17.9,11.9],[18.6,13.2],[19.9,15.2],[20.6,17],[26.3,17],[27.35,24],[42.3,24],[43,37],[60,37]]);
 O.position.x=t>14.9&&t<17.9?lerp(6.4,11.9,(t-14.9)/3):ox;
 const sw=ramp(t,14.35,14.95)*(1-ramp(t,17.95,18.5)),fall=1-ramp(t,4.95,5.45),walk=(ramp(t,6.2,6.6)*(1-ramp(t,7.9,8.4)))+(ramp(t,18.4,18.7)*(1-ramp(t,20.3,20.7)))+(ramp(t,26.2,26.5)*(1-ramp(t,27.1,27.5)));
 O.visible=t>4.9;O.position.z=seg(t,[[0,0],[19.9,0],[20.6,-1.7],[26.2,-1.7],[27.3,0]]);
 O.position.y=fall*4.6+sw*(1.35+Math.sin(t*2.6)*.12);O.rotation.z=-1.15*sw-walk*.12;O.rotation.y=sw*.25+walk*.35;
 const land=pulse(t,5.45,.5)+pulse(t,18.5,.4),br=Math.sin(t*2.2)*.025,sq=sw*.09*Math.sin(t*5.2);
 B.scale.set(1+land*.16-br*.6-sq,1-land*.22+br+sq*1.3,1+land*.16-br*.6-sq);B.rotation.z=walk*Math.sin(t*9)*.07;B.position.y=walk*Math.abs(Math.sin(t*9))*.07;
 O.scale.setScalar(seg(t,[[0,1.06],[19.9,1.06],[20.6,.95],[26.2,.95],[27.3,1.06],[42.3,1.06],[43,.82]]));
 const neuK=ramp(t,29.7,31.2)*(1-ramp(t,33.0,33.5)),hel=t>38.9&&t<42.6;
 arms.forEach(A=>{A.lift=0;const i=A.i;if(t>27.8&&t<29.3)A.lift=.75*ramp(t,27.85+.06*i,28.3+.06*i)*(1-ramp(t,28.8,29.3));if(t>35.35&&t<38.3)A.lift=(i==3||i==0||i==5)?ramp(t,35.4,35.75)*(1-ramp(t,37.9,38.3)):0;if(t>38.2&&t<42.6)A.lift=(i==1||i==2)?.0:(.72+.22*Math.sin(t*2.3+i*2.1))*ramp(t,38.5+.07*i,39.0+.07*i);if(t>46.3)A.lift=(i==0||i==3)?.95*ramp(t,46.5,46.9):0;if(fall>0&&t<5.5)A.lift=fall*.8});
 if(O.visible)poseArms(t,{swim:sw,wav:.55+.45*walk+(t>38?.35:0),neuK,spd:2.2+walk*6,L:1.66});
 const hx=(ramp(t,8.4,9.1)*(1-ramp(t,18.2,18.7))),xr=1-.72*hx;bM.opacity=xr;bM.depthWrite=xr>.98;mantle.castShadow=true;B.sp.forEach(m=>m.visible=hx<.1);
 const hs=ramp(t,16.1,16.4)*(1-ramp(t,18.1,18.4));hIn.forEach((h,i)=>{const hi=i<2?pulse(t,8.75,.8):pulse(t,11.7,.8);vis(h,hx*(i==2&&hs>.5?1:beat(t+i*.05))*(1+.35*hi));stopH(h,i==2?hs:0)});
 gill.forEach((g,i)=>{g.visible=hx>.05&&t<14.6;g.scale.setScalar(Math.max(.001,hx*(1+.25*pulse(t,10.5,.6))))});
 flow.forEach((p,i)=>{const f=(t*.9+i/10)%1,w=i%3;const on=w<2?t>9.4&&t<14.2:t>12.2&&t<14.2;p.visible=on&&hx>.5;if(w<2){const q=w?1:-1;p.position.set(q*lerp(.3,.44,f),lerp(1.6,2.1,f),.2)}else{const a=(i*1.9)%6.28;p.position.set(Math.cos(a)*f*.75,lerp(1.35,.55,f),.34+.35*f)}p.scale.setScalar(w<2?1.3-.5*f:2.1-.6*f)});
 lG.forEach((g,i)=>vis(g,pop(t,10.35+i*.1,.35)*(1-ramp(t,11.3,11.55))));vis(lC,0);
 const bk=Math.exp(-Math.pow(((t+1.2)%3.1)-.1,2)*160),lk=Math.sin(t*.9)*.06;eyes.forEach((e,i)=>{const shy=t>14.9&&t<18?.0:0;e.l.rotation.x=lerp(-.55,.75,bk);e.p.position.set(lk+(t>34&&t<34.7?.05:t>34.7&&t<35.4?-.05:0),(t>36&&t<38?.06:t>38.4&&t<42?Math.sin(t*3)*.03:0),0);const s=1+.18*pulse(t,16.4,1)+.15*pulse(t,40.9,.8);e.scale.setScalar(s)});
 // sangre
 {const k=pop(t,20.5,.45)*(1-ramp(t,22.85,23.05)),z=ramp(t,21.65,21.95);vis(dA,k*1.25);dA.position.set(17,1.75+Math.sin(t*2)*.06,.8);dA.rotation.y=Math.sin(t*2.2)*.25;dA.m.color.copy(G1).lerp(BLU,z);dA.m.emissive.copy(dA.m.color);dA.m.emissiveIntensity=.12+.2*z;qD.visible=t<21.75;vis(lA,pop(t,21.85,.35)*(1-ramp(t,22.85,23.05)));
 [[dR,23.05,16.3,lR,23.95],[dB,24.7,17.7,lB,25.65]].forEach(([d,a,x,l,b])=>{const e=1-ramp(t,26.25,26.5);vis(d,pop(t,a,.45)*e*.82*(1+.12*pulse(t,b,.5)));d.position.set(x,1.95+Math.sin(t*2+x)*.06,.8);d.rotation.y=Math.sin(t*2+x)*.2;vis(l,pop(t,b,.35)*e)})}
 // brazos y neuronas
 {const k=pop(t,30.25,.45)*(1-ramp(t,32.9,33.15));t23.visible=k>.01;t23.scale.setScalar(Math.max(.001,k));t23.rotation.y=Math.sin(t*2)*.3;
 const n=near(24);shell.visible=n&&t>32.8&&t<38.6;shell.scale.setScalar(Math.max(.001,pop(t,33.1,.4)*(1-ramp(t,38.1,38.4))));shell.rotation.y=-.3;shell.position.y=pulse(t,34.1,.5)*.12;shrimp.visible=n&&t>32.8&&t<38.6;shrimp.scale.setScalar(Math.max(.001,1.2*pop(t,33.2,.4)*(1-ramp(t,38.1,38.4))));shrimp.position.y=Math.abs(Math.sin(t*7))*.08*(t>34.7);
 [34.05,34.72,35.5].forEach((a,i)=>vis(w3[i],pop(t,a,.35)*(1-ramp(t,35.95,36.15))));
 const b=pop(t,36.15,.4)*(1-ramp(t,38.1,38.35));vis(brain,b*1.15);brain.rotation.y=t*.8;brX.forEach((q,i)=>{const c=pop(t,36.8+i*.1,.25)*(1-ramp(t,38.1,38.35));q.visible=c>.01;q.scale.set(Math.max(.001,c),1,1)})}
 cap.forEach((g,i)=>{const k=pop(t,39.0+i*.07,.35)*(1-ramp(t,42.2,42.5));vis(g,k*1.25);if(k>0){g.position.copy(arms[i].tip);g.rotation.set(Math.sin(t*3+i)*.12,Math.sin(t*2.2+i*1.7)*.5,Math.sin(t*4+i)*.25)}});
 // persona
 D.visible=near(31);if(D.visible){const w=ramp(t,43.2,43.9);D.hd.rotation.set(0,Math.sin(t*3)*.4*w,Math.sin(t*2)*.05);D.ey.forEach((e,i)=>e.position.x=(i?.15:-.15)+Math.sin(t*3)*.03);D.rotation.z=Math.sin(t*5)*.05*w;D.arm.forEach((s,i)=>{const q=i?1:-1;s.rotation.z=q*lerp(.2,2.25+.35*Math.sin(t*3.1+i*2),w);s.rotation.x=0;s.seg.forEach((g,j)=>{if(j)g.rotation.z=q*Math.sin(t*5.5-j*.75+i*1.6)*.42*w})});}
 qs.forEach((q,i)=>{const k=pop(t,44.85+i*.15,.4)*(1-ramp(t,46.0,46.25));q.visible=k>.01;q.scale.setScalar(Math.max(.001,k));q.rotation.y=Math.sin(t*3+i)*.4});
 uP.visible=t>46.3;if(uP.visible)drawU(t);
 const rec=HITS.filter(h=>t>=h[0]).slice(-2).reverse();burst.visible=false;rings.forEach(r=>r.visible=false);rec.forEach((h,i)=>{const a=t-h[0];if(a<1.1){const r=rings[i];r.visible=true;r.position.set(h[1],.02,h[3]);r.scale.setScalar(.4+a*4.2);r.material.opacity=.85*(1-a/1.1)}});if(rec[0]&&t-rec[0][0]<1){const h=rec[0],a=t-h[0],p=burst.geometry.attributes.position;burst.d.forEach(([g,v,u],i)=>p.setXYZ(i,h[1]+Math.cos(g)*v*a*1.4,Math.max(.02,h[2]+u*a-3.6*a*a),h[3]+Math.sin(g)*v*a));p.needsUpdate=true;burst.visible=true;burst.material.opacity=1-a}
 R.render(S,C);
 out.globalCompositeOperation='source-over';out.globalAlpha=1;out.drawImage(R.domElement,0,0,W,H);
 bx.filter='brightness(.72) contrast(2.6) blur(3px)';bx.drawImage(R.domElement,0,0,135,240);out.globalCompositeOperation='lighter';out.globalAlpha=.24;out.drawImage(bl,0,0,W,H);out.globalCompositeOperation='source-over';out.globalAlpha=1;
 let g=out.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(2,20,34,.4)');g.addColorStop(.14,'rgba(2,20,34,0)');g.addColorStop(.62,'rgba(2,20,34,0)');g.addColorStop(1,'rgba(2,14,26,.78)');out.fillStyle=g;out.fillRect(0,0,W,H);
 {const k=pop(t,14.75,.4)*(1-ramp(t,18.15,18.4));if(k>.01){const x=out;x.save();x.translate(540,360);x.scale(k,k);rr(x,-400,-120,800,240,44,'rgba(5,24,38,.9)');x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=3;x.stroke();const st=t>16.3;txt(x,'Corazón 3',-355,-55,44,'#d8f8ff',700);txt(x,st?'EN PAUSA':'LATIENDO',355,-55,44,st?'#ffd36a':'#6dffb0',800,'right');x.beginPath();for(let i=0;i<=180;i++){const u=t-(180-i)/180*2.2,f=((u*1.35)%1+1)%1;let y=0;if(u<16.3&&f<.3)y=f<.06?-f/.06*18:f<.12?-18+(f-.06)/.06*-62:f<.2?-80+(f-.12)/.08*118:38*(1-(f-.2)/.1);x.lineTo(-355+i/180*710,48+y)}x.strokeStyle=st?'#ffd36a':'#6dffb0';x.lineWidth=8;x.lineJoin='round';x.stroke();x.restore()}}
 if(t<3.4){out.globalAlpha=1-ramp(t,3.1,3.4);pill(out,[{s:'¿Sabías que…'}],540,300,84,'w',1);out.globalAlpha=1}
 let i=CAP.length-1;while(i>=0&&CAP[i][0]>t+.04)i--;if(i>=0){const c=CAP[i],e=ENDS.find(q=>q>c[0]);if(t<e){const k=.8+.2*pop(t+.04,c[0],.22);pill(out,parse(c[1]),540,1375,78,c[2]||'w',k)}}
};
window.draw(0);window.ready=true;
