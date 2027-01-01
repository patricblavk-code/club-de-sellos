// kit de papel compartido por los episodios nuevos
import {W,H,clamp,lerp,E,paso,h1,halo,mezcla} from '/motor/nucleo.js';import * as K from '/motor/k3.js';import * as P from '/motor/papel.js';
const {p,el,caja,pol,su,en}=P;
export const T=(c,x,t,k,o={})=>K.titular(c,W/2,o.y||1660,x,paso(t,k-.12,k+.16),o);
export function rayos(c,t,a,b,y=980){P.fondo(c,a);for(let i=0;i<12;i+=2)en(c,540,y,1,i*.5236+t*.22,c=>p(c,pol([[0,0],[-330,-1700],[330,-1700]]),b,{s:4,b:.05}));P.motas(c,.13)}
export function disco(c,t,a,b,r=440,y=1000){P.fondo(c,a);p(c,el(540,y,r+14*Math.sin(t*2.6)),b)}
export const gota=(c,x,y,s,col='#4ab8ff')=>en(c,x,y,s,0,c=>p(c,su([[0,-90],[26,-40],[52,14],[40,58],[0,72],[-40,58],[-52,14],[-26,-40]]),col,{s:8}));
export function caras(c,t,tipo='f',{sep=60,y=0,r=30,m=[0,0],cerr=0}={}){for(const s of[-1,1]){P.ojo(c,s*sep,y,r,{m,cerr:cerr||(t%3.1)<.1});if(tipo==='e'){c.strokeStyle='#1a1a2a';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(s*(sep+34),y-62);c.lineTo(s*(sep-34),y-34);c.stroke()}}if(tipo==='o')p(c,el(0,y+78,24,30),'#7a1a2c',{s:2});else if(tipo==='f')P.aro(c,0,y+40,42,.3,2.84);else P.aro(c,0,y+110,38,3.5,5.9)}
export function txt(c,x,y,s,tam=60,col='#fff'){c.fillStyle=col;c.font=`800 ${tam}px Figtree`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)}
export function carta(c,x,y,w,h,k,col,f){if(k<=0)return;en(c,x,y,k,0,c=>{p(c,caja(-w/2,-h/2,w,h,40),col);f(c)})}
export function zzz(c,t,x,y,col='#fff'){for(let i=0;i<4;i++){const u=(t*.4+i/4)%1;c.save();c.globalAlpha=Math.sin(u*3.14);txt(c,x+130*u+20*Math.sin(u*9),y-300*u,'Z',70+70*u,col);c.restore()}}
// cerebro de papel: k[0],k[1] encendido de cada mitad 0..1
export function cerebro(c,t,k=[1,1],a='#ffb43a',b='#5a78c8'){for(const s of[-1,1]){const q=k[s<0?0:1],col=mezcla(b,a,q);en(c,s*8,0,[s,1],0,c=>{p(c,su([[0,-210],[90,-240],[190,-190],[260,-80],[262,40],[190,140],[90,170],[0,150]]),col,{s:20});c.strokeStyle=mezcla(col,'#3a1a30',.35);c.lineWidth=12;c.lineCap='round';for(const z of[[[30,-150],[90,-190],[130,-110],[190,-130]],[[50,-50],[110,-90],[140,0],[220,-20]],[[30,60],[90,30],[130,110],[190,60]]]){c.beginPath();c.moveTo(...z[0]);c.bezierCurveTo(...z[1],...z[2],...z[3]);c.stroke()}P.ojo(c,110,-30,34,{cerr:q<.5})})}}
export const reloj=(c,r,a,b,col='#fffaf0')=>{p(c,el(0,0,r),'#ff8a2a',{s:20});p(c,el(0,0,r*.86),col,{s:4});for(let i=0;i<12;i++)en(c,0,0,1,i*.5236,c=>p(c,caja(-5,-r*.8,10,r*.12,4),'#2a2230',{s:0,b:0}));en(c,0,0,1,a,c=>p(c,caja(-r*.04,-r*.5,r*.08,r*.5,9),'#2a2230',{s:5}));en(c,0,0,1,b,c=>p(c,caja(-r*.025,-r*.72,r*.05,r*.72,6),'#e8384a',{s:5}));p(c,el(0,0,r*.07),'#2a2230',{s:3})};
// persona con brazos hacia afuera; br = ángulo de cada brazo (0 abajo, 2.3 arriba)
export const per=(c,o={})=>{const b=o.br||[.35,.35];P.persona(c,{...o,br:[-Math.abs(b[0]),Math.abs(b[1])]})};
// cabeza grande de papel (sin cuerpo)
export function cabeza(c,t,{piel='#e8a878',pelo='#3a2418',cara='f',m=[0,0],cerr=0,canas=0}={}){for(const s of[-1,1])p(c,el(s*232,10,44,62),mezcla(piel,'#8a3a1a',.15));p(c,su([[-220,-120],[-130,-250],[0,-280],[130,-250],[220,-120],[226,80],[150,240],[0,290],[-150,240],[-226,80]]),piel,{s:24});p(c,su([[-250,-60],[-240,-250],[-90,-370],[100,-370],[245,-250],[250,-60],[170,-170],[0,-210],[-170,-170]]),pelo,{s:10});for(let i=0;i<canas;i++){c.strokeStyle='#f4f6fa';c.lineWidth=9;c.lineCap='round';const x=-200+h1(i*3+1)*400;c.beginPath();c.moveTo(x,-190-60*(1-Math.abs(x)/260));c.quadraticCurveTo(x*.9,-280,x*.7,-330);c.stroke()}caras(c,t,cara,{sep:92,y:0,r:42,m,cerr})}
