import numpy as np,subprocess,wave
sr=44100;D=49.8;N=int(sr*D);rng=np.random.default_rng(3)
sfx=np.zeros(N+sr*3);mus=np.zeros(N+sr*6)
def add(b,s,t,g=1):
    i=int(t*sr);s=s[:max(0,len(b)-i)];b[i:i+len(s)]+=s*g
tt=lambda d:np.arange(int(sr*d))/sr
def lp(x,k):  # media movil FFT
    f=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/sr);return np.fft.irfft(f/(1+(q/k)**4),len(x))
def bp(x,a,b): return lp(x,b)-lp(x,a)
def whoosh(d=.6):
    t=tt(d);n=rng.standard_normal(len(t));e=np.sin(np.pi*t/d)**2;m=t/d
    return (bp(n,200,900)*(1-m)+bp(n,900,4500)*m)*e*.5
def popf(f=520): t=tt(.14);return np.sin(2*np.pi*(f*t+f*2*t*t))*np.exp(-t*32)*.6
def hit(): t=tt(.8);return np.sin(2*np.pi*(48*t+10*(1-np.exp(-t*18))))*np.exp(-t*6)+lp(rng.standard_normal(len(t)),900)*np.exp(-t*30)*.3
def bell(fs=(1318,1975,2637)):
    t=tt(1.4);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*(4+i*2))*(t>=i*.05)/(i+1) for i,f in enumerate(fs))*.3
def click(): t=tt(.03);return bp(rng.standard_normal(len(t)),1500,6000)*np.exp(-t*220)*1.2
def down(): t=tt(.4);return np.sin(2*np.pi*(500*t-520*t*t))*np.exp(-t*7)*.5
for t in [4.95,6.3,14.35,17.9,20.2,22.9,26.3,28.0,38.4,42.4,46.0]: add(sfx,whoosh(),t,.5)
for t in [8.5,8.6,10.35,10.45,12.5,14.75,20.5,21.85,23.05,23.95,24.7,25.65,30.25,34.05,34.72,35.5,36.15,39.0,39.14,39.28,39.42,39.56,44.85,45.0,46.35,47.3]: add(sfx,popf(),t,.4)
for t in [3.15,5.45,16.4,18.5,36.8]: add(sfx,hit(),t,.5)
for t in [7.1,22.0,30.4,39.7,46.95]: add(sfx,bell(),t,.28)
for t in [3.2,16.4]: add(sfx,down(),t,.4)
def thump(f=62): q=tt(.22);return np.sin(2*np.pi*(f*q+3*(1-np.exp(-q*40))))*np.exp(-q*18)
k=0
while k/1.35<18:
    b=k/1.35;k+=1
    if b<3.0 or 8.4<b<16.2:
        add(sfx,thump(),b,.75);add(sfx,thump(54),b+.2,.5)
for i in range(60):
    q=tt(.07+.05*rng.random());f=500+rng.random()*700;add(sfx,np.sin(2*np.pi*(f*q+f*3*q*q))*np.sin(np.pi*q/q[-1])*.3,rng.random()*48.5,.16)
for i in range(18): add(sfx,click(),47.62+i*.06,.25)
# musica: 90 bpm, acordes calidos, bajo, pulso suave
b=60/90;ch=[(57,60,64,71),(53,57,60,67),(48,55,64,67),(55,59,62,69)];hz=lambda m:440*2**((m-69)/12)
k=0
while k*4*b<D:
    c=ch[k%4];T=k*4*b;t=tt(4*b+.8);e=np.minimum(1,t/.5)*np.minimum(1,(t[-1]-t)/.8)
    for m in c: add(mus,sum(np.sin(2*np.pi*hz(m)*d*t)+.25*np.sin(4*np.pi*hz(m)*d*t) for d in(.998,1.002))*e*.045,T)
    for i in range(8):
        q=tt(.5);f=hz(c[[0,2,1,3,2,1,3,2][i]]+12);add(mus,(np.sin(2*np.pi*f*q)+.3*np.sin(4*np.pi*f*q))*np.exp(-q*8)*np.minimum(1,q/.004)*.11,T+i*b/2)
    for i in range(4):
        q=tt(.3);add(mus,np.sin(2*np.pi*(46*q+5*(1-np.exp(-q*30))))*np.exp(-q*12)*.34,T+i*b)
        h=tt(.05);add(mus,bp(rng.standard_normal(len(h)),5000,11000)*np.exp(-h*90)*.09,T+(i+.5)*b)
    q=tt(3.6*b);add(mus,np.sin(2*np.pi*hz(c[0]-12)*q)*np.exp(-q*.9)*np.minimum(1,q/.02)*.17,T)
    k+=1
mus=mus[:N];sfx=sfx[:N];fade=np.clip((D-np.arange(N)/sr)/1.2,0,1)
def w(n,x):
    f=wave.open(n,'wb');f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
w('mus.wav',mus*fade*.6);w('sfx.wav',sfx*.6)
subprocess.run(['ffmpeg','-v','error','-y','-i','voz.mp3','-i','mus.wav','-i','sfx.wav','-filter_complex',
"[0]highpass=f=70,loudnorm=I=-15:TP=-2:LRA=7,aresample=44100,apad=whole_dur=49.8,asplit[v][k];[1]volume=0.42[m];[m][k]sidechaincompress=threshold=0.04:ratio=4:attack=20:release=350[md];[2]volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,alimiter=limit=0.84:level=0,aformat=channel_layouts=stereo[o]",'-map','[o]','-t','49.8','mix.wav'],check=True)
