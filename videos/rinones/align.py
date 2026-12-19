import json, re, unicodedata, difflib, sys
txt = """¿Qué le pasa a tus riñones si dejas de darles agua? Son del tamaño de un puño, y reciben una cuarta parte de toda la sangre que bombea tu corazón. Cada día filtran más de 140 litros. Es como lavar toda tu sangre unas 30 veces al día. Solo 1 o 2 litros salen como orina. El resto vuelve a tu sangre. Ahora, deja de tomar agua. Con perder apenas un 2% de agua, tu cerebro lo nota. Suelta una hormona que le ordena a los riñones: no sueltes ni una gota. Por eso la orina se pone oscura. Es la misma basura, pero en mucha menos agua. Si pasa a diario, los minerales se juntan y forman cristales. Y crecen hasta ser piedras. En Estados Unidos, una de cada 11 personas tendrá un cálculo en el riñón alguna vez. Si la sed sigue, la sangre se espesa y llega menos a los riñones. Los filtros empiezan a fallar. Es una de las causas más comunes de daño renal agudo. Si el agua llega a tiempo, suelen recuperarse. Pero hay un caso que asusta. En Centroamérica, miles de cortadores de caña, jóvenes y sanos, empezaron a perder los riñones. Trabajan bajo un calor brutal. Se han documentado más de 20.000 muertes. Y una gran sospecha: calor y deshidratación, día tras día. Ojo, pasarse tampoco es bueno. Tus riñones sacan como mucho un litro de agua por hora. Si tomas muchísimo más de golpe, la sal de tu sangre se diluye, y eso también es peligroso. Mira tu orina hoy. Si está oscura, tus riñones te están pidiendo agua. Mándaselo a ese amigo que en todo el día solo toma café."""
txt = txt.replace(' | ',' ').replace('0,2 %','0,2%')
disp = txt.split()
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    return re.sub(r'[^a-z0-9]','',s)
W=json.load(open('words.json'))
# merge whisper split numbers like "12" ".262" and "0" ",2%"
ww=[]
for w in W:
    if ww and (re.match(r'^[.,]\d',w['w']) or w['w']=='%'): ww[-1]={'w':ww[-1]['w']+w['w'],'s':ww[-1]['s'],'e':w['e']}
    else: ww.append(dict(w))
a=[norm(x) for x in disp]; b=[norm(x['w']) for x in ww]
b=[{'cola':'kola','plankton':'plancton','super':'superprofundo','aun':'aun'}.get(x,x) for x in b]
sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
T=[None]*len(disp)
for tag,i1,i2,j1,j2 in sm.get_opcodes():
    if tag=='equal':
        for k in range(i2-i1): T[i1+k]=(ww[j1+k]['s'],ww[j1+k]['e'])
    elif tag=='replace' and j2>j1:
        s,e=ww[j1]['s'],ww[j2-1]['e']; n=i2-i1
        for k in range(n): T[i1+k]=(s+(e-s)*k/n, s+(e-s)*(k+1)/n)
# fill gaps
for i in range(len(T)):
    if T[i] is None:
        p=next(T[j][1] for j in range(i-1,-1,-1) if T[j]); 
        T[i]=(p,p+0.2)
out=[{'w':d,'s':round(t[0],3),'e':round(t[1],3)} for d,t in zip(disp,T)]
json.dump(out,open('subs.json','w'),ensure_ascii=False)
miss=[ (tag,a[i1:i2],b[j1:j2]) for tag,i1,i2,j1,j2 in sm.get_opcodes() if tag!='equal']
print(len(disp),len(ww)); print(miss)
