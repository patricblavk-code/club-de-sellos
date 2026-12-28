import numpy as np,subprocess,wave
sr=44100;D=47.4;N=int(sr*D);rng=np.random.default_rng(3)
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
for t in [.1,6.9,11.2,14.85,16.05,20.4,21.6,26.75,27.95,30.3,33.4,34.0,35.6,41.8]: add(sfx,whoosh(),t,.55)
for t in [6.25,9.65,9.8,9.95,13.0,13.12,15.25,16.45,18.75,23.35,30.55,33.55,39.2,40.1,42.0,42.8,44.25]: add(sfx,popf(),t,.4)
for i,t in enumerate([7.4,11.32,17.4,20.7]): add(sfx,popf(430+i*70),t,.55);add(sfx,hit(),t,.3)
for t in [.56,8.82,27.3,32.35,32.45,34.5]: add(sfx,hit(),t,.45)
for t in [6.4,19.75,25.87,28.6,39.85,45.4]: add(sfx,bell(),t,.32)
for t in [15.3,16.5,24.05,28.75,40.35,40.7,41.05,42.65,44.0]: add(sfx,bell((1568,2093)),t,.16)
for t in [31.2,37.1]: add(sfx,down(),t,.4)
for t in [30.6,31.0,31.4,31.8]: q=tt(.38); add(sfx,np.sin(2*np.pi*(700*q+90*np.sin(2*np.pi*2.6*q)))*np.sin(np.pi*q/.38)*.22,t,.45)
add(sfx,click()*2,38.55,.7);add(sfx,click()*2,38.64,.6)
for a,n,r in [(39.3,26,32),(43.3,6,12)]:
    for i in range(n): add(sfx,click(),a+i/r,.2+.12*rng.random())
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
"[0]highpass=f=70,loudnorm=I=-15:TP=-2:LRA=7,aresample=44100,apad=whole_dur=47.4,asplit[v][k];[1]volume=0.42[m];[m][k]sidechaincompress=threshold=0.04:ratio=4:attack=20:release=350[md];[2]volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,alimiter=limit=0.84:level=0,aformat=channel_layouts=stereo[o]",'-map','[o]','-t','47.4','mix.wav'],check=True)
