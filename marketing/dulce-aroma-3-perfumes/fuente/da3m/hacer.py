import json,sys
B='/root/maquina/episodios/'
V={'m':(1.04,[('hookA',0),('hookB',1.5),('hookC',2.44),('n1',4.42),('p1',5.24),('i1a',8.26),('i1b',9.0),('i1c',9.56),('nubes',10.6),('abrazo',12.44),('n2',14.98),('p2',15.8),('i2a',18.66),('i2b',19.56),('i2c',20.44),('alegre',21.56),('ofi',23.5),('todos',24.72),('n3',27.2),('p3',28.08),('i3a',30.78),('i3b',31.6),('i3c',32.4),('coqueta',33.6),('acerca',35.42),('quiere',36.48),('cual',38.3),('wapp',39.58),('logo',41.24)]),
'h':(1.07,[('hookA',0),('hookB',1.5),('hookC',2.6),('n1',4.26),('p1',5.08),('i1a',9.54),('i1b',10.44),('i1c',11.24),('noche',12.44),('entras',13.56),('voltean',14.36),('n2',16.26),('p2',17.08),('i2a',20.1),('i2b',21.08),('i2c',21.8),('energia',23.62),('fiesta',25.0),('n3',27.4),('p3',28.28),('i3a',31.94),('i3b',33.0),('i3c',33.8),('fresco',35.14),('vas',36.84),('queda',37.64),('cual',39.38),('wapp',40.6),('logo',42.34)])}
for v,(K,o) in V.items():
    f=lambda x:round(x/K*30)/30
    T=[f(x) for _,x in o]+[45]
    es=[dict(id=i,t0=T[n],t1=T[n+1],franja=0,vineta=.22,brillo=.15) for n,(i,_) in enumerate(o)];so=[]
    for e in es:
        t,i=e['t0'],e['id'];z=lambda s,q,dt=0,**k:so.append(dict(t=round(max(0,t+dt),3),s=s,v=q,**k))
        if t>0:z('whoosh',.45,-.16,d=.4)
        if i[0]=='n' and len(i)==2:z('golpe',.9);z('campana',.35,.05)
        if i[0]=='p':z('tapa',.6,.02);z('chispa',.5,.15);z('subida',.25,-.25,d=.5);z('chispa',.3,1.1)
        if i[0]=='i':z('pop',.55,.06)
        if i in('hookC','voltean','abrazo','quiere','queda','coqueta'):z('chispa',.6,.65)
        if i=='hookB':z('gas',.5,.1,d=.7)
        if i in('nubes','fresco','alegre'):z('viento',.45,0,d=1.4)
        if i=='alegre':z('aves',.35,.2)
        if i=='todos':z('pop',.7,.3);z('pop',.7,.5,p=1.2)
        if i=='energia':z('subida',.5,0,d=.8);z('explosion',.25,.1,d=1)
        if i=='cual':z('pop',.6,.05);z('pop',.6,.15,p=1.1);z('pop',.6,.25,p=1.2)
        if i=='wapp':z('pop',.8,.1);z('campana',.45,.3)
        if i=='logo':z('golpe',.9);z('campana',.6,.1);z('chispa',.6,.5);z('chispa',.4,1.8)
    for n in range(3):so.append(dict(t=.02+n*.1,s='pop',v=.5,p=1+n*.15))
    json.dump(dict(titulo='3 perfumes de '+('mujer' if v=='m' else 'hombre')+' · Dulce Aroma',video=v,duracion=45,sinSub=True,subtitulo='A',marca='',palabras=[],escenas=es,sonidos=sorted(so,key=lambda s:s['t']),musica=dict(tipo='calma' if v=='m' else 'misterio',v=.5)),open(B+'da3'+v+'/episodio.json','w'),ensure_ascii=False)
    print(','.join('%.2f'%(e['t0']+(e['t1']-e['t0'])*.72) for e in es))
