import json, re, unicodedata, difflib, sys
txt = """Contador: ¿y si tu cartera de clientes te dejara ganancias todo el año? Así funciona el programa de socios de Jiban. Primero, los créditos. Cada factura electrónica usa unos 3 créditos: 2 para la autorización del SRI y 1 para enviarla por correo. Tú compras un stock mayorista de 5.000 créditos, válido por 365 días, con un descuento de convenio del 25 al 40%. Pagas entre 60 y 75 dólares, más IVA. Tu nivel depende de tu cartera: Bronce, Plata u Oro, según cuántas empresas manejas. Después, desde tu panel, fraccionas ese stock: transfieres 250, 500 o 1.500 créditos a cada cliente, y tú pones el precio. Mira a María, contadora independiente. Paga 75 dólares por su stock y cobra 25 dólares al año a 10 negocios: 250 dólares. Su ganancia: 175 dólares, un 70% de margen. Andrés invierte 65 dólares y vende 20 planes de 15 dólares a profesionales. Gana 235, y si cobra 5 dólares al mes por el servicio, llega a 1.435 dólares al año. Con solo 3 clientes recuperas tu inversión. Desde el cuarto, todo es ganancia. Y tu margen está protegido: si un cliente compra directo en Jiban, paga el precio público. Nunca ve tu tarifa. Sin cuotas mensuales: cobras primero y acreditas al instante. Y al renovar, tus créditos no se pierden. Activarlo es fácil: escríbenos por WhatsApp cuántas empresas manejas, activamos tu convenio el mismo día y empiezas a ganar."""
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
b=[{'jivan':'jiban','bronze':'bronce','fracciones':'fraccionas','dejará':'dejara','shivan':'jiban','posgres':'postgresql','recarga':'recargas','cola':'kola','plankton':'plancton','super':'superprofundo','aun':'aun'}.get(x,x) for x in b]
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
