import numpy as np, json, wave, sys
SR=44100; D=float(sys.argv[1]); N=int(SR*D); t=np.arange(N)/SR
rng=np.random.default_rng(1)
def lp(x,c):
    y=np.empty_like(x);a=0.0
    for i in range(len(x)): a+=c*(x[i]-a); y[i]=a
    return y
def midi(n): return 440*2**((n-69)/12)
chords=[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59]]
pad=np.zeros(N); L=6.0
for k in range(int(D/L)+2):
    ch=chords[k%4]; s=int(k*L*SR); e=min(N,int((k*L+L+2)*SR))
    if s>=N: break
    tt=np.arange(e-s)/SR; env=np.clip(tt/2.0,0,1)*np.clip((L+2-tt)/2.0,0,1)
    for n in ch:
        f=midi(n)
        for det in (-0.12,0.12): pad[s:e]+=env*np.sin(2*np.pi*f*(1+det/100)*tt+rng.random()*6)*0.06
        pad[s:e]+=env*np.sin(2*np.pi*2*f*tt)*0.012
drone=np.sin(2*np.pi*midi(38)*t)*0.07
beat=np.zeros(N)
for st in np.arange(0.4,D,0.5):
    for off,amp in ((0,.16),):
        s=int((st+off)*SR);n=int(0.25*SR);tt=np.arange(n)/SR;seg=np.sin(2*np.pi*(60-25*tt)*tt)*np.exp(-tt*16)*amp
        e=min(N,s+n)
        if s<N: beat[s:e]+=seg[:e-s]
music=(pad+drone+beat)*np.clip(t/1.5,0,1)*np.clip((D-t)/2.5,0,1)
sfx=np.zeros(N)
def add(st,sig):
    s=int(st*SR); e=min(N,s+len(sig))
    if 0<=s<N: sfx[s:e]+=sig[:e-s]
n=int(.45*SR);tt=np.arange(n)/SR;x=rng.standard_normal(n);W=(lp(x,0.05)+lp(x,0.02)*.5)*np.sin(np.pi*tt/.45)**2*0.55
def pop():
    n=int(.12*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*(500+900*tt/0.12)*tt)*np.exp(-tt*35)*0.35
def tick():
    n=int(.05*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*1600*tt)*np.exp(-tt*90)*0.22
def thump(f=70,dur=.45,amp=.8):
    n=int(dur*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*(f*1.6-f*0.6*tt/dur)*tt)*np.exp(-tt*8)*amp
for e in json.load(open('sfx.json')):
    ty=e['type']
    if ty=='whoosh': add(e['t']-0.15,W)
    elif ty=='pop': add(e['t'],pop())
    elif ty=='tick': add(e['t'],tick())
    elif ty=='ding':
        n=int(.35*SR);tt=np.arange(n)/SR;add(e['t'],(np.sin(2*np.pi*1320*tt)+.5*np.sin(2*np.pi*1980*tt))*np.exp(-tt*9)*.3)
    elif ty=='crack': add(e['t'],rng.standard_normal(int(.3*SR))*np.exp(-np.arange(int(.3*SR))/SR*20)*.5)
    else: add(e['t'],thump())
def save(name,x):
    x=np.clip(x*0.9/max(1e-9,np.abs(x).max()),-1,1);d=(x*32767).astype(np.int16)
    with wave.open(name,'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(d.tobytes())
save('music.wav',music); save('sfx.wav',sfx)
