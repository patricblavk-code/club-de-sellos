#!/usr/bin/env python3
"""sonido.py episodio.json salida.wav  -> pista de efectos + ambiente + cama musical, todo sintetizado (sin derechos).
episodio.json["sonidos"] = [{"t":2.1,"s":"explosion","v":1.0,"d":3.0}, ...]   v = volumen, d = duración, p = tono/paneo opcional
episodio.json["musica"]  = {"tipo":"misterio|alegre|epico|calma|ninguna","v":0.5}"""
import sys,json,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
R=44100; G=np.random.default_rng(7)
tt=lambda d:np.arange(int(d*R))/R
def filt(x,lo=None,hi=None,o=2):
    if lo and hi: s=butter(o,[lo,hi],'band',fs=R,output='sos')
    elif lo: s=butter(o,lo,'high',fs=R,output='sos')
    else: s=butter(o,hi,'low',fs=R,output='sos')
    return sosfilt(s,x)
ru=lambda d:G.standard_normal(int(d*R))
def env(n,a=.005,r=.1):
    e=np.ones(n);A=max(1,int(a*R));Q=max(1,int(r*R));A=min(A,n);Q=min(Q,n);e[:A]*=np.linspace(0,1,A);e[-Q:]*=np.linspace(1,0,Q);return e
def barrido(f0,f1,d,exp=1):
    t=tt(d);k=(t/d)**exp;f=f0*(f1/f0)**k;return np.sin(2*np.pi*np.cumsum(f)/R)
def nm(x): return x/(np.abs(x).max()+1e-9)
S={}
def s(f): S[f.__name__]=f;return f
@s
def whoosh(d=.5,p=1):
    n=int(d*R);x=ru(d);t=np.linspace(0,1,n);o=np.zeros(n);b=8
    for i in range(b):
        c=300*p*(9**(i/b));w=np.exp(-((t-(i+.8)/b*.62)**2)/.02);o+=filt(x,c*.7,min(c*1.6,18000))*w
    return nm(o*np.sin(np.pi*t)**1.2)
@s
def bajada(d=2.2,p=1):
    x=barrido(420*p,60*p,d)*.5+filt(ru(d),80,700)*.8;return nm(x*np.sin(np.pi*np.linspace(0,1,len(x)))**.8)
@s
def pop(d=.14,p=1):
    x=barrido(320*p,900*p,d,.6)*np.exp(-tt(d)*28);return nm(x)
@s
def tapa(d=.5,p=1):
    x=barrido(260,1500,d,.25)*np.exp(-tt(d)*26)+.7*filt(ru(d),2500,None)*np.exp(-tt(d)*40);return nm(x)
@s
def golpe(d=.5,p=1):
    x=barrido(150*p,42*p,d,.4)*np.exp(-tt(d)*9)+.35*filt(ru(d),None,1800)*np.exp(-tt(d)*45);return nm(x)
@s
def vidrio(d=.6,p=1):
    t=tt(d);x=sum(a*np.sin(2*np.pi*f*p*t)*np.exp(-t*k) for f,a,k in[(1180,.6,16),(2230,.4,22),(3410,.25,28)])+.9*golpe(d);return nm(x)
@s
def sello(d=.45,p=1):
    x=golpe(d,1.25)+.6*filt(ru(d),900,5000)*np.exp(-tt(d)*55);return nm(x)
@s
def tic(d=.03,p=1):
    return nm(np.sin(2*np.pi*2100*p*tt(d))*np.exp(-tt(d)*170))
@s
def tics(d=1.,p=1):
    x=np.zeros(int((d+.1)*R));t=0;i=0
    while t<d:
        k=tic(.03,1+.35*t/d);a=int(t*R);x[a:a+len(k)]+=k;t+=.035+.06*(t/d)**2;i+=1
    f=pop(.12,1.2);a=int(d*R);x[a:a+len(f)]+=f[:len(x)-a]*.9;return x
@s
def explosion(d=3.,p=1):
    t=tt(d);a=barrido(95*p,24*p,d,.35)*np.exp(-t*1.5);b=filt(ru(d),None,420)*np.exp(-t*1.25)*2.4;c=filt(ru(d),700,6000)*np.exp(-t*7)*.8
    x=np.tanh((a*1.5+b+c)*1.7);cr=np.zeros_like(x)
    for i in range(46):
        q=int((.1+G.random()**1.6*(d-.4))*R);k=filt(ru(.05),500,5000)*np.exp(-tt(.05)*90)*G.random()*.8;cr[q:q+len(k)]+=k
    return nm((x+cr*.5)*env(len(x),.002,d*.35))
@s
def retumbo(d=3.,p=1):
    n=int(d*R);x=filt(ru(d),None,130*p,3);m=.6+.4*np.sin(2*np.pi*(5.5*tt(d)+2*np.sin(tt(d)*1.7)));return nm(x*m*env(n,d*.25,d*.2))
@s
def subida(d=1.6,p=1):
    t=np.linspace(0,1,int(d*R));x=barrido(70*p,520*p,d,1.5)*.5+filt(ru(d),400,4200)*t*.7;return nm(x*t**2.2*env(len(t),.01,.03))
@s
def burbujas(d=2.,p=1):
    x=np.zeros(int((d+.2)*R))
    for i in range(int(d*17*p)):
        L=.035+G.random()*.07;f=260+G.random()**2*1300;k=barrido(f,f*(1.7+G.random()),L,.8)*np.exp(-tt(L)*30)*(.25+.75*G.random());a=int(G.random()*d*R);x[a:a+len(k)]+=k
    return nm(x)
@s
def gas(d=2.,p=1):
    x=filt(ru(d),3200,13000)*(.75+.25*ruido_lento(d,18));e=np.exp(-tt(d)*.55);return nm(x*e*env(len(x),.004,d*.4))
@s
def agitar(d=.9,p=1):
    x=filt(ru(d),500,3800)*(np.abs(np.sin(2*np.pi*7.3*tt(d)))**1.4);return nm(x*env(len(x),.02,.08)+.35*burbujas(d)[:len(x)])
@s
def barro(d=4.,p=1):
    x=filt(ru(d),60,900)*(.65+.35*ruido_lento(d,7))+.7*filt(ru(d),None,110,3);b=burbujas(d,1.2)[:len(x)]*.25;return nm(nm(x)+b)*env(len(x),d*.2,d*.2)
@s
def viento(d=4.,p=1):
    x=filt(ru(d),180,900)*(.4+.6*ruido_lento(d,.7));return nm(x*env(len(x),.4,.6))
@s
def lluvia(d=4.,p=1): return nm(filt(ru(d),900,9000)*env(int(d*R),.4,.5))
@s
def grillos(d=2.,p=1):
    t=tt(d);x=np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*27*t)>0)*(np.sin(2*np.pi*1.7*t)>-.1);return nm(filt(x,2500,None)*env(len(t),.1,.2))
@s
def pitido(d=.16,p=1): return nm(np.sin(2*np.pi*980*p*tt(d))*env(int(d*R),.005,.06))
@s
def campana(d=1.6,p=1):
    t=tt(d);return nm(sum(a*np.sin(2*np.pi*440*p*m*t)*np.exp(-t*k) for m,a,k in[(1,1,2.4),(2.01,.5,3.6),(3.02,.28,5),(4.2,.12,8)]))
@s
def aves(d=1.2,p=1):
    x=np.zeros(int((d+.3)*R))
    for i in range(int(d*8)):
        L=.09;f=2300+G.random()*1500;k=barrido(f,f*(.7+.7*G.random()),L)*np.sin(np.pi*tt(L)/L)*(.4+.6*G.random());a=int(G.random()*d*R);x[a:a+len(k)]+=k
    return nm(x)
@s
def zumbido(d=2.,p=1):
    t=tt(d);x=sum(np.sin(2*np.pi*110*p*m*t+m)/m for m in(1,2,3,5));return nm(x*env(len(t),.1,.2))
@s
def chispa(d=.35,p=1):
    x=filt(ru(d),1800,9000)*(G.random(int(d*R))>.93)*np.exp(-tt(d)*9);return nm(filt(x,1200,None)+.2*np.sin(2*np.pi*120*tt(d))*np.exp(-tt(d)*9))
def ruido_lento(d,f):
    n=int(d*R);k=G.random(int(d*f)+3);return np.interp(np.arange(n)/R*f,np.arange(len(k)),k)
def musica(tipo,d):
    M={'misterio':(84,[[57,60,64],[53,57,60],[50,53,57],[52,56,59]],.5),'alegre':(108,[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],.9),'epico':(92,[[50,53,57],[46,50,53],[53,57,60],[48,52,55]],.7),'calma':(72,[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],.4)}
    if tipo not in M:return np.zeros((int(d*R),2))
    bpm,ac,pl=M[tipo];b=60/bpm;N=int(d*R);o=np.zeros((N+R*4,2));hz=lambda m:440*2**((m-69)/12);c=0
    while c*4*b<d:
        A=ac[c%4];t0=c*4*b;L=4*b+.8;t=tt(L)
        for j,m in enumerate(A):
            for de in(-.12,.1):
                f=hz(m)*2**(de/12);x=sum(np.sin(2*np.pi*f*k*t+j)/k**1.7 for k in range(1,6))*np.minimum(1,t/.7)*np.minimum(1,(L-t)/.8)*.09;a=int(t0*R);o[a:a+len(x),int(de>0)]+=x
        f=hz(A[0]-24);x=np.sin(2*np.pi*f*t)*np.exp(-t*.5)*.30;a=int(t0*R);o[a:a+len(x)]+=x[:,None]
        for k in range(8):
            m=A[[0,2,1,2,0,1,2,1][k]]+12;L2=.9;t=tt(L2);x=(np.sin(2*np.pi*hz(m)*t)+.35*np.sin(4*np.pi*hz(m)*t))*np.exp(-t*6)*.12*pl;a=int((t0+k*b/2)*R);pa=.35+.3*(k%2);o[a:a+len(x),0]+=x*(1-pa);o[a:a+len(x),1]+=x*pa
            if pl>.45 and k%2==0:
                x=barrido(110,45,.22,.4)*np.exp(-tt(.22)*16)*.22*pl;a=int((t0+k*b/2)*R);o[a:a+len(x)]+=x[:,None]
        c+=1
    return o[:N]
def eco(x,m=.16):
    ir=G.standard_normal((int(1.3*R),2))*np.exp(-tt(1.3)*5)[:,None];ir/=np.sqrt((ir**2).sum(0));return x+m*np.stack([fftconvolve(x[:,i],ir[:,i])[:len(x)] for i in(0,1)],1)
@s
def trueno(d=4.,p=1):
    import os,subprocess as sp
    b=sp.run(['ffmpeg','-v','error','-i',os.path.join(os.path.dirname(os.path.abspath(__file__)),'trueno.wav'),'-t',str(d),'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(b,'f4').astype(float).copy();x/=max(1e-6,abs(x).max());k=min(len(x),int(.5*R));x[-k:]*=np.linspace(1,0,k);return x
def main(ep,sal):
    e=json.load(open(ep));d=e['duracion'];N=int(d*R);o=np.zeros((N+R*8,2))
    for v in e.get('sonidos',[]):
        f=S[v['s']];kw={k:v[k] for k in('d','p') if k in v};x=f(**kw)*v.get('v',.6);pa=v.get('pan',0);a=int(max(0,v['t'])*R);x=x[:len(o)-a];o[a:a+len(x),0]+=x*(1-max(0,pa))*.7;o[a:a+len(x),1]+=x*(1+min(0,pa))*.7
    o=eco(o[:N]);m=e.get('musica',{'tipo':'misterio','v':.5});base=sal.rsplit('.',1)[0]
    lim=lambda x:np.tanh(x*.8)/.8
    wavfile.write(sal,R,(np.clip(lim(o)*.8,-1,1)*32767).astype(np.int16))
    q=musica(m['tipo'],d)*m.get('v',.5);wavfile.write(base+'_musica.wav',R,(np.clip(q,-1,1)*32767).astype(np.int16))
if __name__=='__main__': main(*sys.argv[1:3])
