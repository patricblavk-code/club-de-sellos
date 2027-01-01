from arte import *
from arte import _ojitos
from ayuda import reloj_palabras
w=reloj_palabras(__file__)
YO=dict(piel='clara',pelo='liso',color_pelo='castaño',ropa='verde',pantalon='azul'); P2=dict(piel='oscura',pelo='moño',color_pelo='negro',ropa='morado')
def piso(c,y,a='#2a2f8a',b='#12144a'): c.fill([(-300,y),(W+300,y),(W+300,H+300),(-300,H+300)],lin(0,y,0,H,(0,a),(1,b)),3); c.line(seg((-300,y),(W+300,y)),11)
def zetas(c,x,y,t,n=3,col='#d8e4ff'):
    for k in range(n): g=(t*.5+k/n)%1; c.texto('Z',x+120*g+20*sin(g*8),y-260*g,50+80*g,(*hx(col)[:3],sin(g*pi)),'brocha')
def corcara(c,x,y,r,t,cara='firme'):
    from arte import _ojitos
    b=1+.07*abs(sin(t*5)); c.glow(x,y,r*1.9,r*1.9,'#ff8a9a',.6); c.fill([(x+(r*b+16)*1.15*sin(k/20*pi)**3,y-(r*b+16)*(13*cos(k/20*pi)-5*cos(k/10*pi)-2*cos(k*3/20*pi)-cos(k/5*pi))/14) for k in range(40)],T_,0); corazon(c,x,y,r*b)
    with c.en(x,y-r*.1): _ojitos(c,r*.9,t,cara)
def trago(c,x,y,e,niv=.7,g=0,t=0):
    """vaso corto con licor ambar y hielo; origen = centro de la base"""
    with c.en(x,y,e,g):
        V_=lambda k:(95+35*k); c.fill([(-95,0),(95,0),(130,-300),(-130,-300)],(.85,.93,1,.35),88,.3)
        h=-20-260*niv; a=V_(-h/300); c.fill([(-92,-14),(92,-14),(a-6,h),(-a+6,h)],lin(0,h,0,0,(0,'#ffc24a'),(1,'#c8641c')),12,.3); c.fill(ell(0,h,a-8,16),'#ffe09a',0,.5)
        if niv>.3:
            for i,(X,Y,r) in enumerate([(-34,h+44,.3),(38,h+62,-.25)]): c.forma(rr(X,Y+5*sin(t*3+i),74,74,14,r),(.9,.97,1,.75),30,.3,7)
        c.line([(-130,-300),(-95,0),(95,0),(130,-300)],13); c.line(ell(0,-300,130,24),11); c.line(seg((-88,-250),(-70,-50)),10,'#ffffff',.8)
def higado(c,x,y,r,t,cara='firme',brazo=True):
    with c.en(x,y+sin(t*2)*r*.02,1,.02*sin(t*1.3)):
        c.glow(0,0,r*1.7,r*1.2,'#ff9a7a',.55)
        if brazo:
            for s in(-1,1): c.line(cat([(s*r*.8,r*.1),(s*r*1.12,r*.30),(s*r*1.22,r*(.02+.10*sin(t*6+s)))]),max(11,r*.10),T_,1,'i',0); c.forma(ell(s*r*1.22,r*(.02+.10*sin(t*6+s)),r*.12),'#d8604a',0,.6,max(6,r*.04))
        c.forma(cat([(-r*1.0,-r*.10),(-r*.85,-r*.52),(-r*.30,-r*.66),(r*.35,-r*.56),(r*.98,-r*.38),(r*1.04,-r*.16),(r*.55,r*.10),(r*.05,r*.30),(-r*.35,r*.60),(-r*.80,r*.52)],True),lin(0,-r*.6,0,r*.6,(0,'#e8745a'),(1,'#8a2a24')),25,.3,max(9,r*.05))
        c.line(cat([(r*.18,-r*.56),(r*.10,-r*.1),(r*.16,r*.22)]),max(7,r*.035),'#7a2018',.8); c.line(cat([(-r*.8,-r*.36),(-r*.5,-r*.5),(-r*.2,-r*.54)]),max(8,r*.05),'#ffc0a0',.8)
        with c.en(-r*.28,0): _ojitos(c,r*.62,t,cara)
def gotita(c,x,y,r,t,cara='malo'):
    gota(c,x,y,r*1.5,'#ffb02e')
    with c.en(x,y+r*.25): _ojitos(c,r*.9,t,cara)
def rojas(c,t,v=420,n=12,sd=0):
    for i in range(n): X=((i*227+sd+t*v*(.7+.5*((i*37)%10)/10))%1500)-210; Y=640+((i*293)%760); r=54+(i%3)*12; c.forma(ell(X,Y+14*sin(t*3+i),r,r*.72,.3*sin(t*2+i)),'#ff3f4a',30,.3,9); c.fill(ell(X,Y+14*sin(t*3+i),r*.5,r*.3,.3*sin(t*2+i)),'#a01428',30,.3)
def vena(c,t): c.fill([(-300,-300),(W+300,-300),(W+300,H+300),(-300,H+300)],lin(0,0,0,H,(0,'#5a0a24'),(.5,'#c02a44'),(1,'#5a0a24')),0); [c.line([(x,(500 if s else 1500)+40*sin(x*.006+t*2+s*2)) for x in range(-40,1130,40)],46,'#ff8a8a',.8) for s in(0,1)]
def e1(c,e,t,u):
    fondo_calido(c,'#ffb04a','#c8401c','#ffe08a'); rayos(c,540,1000,1300,t,18,'#ffd86a',.5); g=ss(.9,1.5,t); piso(c,1480,'#7a3a1c','#4a1c10'); trago(c,540+20*sin(t*2),1470-60*g,1.75,.75,.16*g*sin(t*5),t); e.papel(['Tu cuerpo desde','el primer trago'],540,320,t,100,ini=-.4,vel=60)
def e2(c,e,t,u):
    vena(c,t); rojas(c,t)
    for i in range(5): X=((i*310+t*520)%1560)-240; gotita(c,X,760+((i*211)%520)+30*sin(t*4+i),62,t+i,'feliz')
    e.etiqueta('EN POCOS MINUTOS',540,440,t,102,ini=.1)
def e3(c,e,t,u):
    k=w('a3','relajado')-.2; l=w('a3','lento')-.3
    if t<k:
        f=w('a3','frena')-.1; fondo_noche(c,'#5a2ac0'); cerebro(c,540,1020,310,t if t<f else f+(t-f)*.3,'feliz' if t<f else 'mareado')
        for i in range(4): a=i*1.57+t*2; gotita(c,540+cos(a)*430,1000+sin(a)*330,50,t,'feliz')
        b=rebote(f,t,.35)
        if b>0:
            with c.en(540,560,b): c.forma([(cos(.3927+i*.7854)*150,sin(.3927+i*.7854)*150) for i in range(8)],'#e0201c',20,.3,14); c.line([(cos(.3927+i*.7854)*126,sin(.3927+i*.7854)*126) for i in range(9)],9,'#ffffff',1,'i',0); c.texto('PARE',0,30,92,'#ffffff','brocha')
    elif t<l:
        fondo_calido(c,'#c8f0e0','#4ac0a0','#ffffff'); 
        with c.en(540,1130,1.2,.05*sin(t*3)): figura(c,pose('parado','celebra',.35+.1*sin(t*4)),t,'frente',cara='feliz',**YO)
        e.etiqueta('RELAJADO',540,460,t,120,ini=k)
    else:
        q=t-l; fondo_espiral(c,t*.7,540,1000,'#3a2a9a'); 
        with c.en(330+210*q/2,1110,1.15,.16*sin(q*3.4)): figura(c,camina(q*.55),t,'lado',cara='cansado',**YO)
        for i in range(3): a=t*3+i*2.1; X,Y=420+210*q/2+cos(a)*150,620+sin(a)*40; c.fill([(X+cos(-pi/2+j*pi/5)*(36 if j%2==0 else 16),Y+sin(-pi/2+j*pi/5)*(36 if j%2==0 else 16)) for j in range(10)],'#ffd23c',0,.6)
        e.etiqueta('MÁS LENTO Y TORPE',540,440,t,100,ini=l,col='#ff8a5a')
def e4(c,e,t,u):
    k=w('a4','café')-.3; d=w('a4','ducha')-.25
    if t<k:
        fondo_calido(c,'#ffe08a','#ff9a4a'); m=w('a4','ritmo')-.5; higado(c,540,1010,330,t,'firme')
        for i in range(5): g=(t*.35+i/5)%1; gotita(c,-40+430*g,1330-60*sin(g*pi),42*(1-.5*g),t,'feliz')
        with c.en(930,1330,1): c.forma([(-90,-40),(90,-40),(70,110),(-70,110)],'#3a5cf0',88,.3,12); c.forma(ell(0,-40,92,24),'#8fb0ff',0,.4,9)
        e.etiqueta('TU HÍGADO LIMPIA',540,450,t,104,ini=w('a4','hígado')-.3) if t<m else e.etiqueta('A SU PROPIO RITMO',540,450,t,100,ini=m,col='#7fe0ff')
    else:
        fondo_noche(c,'#2a6ac8')
        for i,(x,tt) in enumerate([(290,k),(790,d)]):
            b=rebote(tt,t,.35)
            if b<=0: continue
            with c.en(x,1030,b):
                c.forma(ell(0,0,230),'#fff3d2',20,.2,14)
                if i==0:
                    with c.en(-10,95,2.2): taza(c)
                    vapor(c,0,-90,t,3,100,110)
                else:
                    c.line(cat([(120,-150),(40,-180),(-20,-120)]),22,'#6a7aa8',1,'i',0); c.forma([(-90,-90),(50,-130),(70,-70),(-70,-30)],'#9ab0e0',20,.3,11)
                    for j in range(12): g=(t*1.8+j/12)%1; X=-80+j*13; c.line(seg((X-20*g,-40+190*g),(X-26*g,-5+190*g),3),9,'#3aa8ff')
                q=ss(tt+.35,tt+.6,t); c.line(seg((-150,-150),(-150+300*q,-150+300*q)),36,'#e0201c',1 if q>0 else 0,'i',0)
                if q>0: c.line(ell(0,0,215),30,'#e0201c',1,'i',0)
        e.etiqueta('NO LO APURAN',540,500,t,118,ini=d,col='#ff8a5a')
def e5(c,e,t,u):
    vena(c,t); k=w('a5','vueltas')-.3; rojas(c,t,300,7); higado(c,540,1000,230,t,'mareado')
    for i in range(int(5+9*ss(0,2.5,t))): a=i*.63+t*1.7; r=1+.08*sin(t*3+i); gotita(c,540+cos(a)*400*r,1000+sin(a)*360*r,46,t+i,'feliz')
    e.etiqueta('SIGUE DANDO VUELTAS',540,420,t,94,ini=k)
def e6(c,e,t,u):
    fondo_noche(c,'#1a1f5a'); k=w('a6','dos')-.2; n=ss(k,w('a6','mil')+.2,t)
    for i in range(30):
        f,co=divmod(i,6); b=rebote(.1+i*.045,t,.3); X,Y=150+co*156,900+f*128
        if b>0: q=.75+.25*sin(t*5+i*1.7); c.glow(X,Y-44,60*q,64*q,'#ffc060',.8); c.forma(rr(X,Y+16,38,64,8),'#fff3e0',88,.2,8); c.fill(cat([(X-12,Y-28),(X,Y-66*q),(X+12,Y-28),(X,Y-16)],True),'#ffb02e',0,1)
    c.texto(f'{2.6*n:.1f}'.replace('.',',')+' millones',540,660,170,'#ffe08a','brocha') if t>k else None; c.texto('de muertes al año',540,760,84,'#d8e0ff','brocha') if t>k+.8 else None
    e.etiqueta('SEGÚN LA OMS',540,430,t,92,ini=.1)
def e7(c,e,t,u):
    fondo_calido(c,'#ffd0c0','#e86a5a','#ffffff'); q=[w('a7','cáncer')-.15,w('a7','corazón')-.15,w('a7','accidentes')-.15]; N=['CÁNCER','CORAZÓN','ACCIDENTES']
    for i,(y,tt) in enumerate(zip((640,990,1340),q)):
        b=rebote(tt,t,.4)
        if b<=0: continue
        c.forma(rr(540,y,900,300,40),['#5a2a9a','#c01a40','#1f3ab8'][i],8,.3,13)
        with c.en(250,y,b):
            if i==0: microbio(c,0,0,80,t,'malo',1,'#c478f0')
            elif i==1: corcara(c,0,0,100,t,'mareado')
            else:
                c.forma(cat([(-130,40),(-125,-10),(-70,-20),(-40,-80),(50,-80),(80,-20),(130,0),(130,40)],True),'#ffcf33',10,.3,11); c.forma([(-52,-22),(-28,-64),(4,-64),(4,-22)],'#bfeaff',0,.4,7); c.forma([(16,-22),(16,-64),(42,-64),(62,-22)],'#bfeaff',0,.4,7); [c.forma(ell(s*70,46,32),'#1a1c34',0,.4,9) for s in(-1,1)]
                c.line([(112,-60),(140,-96),(150,-50),(186,-70)],12,'#ff8a2a',1,'i',0)
        c.texto(N[i],400,y+34,100,'#fff6e6','brocha','i',n=(t-tt)*26)
def e8(c,e,t,u):
    a=w('a8','alterna')-.15; b=w('a8','si',1)-.1
    if t<a:
        fondo_calido(c,'#e0f8c8','#7ac85a','#ffffff'); r=rebote(w('a8','come')-.3,t,.4)
        with c.en(540,1050,r+.01): c.forma(ell(0,0,360,150),'#ffffff',10,.2,14); c.line(ell(0,0,270,104),9,'#a8b8d8'); c.forma(cat([(-220,-10),(-190,-120),(-60,-170),(70,-130),(90,-10),(-60,40)],True),'#c8742e',30,.3,12); c.forma(ell(150,-20,92,56),'#4ab85a',30,.5,11); [c.forma(ell(110+j*46,-70+(j%2)*18,38),'#ff4a3a',0,.5,9) for j in range(3)]
        vapor(c,500,860,t,4,260,200); e.etiqueta('1. COME ANTES',540,470,t,112,ini=w('a8','come')-.2)
    elif t<b:
        fondo_noche(c,'#1f7ac8'); trago(c,290,1380,1.15,.6,0,t)
        with c.en(780,1380,1.15): c.fill([(-95,0),(95,0),(122,-400),(-122,-400)],(.85,.95,1,.35),88,.3); c.fill([(-92,-14),(92,-14),(114,-340),(-114,-340)],lin(0,-340,0,0,(0,'#9ae0ff'),(1,'#3a9af0')),12,.3); c.line([(-122,-400),(-95,0),(95,0),(122,-400)],13); c.line(ell(0,-400,122,22),11)
        g=rebote(t*0+a+.1,t,.3); [c.line(ell(540,830,210,90,0,20,3.5+s*pi,5.9+s*pi),22,'#ffd23c',g if g<1 else 1,'i',0) for s in(0,1)]; e.etiqueta('2. ALTERNA CON AGUA',540,470,t,96,ini=a)
    else:
        q=t-b; fondo_noche(c,'#a01830'); r=rebote(b+.1,t,.4)
        with c.en(540,1030,r+.01,.5*(1-min(1,r))):
            c.line(ell(0,0,250),62,'#c8d0e8',1,'i',0); [c.line(seg((0,0),(cos(a_)*230,sin(a_)*230)),44,'#c8d0e8',1,'i',0) for a_ in(0,pi,pi/2)]; c.forma(ell(0,0,76),'#5a6a9a',0,.4,12)
        z=ss(b+.5,b+.8,t); (c.line(seg((250,740),(250+580*z,740+580*z)),54,'#ff3a2a',1,'i',0),c.line(ell(540,1030,360),44,'#ff3a2a',1,'i',0)) if z>0 else None; e.etiqueta('3. NO MANEJES',540,470,t,118,ini=b,col='#ff8a5a')
def e9(c,e,t,u):
    k=w('a9','hígado')-.2; fondo_calido(c,'#ffe08a','#ff9a6a'); 
    if t<k:
        with c.en(540,1130,1.2): figura(c,pose('parado','celebra',.4+.2*abs(sin(t*4))),t,'frente',cara='feliz',**P2)
        e.etiqueta('NO TE PIERDES NADA',540,450,t,94,ini=.3)
    else:
        rayos(c,540,1000,1300,t,20,'#fff6c0',.8); higado(c,540,1030-30*abs(sin(t*6)),340,t,'feliz'); [corazon(c,540+cos(i*1.05+t)*430,960+sin(i*1.05+t)*400,38+8*sin(t*5+i)) for i in range(6)]; e.papel(['¡GRACIAS!'],540,420,t-k,140,ini=0,vel=30)
def e10(c,e,t,u):
    fondo_noche(c,'#5a1f7a'); piso(c,1440,'#4a2a1c','#2a140e'); c.glow(540,820,620,520,'#ffb04a',.5)
    for i,(x,P,ex) in enumerate([(300,YO,1),(780,P2,-1)]):
        with c.en(x,1140,1.0,.04*sin(t*3+i),ex): figura(c,pose('parado',(0,-6,120,40,-10,10,5,0,-6,0),1),t,'lado',cara='feliz',**P)
    g=8*sin(t*6); trago(c,478+g,880,.42,.7,.1,t); trago(c,602-g,880,.42,.7,-.1,t); k=w('a10','última')-.2
    e.etiqueta('¡ENVÍASELO!',540,420,t,112,ini=.1) if t<k else e.papel(['"La última','y nos vamos"'],540,440,t-k,104,ini=0,vel=30)
ESCENAS={f'a{i}':f for i,f in enumerate([e1,e2,e3,e4,e5,e6,e7,e8,e9,e10],1)}
