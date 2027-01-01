from arte import *
from ayuda import reloj_palabras
w=reloj_palabras(__file__)
YO=dict(piel='morena',pelo='corto',color_pelo='castaño',ropa='azul'); AM=dict(piel='clara',pelo='liso',color_pelo='rojo',ropa='verde',gafas='#ffcf33')
DU={**YO,'cara':'calma'}
def piso(c,y,a='#2a2f8a',b='#12144a'): c.fill([(-300,y),(W+300,y),(W+300,H+300),(-300,H+300)],lin(0,y,0,H,(0,a),(1,b)),3); c.line(seg((-300,y),(W+300,y)),11)
def zetas(c,x,y,t,n=3,col='#d8e4ff'):
    for k in range(n): g=(t*.5+k/n)%1; c.texto('Z',x+120*g+20*sin(g*8),y-260*g,50+80*g,(*hx(col)[:3],sin(g*pi)),'brocha')
def basura(c,x,y,r,k=0,g=0):
    with c.en(x,y,1,g):
        if k%3==0: c.forma(cat([(-r*.8,-r*.3),(-r*.2,-r*.8),(r*.6,-r*.5),(r*.85,r*.3),(r*.1,r*.8),(-r*.7,r*.5)],True),'#8a7a5a',30,.4,8); c.line(cat([(-r*.4,-r*.1),(0,r*.2),(r*.4,-r*.1)]),6,T_,.7)
        elif k%3==1: c.forma(cat([(-r*.7,-r*.35),(0,-r*.9),(r*.7,-r*.35),(r*.85,r*.6),(0,r*.85),(-r*.85,r*.6)],True),'#3a3f5a',60,.4,8); c.line(seg((-r*.25,-r*.85),(r*.25,-r*1.15),4),9,'#ffcf33')
        else: c.forma(rr(0,0,r*1.3,r*1.5,8),'#c8742e',80,.4,8); c.line(seg((-r*.6,-r*.1),(r*.6,-r*.1),4),7,T_,.7)
def escoba(c,x,y,g,e=1):
    with c.en(x,y,e,g): c.line(seg((0,0),(0,-420)),22,'#c8742e',1,'i',0); c.forma([(-50,-10),(50,-10),(92,140),(-92,140)],'#ffcf33',88,.5,11); [c.line(seg((-55+j*28,16),(-72+j*36,130)),7,'#a8701a') for j in range(5)]; c.forma(rr(0,-8,120,36,10),'#f0443c',0,.3,9)
def e1(c,e,t,u):
    fondo_noche(c,'#2430b8'); z=1+.09*u
    with c.camara(z,420,1150):
        with c.en(830,560,1): ventana(c,t)
        piso(c,1420); cama(c,540,1180,.92,t,DU,0); zetas(c,230,960,t)
    e.papel(['¿Qué hace tu','cerebro al dormir?'],540,320,t,96,ini=-.4,vel=60)
def e2(c,e,t,u):
    k=w('s2','limpieza')-.5; fondo_espiral(c,t,540,1000,'#5a2ac0'); a=sin(t*7)*.3*(t>k); cerebro(c,540,1010-abs(sin(t*6))*26*(t>k),310,t,'feliz' if t>k else 'calma'); b=rebote(k,t,.35)
    if b>0:
        escoba(c,930,1230,-.25+a,1.15*b)
        with c.en(540,690-abs(sin(t*6))*26,b): c.forma(cat([(-210,60),(-190,-40),(-60,-120),(80,-116),(200,-30),(214,62)],True),'#ffcf33',10,.3,13); c.forma(rr(6,62,470,44,20),'#f29a12',0,.3,11)
        for i in range(6): g=(t*1.1+i/6)%1; basura(c,760-500*g,1420-70*sin(g*pi),26+6*(i%3),i,g*5)
    e.etiqueta('NO SE APAGA',540,440,t,112,ini=.05) if t<k else e.etiqueta('¡A LIMPIAR!',540,440,t,120,ini=k,col='#8affb0')
def e3(c,e,t,u):
    c.fill([(-300,-300),(W+300,-300),(W+300,H+300),(-300,H+300)],lin(0,0,0,H,(0,'#0a2a8a'),(.5,'#1a7ad8'),(1,'#0a2a8a')),0); 
    for i in range(26): y=(i*83)%1900; c.line([(x,y+26*sin(x*.008+t*3+i)) for x in range(-40,1130,40)],9+i%3*4,['#7fd8ff','#bff0ff','#3aa8ff'][i%3],.6)
    for i in range(9): g=(t*.42+i/9)%1; basura(c,-120+1350*g,720+((i*263)%760)+40*sin(g*9+i),40+10*(i%3),i,g*6+i)
    for i,(x,y,r) in enumerate([(170,700,150),(910,760,170),(540,1080,190),(130,1330,160),(950,1320,150)]):
        with c.en(x,y+12*sin(t*2+i)):
            for a in range(7): q=a*.9+i; c.line(cat([(cos(q)*r*.7,sin(q)*r*.7),(cos(q+.15)*r*1.15,sin(q+.15)*r*1.15),(cos(q)*r*1.5,sin(q)*r*1.5)]),24,'#ff9a5a',1,'i',0)
            c.forma(ell(0,0,r,r*.92),rad(-r*.3,-r*.3,r*1.6,(0,'#ffe0b0'),(1,'#ff8a4a')),30,.3,13); 
            from arte import _ojitos; _ojitos(c,r,t+i,'feliz')
    for i in range(14): g=(t*.7+i/14)%1; c.fill(ell(-60+1200*g,600+((i*317)%900),11+i%4*5),'#dff8ff',0,1)
    e.etiqueta('LAVADO NOCTURNO',540,450,t,104,ini=w('s3','corre')-.1,col='#7fe0ff')
def raton(c,x,y,e,t):
    with c.en(x,y,e):
        b=1+.02*sin(t*3); c.line(cat([(330,90),(460,60+20*sin(t*2)),(520,-40),(470,-110)]),20,'#ff9aa8',1,'i',1); c.forma(cat([(-380,70),(-300,-60),(-150,-110*b),(80,-220*b),(300,-130*b),(360,80),(200,130),(-200,130)],True),lin(0,-220,0,130,(0,'#d8deee'),(1,'#8a93b8')),20,.3,14)
        for X,Y in((-120,-170),(-210,-130)): c.forma(ell(X,Y,78,84),'#b8c0d8',0,.3,12); c.forma(ell(X+4,Y+8,44,50),'#ff9aa8',0,.4,6)
        c.fill(ell(-384,62,26,22),'#ff5a7a',0,1); c.line(cat([(-300,0),(-270,20),(-240,2)]),12,T_,1,'i',0); [c.line(seg((-330,60+q*14),(-470,40+q*34),4),5,T_,.7) for q in range(3)]; c.forma(ell(-120,134,60,24),'#ff9aa8',0,.4,9); c.forma(ell(190,136,76,26),'#ff9aa8',0,.4,9)
def e3b(c,e,t,u):
    fondo_calido(c,'#c8f0ff','#6ab0e8','#ffffff'); piso(c,1380,'#e8eef8','#a8b8d8'); c.forma(ell(540,1370,500,70),'#5a8cff',0,.3,12); raton(c,560,1230,1.05,t); zetas(c,230,1010,t,3,'#2436e0')
    with c.en(780,820,1,.5): c.line(ell(0,0,170,170),40,'#3a3f5a',1,'i',0); c.fill(ell(0,0,150),(.8,.95,1,.35),0,1); c.line(seg((0,180),(0,400)),50,'#c8742e',1,'i',0)
    e.etiqueta('VISTO EN RATONES',540,470,t,98,ini=w('s3b','ratones')-.3)
def camion(c,x,y,e,t,rue=1):
    with c.en(x,y+5*sin(t*30)*rue,e):
        c.glow(420,-90,300,150,'#fff0a0',.9); c.fill([(330,-110),(900,-210),(900,60),(330,-50)],(1,.95,.6,.35),0); c.forma(rr(-130,-210,560,300,30),lin(0,-360,0,-60,(0,'#4ad88a'),(1,'#128a52')),88,.2,14); [c.line(seg((-340+j*84,-340),(-340+j*84,-80)),9,'#0e6a40',.7) for j in range(1,6)]
        c.forma([(160,-60),(160,-290),(290,-290),(360,-170),(360,-60)],'#ffcf33',88,.3,13); c.forma([(200,-170),(200,-262),(276,-262),(322,-170)],'#bfeaff',20,.5,9); c.forma(rr(-20,-44,780,44,12),'#2a2f5a',0,.3,10)
        for X in(-280,-60,250): 
            c.forma(ell(X,0,72),'#1a1c34',0,.4,12); c.forma(ell(X,0,32),'#c8d0e8',0,.5,7); c.line(seg((X-26*cos(t*9*rue),-26*sin(t*9*rue)),(X+26*cos(t*9*rue),26*sin(t*9*rue)),4),7,T_)
def calle(c,t,v,amanece=0):
    c.fill([(-300,-300),(W+300,-300),(W+300,H+300),(-300,H+300)],lin(0,0,0,1400,(0,mezcla_col('#0a1048','#5ab0ff',amanece)),(1,mezcla_col('#2a2f9a','#ffc08a',amanece))),None); estrellas(c,40,t) if amanece<.4 else None
    for i in range(8):
        h=430+((i*173)%330); x=((i*230-v*.5)%1840)-300; c.forma([(x,1340-h),(x+205,1340-h),(x+205,1340),(x,1340)],mezcla_col(['#3a3ac0','#5a2aa8','#2a4ab8'][i%3],'#e89a6a',amanece*.6),88,.1,12)
        for a in range(2):
            for b in range(3): c.fill(rr(x+58+a*90,1400-h+b*120,46,62,5),'#ffd86a' if (i*5+a*3+b)%4==0 else mezcla_col('#141a5a','#8a5a7a',amanece),0,.6)
    c.fill([(-300,1340),(W+300,1340),(W+300,H+300),(-300,H+300)],lin(0,1340,0,H,(0,'#4a4f78'),(1,'#22264a')),2); c.line(seg((-300,1340),(W+300,1340)),12); [c.line(seg((((j*260-v)%1560)-240,1490),(((j*260-v)%1560)-110,1490),4),18,'#ffe26a') for j in range(6)]
def e4(c,e,t,u):
    k=w('s4','pero')-.1
    if t<k:
        calle(c,t,t*420); 
        for j in range(3): X=((j*520-t*420)%1560)-240; basura(c,X,1310,46,1); basura(c,X+70,1322,36,0)
        camion(c,500,1420,1.02,t); e.etiqueta('EL CAMIÓN DE NOCHE',540,450,t,92,ini=w('s4','camión')-.1,col='#8affb0')
    else:
        q=t-k; a=ss(0,1.6,q); calle(c,t,k*420,a); c.glow(840,700,300,300,'#ffe08a',a); c.fill(ell(840,860-160*a,110),(1,.85,.3,a),0,.8)
        for j in range(9): basura(c,560+((j*67)%470),1330-((j*59)%150),58,j,j)
        camion(c,250,1420,.9,t,0); reloj(c,250,690,125,5.8+min(1.2,q*.5)); e.etiqueta('¡RUTA INCOMPLETA!',540,450,t,96,ini=w('s4','alcanza')-.1,col='#ff8a5a')
def corcara(c,x,y,r,t,cara='firme'):
    from arte import _ojitos
    b=1+.07*abs(sin(t*5)); c.glow(x,y,r*1.9,r*1.9,'#ff8a9a',.6); c.fill([(x+(r*b+16)*1.15*sin(k/20*pi)**3,y-(r*b+16)*(13*cos(k/20*pi)-5*cos(k/10*pi)-2*cos(k*3/20*pi)-cos(k/5*pi))/14) for k in range(40)],T_,0); corazon(c,x,y,r*b)
    with c.en(x,y-r*.1): _ojitos(c,r*.9,t,cara)
def e5(c,e,t,u):
    fondo_noche(c,'#a01850'); c.remolino(540,1000,900,1); corcara(c,540,1010,320,t,'mareado' if t>1 else 'susto'); zetas(c,760,720,t,2); e.etiqueta('TU CORAZÓN TAMBIÉN',540,450,t,94,ini=w('s5','corazón')-.1,col='#ff8a9a')
def e6(c,e,t,u):
    a=w('s6','encontró')-.1; b=w('s6','veinte')-.3
    if t<a:
        fondo_calido(c,'#ffe08a','#ff9a4a'); n=ss(.2,a-.3,t); f=(w('s6','personas'))
        for i in range(42):
            fi,co=divmod(i,7); x=112+co*143+(fi%2)*20; y=800+fi*118
            if i<42*n+1:
                with c.en(x,y+abs(sin(t*4+i))*-9): carita(c,52,t+i,'bebe' if i%3 else 'confuso') if 0 else (c.forma(ell(0,0,46),['#ffc48c','#a8683f','#ffd9b0','#c27845'][i%4],30,.4,8),c.fill(ell(0,-26,44,26),['#0c0f38','#4a2418','#b8401c'][i%3],0,.3),[c.fill(ell(s*16,4,6,8),T_,0,1) for s in(-1,1)],c.line(cat([(-14,20),(0,28),(14,20)]),6,T_))
        e.etiqueta('+460.000 PERSONAS',540,530,t,100,ini=.5)
    else:
        fondo_noche(c,'#1f3ab8'); c.line(seg((110,1420),(970,1420)),14,'#fff6e6',1,'i',0); g1=ss(a+.2,a+.9,t); g2=ss(a+.5,a+1.2,t); g3=ss(b,b+.5,t)
        h=430; c.forma([(200,1420-h*g1),(430,1420-h*g1),(430,1420),(200,1420)],'#4ad88a',88,.15,13); c.forma([(650,1420-h*(g2+.2*g3)),(880,1420-h*(g2+.2*g3)),(880,1420),(650,1420)],'#ff5a4a',88,.15,13)
        if g3>0: c.forma([(650,1420-h*(1+.2*g3)),(880,1420-h*(1+.2*g3)),(880,1420-h),(650,1420-h)],'#ffcf33',0,.3,11); c.texto('+20 %',765,900-20*g3,150*rebote(b,t,.4)+.1,'#ffcf33','brocha')
        c.texto('6 o más',315,1380,66,'#0b0d2a','brocha'); c.texto('menos de 6',765,1380,56,'#0b0d2a','brocha'); 
        with c.en(315,870,.7): corcara(c,0,0,120,t,'feliz')
        e.etiqueta('MÁS INFARTOS',540,560,t,108,ini=w('s6','infartos')-.5,col='#ff8a5a'); c.texto('horas de sueño',540,720,70,'#bcd0ff','brocha')
def e7(c,e,t,u):
    k=w('s7','siete')-.2; fondo_espiral(c,t*.6,540,1000,'#2a1a9a'); g=min(1,max(0,(t-k)/1.3)); reloj(c,540,1030,330,11+ (8*g)); 
    if t<k: e.etiqueta('¿CUÁNTO?',540,470,t,130,ini=.05)
    else: e.papel(['7 a 9 horas'],540,470,t-k,150,ini=0,vel=40)
def e8(c,e,t,u):
    a=w('s8','oscurece')-.1; b=w('s8','acuéstate')-.1
    if t<a:
        fondo_noche(c,'#2a3ac8'); piso(c,1420); cama(c,400,1200,.72,t,DU,0); g=ss(w('s8','lejos')-.3,w('s8','lejos')+.4,t)
        with c.en(mezcla(420,900,g),mezcla(820,1080,g)-120*sin(g*pi),mezcla(.8,.46,g),.2*sin(t*3)+g*6.28): celular(c,True,f=1-.6*g)
        e.etiqueta('1. CELULAR LEJOS',540,470,t,98,ini=.1)
    elif t<b:
        q=t-a; d=ss(.2,.7,q); fondo_calido(c,mezcla_col('#ffe6bc','#141a5a',d),mezcla_col('#ffc78e','#0a0e3a',d),mezcla_col('#fff6d8','#1a2470',d)); 
        with c.en(540,960,1.5): ventana(c,t)
        with c.en(mezcla(-420,-40,d),560,1.5): cortina(c,640,1,t)
        with c.en(mezcla(1500,1120,d),560,1.5,0,-1): cortina(c,640,1,t)
        with c.en(200,1500,1.3): lampara(c,1-d)
        e.etiqueta('2. CUARTO OSCURO',540,470,t,98,ini=a)
    else: fondo_espiral(c,t*.5,540,1030,'#1a5ac8'); reloj(c,540,1030,310,10); e.etiqueta('3. LA MISMA HORA',540,470,t,98,ini=b)
def e9(c,e,t,u):
    k=w('s9','turno')-.2; f=t>k; fondo_noche(c,'#5a2ac0') if not f else fondo_calido(c,'#ffe08a','#ff9a6a'); rayos(c,540,1000,1300,t,20,'#fff6c0',.8) if f else zetas(c,760,720,t)
    cerebro(c,540,1020-30*abs(sin(t*5))*f,320,t,'feliz' if f else 'calma')
    if f:
        for i in range(9): a=i*.7+t*.5; r=430+30*sin(t*4+i); x,y=540+cos(a)*r,1000+sin(a)*r*.95; z=34+14*sin(t*7+i*2); c.fill([(x,y-z),(x+z*.25,y-z*.25),(x+z,y),(x+z*.25,y+z*.25),(x,y+z),(x-z*.25,y+z*.25),(x-z,y),(x-z*.25,y-z*.25)],'#ffffff',0,1)
        e.etiqueta('¡CABEZA LIMPIA!',540,470,t,112,ini=w('s9','limpieza')-.1,col='#8affb0')
    else: e.etiqueta('NO ES PERDER EL TIEMPO',540,470,t,80,ini=.1)
def e10(c,e,t,u):
    fondo_noche(c,'#1a2490')
    with c.en(900,430,.75): ventana(c,t)
    with c.camara(.86,540,1400): busto(c,t,cara='cansado',cara2='sorpresa',u=ss(1.6,2.0,t),parpadeos=(.7,1.3,2.8),**AM)
    e.papel(['¡A DORMIR!'],470,330,t,130,ini=.2,vel=30)
ESCENAS=dict(s1=e1,s2=e2,s3=e3,s3b=e3b,s4=e4,s5=e5,s6=e6,s7=e7,s8=e8,s9=e9,s10=e10)
