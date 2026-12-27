import json
S=lambda x:x/1.08
o=[('hookA',0),('hookB',1.6),('hookC',2.4+.35),('n1',4.2),('p1',4.92),('i1a',6.04),('i1b',6.84),('i1c',7.56),('ofi',8.84),('voltean',10.12),('n2',11.94),('p2',12.72),('i2a',13.8),('i2b',14.52),('i2c',15.32),('fiestaA',16.36),('fiestaB',17.56),('n3',18.9),('p3',19.6),('i3a',20.6),('i3b',21.56),('i3c',22.28),('citaA',23.6),('citaB',24.64),('n4',26.46),('p4',27.18),('i4a',28.24),('i4b',29.04),('i4c',29.84),('fresco',31.04),('trafico',31.92),('quinto',33.58),('p5',34.7),('i5a',36.16),('i5b',37.2),('i5c',37.84),('vas',39.04),('queda',39.92),('marca',41.66),('fin',45.34)]
f=lambda x:round(S(x)*30)/30
T=[f(x) for _,x in o]+[45]
es=[dict(id=i,t0=T[n],t1=T[n+1],franja=0,vineta=.22,brillo=.17) for n,(i,_) in enumerate(o)]
so=[]
for e in es:
    t,i=e['t0'],e['id'];z=lambda s,v,dt=0,**k:so.append(dict(t=round(max(0,t+dt),3),s=s,v=v,**k))
    if t>0:z('whoosh',.45,-.16,d=.4)
    if i[0]=='n':z('golpe',.9);z('campana',.35,.05)
    if i[0]=='p':z('tapa',.6,.02);z('chispa',.5,.15);z('subida',.25,-.25,d=.5)
    if i[0]=='i' :z('pop',.55,.06)
    if i in('i1a','i2a','i3a','i4a','i5a'):z('barro',.2,.05)
    if i=='i2c':z('vidrio',.5,.08);z('burbujas',.4,.1,d=.8)
    if i in('hookC','voltean','citaB','queda'):z('chispa',.6,.65)
    if i=='hookB':z('gas',.5,.1,d=.7)
    if i=='i5a':z('viento',.5,0,d=1)
    if i=='trafico':z('pitido',.18,.15,d=.25)
    if i=='quinto':z('retumbo',.5,.3,d=.8);z('subida',.5,.2,d=.8)
    if i=='p5':z('explosion',.4,0,d=1.4)
    if i=='marca':z('golpe',.8);z('campana',.5,.1);z('tics',.5,round(S(42.84)-t,2),d=1.2)
    if i=='fin':z('pop',.8,.1);z('pop',.6,.35);z('campana',.5,.5)
for n in range(5):so.append(dict(t=.02+n*.09,s='pop',v=.5,p=1+n*.12))
json.dump(dict(titulo='5 perfumes de hombre · Dulce Aroma',duracion=45,sinSub=True,subtitulo='A',marca='',palabras=[],escenas=es,sonidos=sorted(so,key=lambda s:s['t']),musica=dict(tipo='misterio',v=.5)),open('episodio.json','w'),ensure_ascii=False)
print(','.join('%.2f'%(e['t0']+(e['t1']-e['t0'])*.62) for e in es))
