from arte import *
from ayuda import reloj_palabras
w=reloj_palabras(__file__)
YO=dict(piel='trigueña',pelo='rizado',color_pelo='negro',ropa='mostaza'); P2=dict(piel='morena',pelo='corto',color_pelo='castaño',ropa='azul')
DU={**YO,'cara':'calma'}
def mez(a,b,u):
    A,B=hx(a),hx(b); return '#%02x%02x%02x'%tuple(int(255*(A[i]+(B[i]-A[i])*min(1,max(0,u)))) for i in range(3))
def piso(c,y,a='#3a2a8a',b='#1a1450'): c.fill([(-300,y),(W+300,y),(W+300,H+300),(-300,H+300)],lin(0,y,0,H,(0,a),(1,b)),3); c.line(seg((-300,y),(W+300,y)),11)
def zetas(c,x,y,t,n=3,col='#d8e4ff'):
    for k in range(n): g=(t*.5+k/n)%1; c.texto('Z',x+120*g+20*sin(g*8),y-260*g,50+80*g,(*hx(col)[:3],sin(g*pi)),'brocha')
def cuarto(c,t): fondo_noche(c,'#2a2fb0'); c.en_=0
def e1(c,e,t,u):
    k=w('c1','sientes')-.1; 
    if t<k:
        fondo_noche(c,'#2430b8')
        with c.camara(1+.10*t/k,W*.5,1100):
            with c.en(800,520,1.0): ventana(c,t)
            piso(c,1420); cama(c,540,1180,.92,t,DU,0); zetas(c,230,960,t)
    else:
        q=t-k; fondo_espiral(c,t*3,W/2,980,'#3a18b0',14); 
        with c.en(W/2+40*sin(t*3),980,1.25,-.5+q*1.1): figura(c,pose('cayendo',(-50,-30,120,40,90,-50,40,-70,80,-30),.5+.5*sin(t*9)),t,'lado',cara='miedo',**YO)
        for j in range(12): x=90+j*82; y=(j*377-q*2400)%2300-200; c.line(seg((x,y),(x,y+170)),9,'#bcd0ff',.7)
    e.papel(['¿Sientes que','te caes?'],540,300,t,112,ini=-.4,vel=60)
def e2(c,e,t,u):
    k=w('c2','corazón')-.15; 
    if t<k:
        fondo_calido(c,'#ff8a3a','#e0401c','#ffe08a'); rayos(c,540,1000,1100,t*2,18,'#ffe26a',.7); piso(c,1500,'#a83a2a','#6a1a28'); j=max(0,sin(min(1,t/.75)*pi)); 
        with c.en(540,1390,.9): c.forma(rr(0,120,1040,110,20),'#7a3018',2,.2,12); c.forma(rr(0,42,1010,110,34),'#e8eeff',2,.2,12)
        with c.en(540,1180-330*j,1.15): figura(c,pose('sentado','celebra',j),t,'frente',cara='sorpresa',**YO)
        e.etiqueta('¡AY!',830,720,t,130,ini=.1)
    else:
        q=t-k; b=1+.16*abs(sin(q*8)); fondo_noche(c,'#b01848'); c.remolino(540,1000,900,1); c.glow(540,1000,560,560,'#ff8a9a',.7); corazon(c,540,1000,300*b,'#ff3f55'); 
        with c.en(540,985,b): [c.fill(ell(s*92,-60,38,50),'#ffffff',0,1) or c.fill(ell(s*92+8*sin(t*20),-50,18),T_,0,1) for s in(-1,1)]; c.forma(ell(0,60,46,60),'#5a0a2a',0,.4,9)
        p=[(x,1480-(150*math.exp(-(((x+q*900)%340-170)/16)**2)-90*math.exp(-(((x+q*900)%340-205)/14)**2))) for x in range(-20,1110,9)]; c.line(p,15,'#ffe26a',1,'i',0)
def e3(c,e,t,u):
    k=w('c3','pasa')-.2; fondo_calido(c)
    if t<k:
        with c.en(540,1130,1.2): figura(c,pose('parado','celebra',ss(.3,.7,t)*.45),t,'frente',cara='feliz',**YO)
        e.etiqueta('TRANQUILO',540,470,t,110,ini=.1)
    else:
        n=w('c3','setenta')-.15; R=[YO,P2,dict(piel='clara',pelo='liso',color_pelo='rojo',ropa='verde'),dict(piel='oscura',pelo='moño',color_pelo='negro',ropa='rojo')]
        for i in range(10):
            f,co=divmod(i,5); x=130+co*205; y=900+f*450; b=rebote(k+i*.05,t,.35); on=i<7 and t>n+i*.09; 
            if b>0:
                with c.en(x,y+(-40*abs(sin(t*6+i)) if on else 0),.54*b): (c.glow(0,-80,230,360,'#ff7a2e',.9) if on else 0); figura(c,pose('parado','celebra',.8 if on else 0),t+i,'frente',cara='sorpresa' if on else 'neutral',**R[i%4])
        e.etiqueta('7 DE CADA 10',540,430,t,120,ini=n,col='#ffd23c')
MUS=[(-150,-330),(150,-330),(0,-190),(-70,70),(70,70)]
def cuerpo(c,t,flojo,tenso=0,cara='calma'):
    s=7*sin(t*60)*tenso
    with c.en(540+s,1010,1.55): 
        figura(c,pose('parado',(0,10,10,4,-10,4,8,-6,-8,-6),1),t,'frente',cara=cara,**YO)
        for i,(x,y) in enumerate([(-112,-150),(112,-150),(0,-130),(-48,150),(48,150)]):
            f=flojo(i); col=mez('#ff3f55','#7fc4ff',f); 
            if tenso: col='#ff3f55'
            c.glow(x,y,78,98,col,.9); c.forma(ell(x,y+10*f,27+9*(1-f)*(1+.3*sin(t*18)*(1 if tenso else 0)),62),col,70,.5,7); [c.line(seg((x-12+q*12,y-38),(x-12+q*12,y+44),5),5,'#ffffff',.55) for q in range(3)]
def e4(c,e,t,u):
    k=w('c4','músculos')-.2; fondo_noche(c,'#1f3ac8'); estrellas(c,40,t); cuerpo(c,t,lambda i:ss(k+.15+i*.42,k+.6+i*.42,t)); zetas(c,760,620,t)
    e.etiqueta('SE AFLOJAN',540,470,t,110,ini=w('c4','aflojando')-.1,col='#7fe0ff')
def e5(c,e,t,u):
    k=w('c5','piensa')-.1
    if t<k:
        fondo_noche(c,'#6a2ac8'); cerebro(c,540,1010,300,t,'firme'); q=w('c5','confunde')-.1
        for i in range(5):
            b=rebote(q+i*.13,t,.35)
            if b>0: c.texto('?',[190,890,300,790,540][i],[760,720,500,480,420][i]+14*sin(t*4+i),190*b,['#ffd23c','#7fe0ff','#ff8a9a','#d8ff5a','#ffd23c'][i],'brocha')
    else:
        fondo_espiral(c,t*3,540,1000,'#c0201c',10); cerebro(c,540+14*sin(t*40),1030,320,t,'susto'); e.papel(['¡NOS ESTAMOS','CAYENDO!'],540,430,t-k,118,ini=-.1,vel=40)
def e6(c,e,t,u):
    k=w('c6','músculos')-.3; on=int(t*5)%2
    if t<k:
        fondo_noche(c,'#c8182c' if on else '#7a1030'); rayos(c,540,1120,1100,t*3,14,'#ff8a5a',.5)
        c.forma(rr(540,1420,620,210,30),'#ffcf33',0,.3,14); [c.line(seg((270+j*110,1325),(210+j*110,1515),4),34,T_,.9,'i',0) for j in range(6)]
        p=ss(.5,.8,t); c.forma(ell(540,1250+46*p,210,84),'#a01020',0,.3,14); c.forma(ell(540,1205+62*p,200,80),'#ff3f55',0,.9,14); cerebro(c,540,780+50*p,230,t,'susto'); e.etiqueta('¡EMERGENCIA!',540,440,t,120,ini=.35,col='#ffd23c')
    else:
        fondo_calido(c,'#ff9a4a','#e0481c','#ffe08a'); rayos(c,540,1000,1200,t*2,20,'#ffe26a',.8); cuerpo(c,t,lambda i:0,1,'sorpresa')
        for i in range(8): a=i*.785+.2; r=430+40*sin(t*20+i); c.line([(540+cos(a)*r,980+sin(a)*r*1.3),(540+cos(a+.05)*(r+50),980+sin(a+.05)*(r+50)*1.3),(540+cos(a-.03)*(r+70),980+sin(a-.03)*(r+70)*1.3),(540+cos(a)*(r+130),980+sin(a)*(r+130)*1.3)],16,'#fff3c0')
def escoba(c,x,y,g):
    with c.en(x,y,1,g): c.line(seg((0,0),(0,-520)),24,'#c8742e',1,'i',0); c.forma([(-54,-10),(54,-10),(100,170),(-100,170)],'#ffcf33',88,.5,11); [c.line(seg((-60+j*30,20),(-78+j*39,160)),7,'#a8701a') for j in range(5)]; c.forma(rr(0,-8,130,40,10),'#f0443c',0,.3,9)
def e7(c,e,t,u):
    k=w('c7','alarma')-.1; f=w('c7','escoba')-.5; on=int(t*6)%2; fondo_noche(c,'#3a2ac0'); piso(c,1530); casa(c,600,1530,1.25,t,1,1,'calma')
    c.glow(600,700,420,300,'#ff3f55' if on else '#ffb020',.9); g=1.45*ss(f,f+.35,t)**2; escoba(c,190,1400+60*ss(f,f+.35,t),g-.08)
    for s in(-1,1): [c.line(ell(600,860,300+j*95,300+j*95,0,18,(-.5 if s>0 else pi-.5),(.5 if s>0 else pi+.5)),15,'#ffd23c',.9) for j in range(2) if (int(t*8)+j)%2]
    e.etiqueta('¡FALSA ALARMA!',540,460,t,112,ini=w('c7','suena')-.1,col='#ff8a5a')
def e8(c,e,t,u):
    fondo_calido(c,'#c8f0e0','#4ac0a0','#ffffff'); q=[w('c8','cansado')-.1,w('c8','estresado')-.1,w('c8','café')-.25]; N=['CANSANCIO','ESTRÉS','CAFÉ TARDE']
    for i,(y,tt) in enumerate(zip((610,970,1330),q)):
        b=rebote(tt,t,.4)
        if b<=0: continue
        c.forma(rr(540,y,900,310,40),['#3a5cf0','#f0443c','#7a3ac8'][i],8,.3,13)
        with c.en(250,y,b): 
            if i==0:
                with c.en(0,30,1): carita(c,125,t,'bebe'); zetas(c,40,-40,t,2)
            elif i==1: cerebro(c,8*sin(t*40),10,112,t,'susto',brazos=False)
            else:
                with c.en(0,90,1.9): taza(c)
                vapor(c,0,-60,t,3,90,90)
        c.texto(N[i],400,y+34,104,'#fff6e6','brocha','i',n=(t-tt)*26)
def e9(c,e,t,u):
    k=w('c9','tranquilo')-.1; fondo_noche(c,'#1f6ac8'); estrellas(c,40,t)
    with c.en(820,520,.9): ventana(c,t)
    piso(c,1420,'#2a4a9a','#142a6a'); j=abs(sin(min(1,max(0,t-1)/.5)*pi))*50; cama(c,540,1180-j,.92,t,DU,0); zetas(c,230,960,t)
    b=rebote(w('c9','inofensivo')-.1,t,.4)
    if b>0:
        with c.en(300,620,b): c.forma(ell(0,0,140),'#22b06a',20,.5,14); c.line([(-62,4),(-16,54),(70,-50)],34,'#ffffff',1,'i',0)
    e.etiqueta('INOFENSIVO',600,830,t,104,ini=w('c9','inofensivo'),col='#8affb0')
def e10(c,e,t,u):
    k=w('c10','salvar')-.35; fondo_calido(c,'#ffe08a','#ff9a4a'); rayos(c,540,980,1300,t,20,'#fff6c0',.8*ss(k-.3,k,t)); b=rebote(k,t,.5)
    if t>k:
        with c.en(540,1060,1): c.forma(cat([(-180,-60),(180,-60),(330+20*sin(t*6),420),(0,500+20*sin(t*5)),(-330+20*sin(t*6+1),420)],True),lin(0,-60,0,480,(0,'#ff4a5a'),(1,'#a0102a')),80,.3,14)
    cerebro(c,540,1040-20*b,280+20*b,t,'feliz' if t>k else 'firme'); e.papel(['TE QUERÍA','SALVAR'],540,440,t-k,122,ini=0,vel=40)
def e11(c,e,t,u):
    fondo_noche(c,'#5a2ac0'); 
    with c.en(820,500,.9): ventana(c,t)
    piso(c,1480); k=w('c11','patea')-.15; g=ss(k,k+.12,t)*(1-ss(k+.5,k+.9,t)); cama(c,470,1240,.86,t,DU,0); zetas(c,190,1010,t); a=ss(k+.05,k+.6,t)
    with c.en(800+60*a,1010-260*sin(a*pi)+150*a,.78,-.2+1.5*a): figura(c,pose('sentado','cayendo',a),t,'lado',cara='sorpresa' if a>0 else 'cansado',**P2)
    if 0<g: 
        with c.en(800,1020,1): rayos(c,0,0,230,t*4,10,'#ffe26a',1)
    e.etiqueta('¡ENVÍASELO!',540,450,t,120,ini=.1,col='#ffd23c')
ESCENAS={f'c{i}':f for i,f in enumerate([e1,e2,e3,e4,e5,e6,e7,e8,e9,e10,e11],1)}
