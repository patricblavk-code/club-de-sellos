import json, re, unicodedata, difflib, sys
txt = """¿Qué hace exactamente Jiban? Te lo explico rápido. Jiban Advanced Systems es una empresa de software de Quito, Ecuador. Desde 2012 crea sistemas para empresas. Más de 14 años haciendo programas a la medida de cada negocio. Su idea es simple: cada negocio funciona distinto, así que merece un sistema hecho para él. Y todo lo construyen sobre tres pilares. Seguridad, para proteger tu información. Mantenibilidad, para mejorar el sistema sin romperlo. Y escalabilidad, para que crezca contigo. Ofrecen tres servicios. Uno: desarrollo de software. Crean el programa que tu empresa necesita, con tecnologías como .NET, Angular, SQL Server y PostgreSQL. Dos: automatizaciones. Robots de software que hacen las tareas repetitivas por ti, pruebas automáticas y reportes con Power BI. Tres: consultoría. Te asesoran en seguridad y arquitectura, y capacitan a tu equipo. Y su producto estrella es Jiban Advanced CRM: un sistema en la nube para manejar tu negocio y facturar electrónicamente. ¿Qué significa eso? En Ecuador, las facturas electrónicas tienen que estar autorizadas por el SRI. Advanced CRM las emite, las firma y las autoriza solas, y se las manda a tu cliente por WhatsApp y correo. También lleva tus ventas, tus clientes y tu inventario con códigos de barras. Y a fin de mes sincroniza tus compras del SRI, emite retenciones y genera el ATS, el anexo que reportas al SRI, más un Excel listo para tu contador. ¿Varias empresas o sucursales? Todo desde un solo lugar, con permisos para cada usuario. En computadora, tablet o celular. ¿Y cómo se paga? Hay dos planes. Pago por Uso: sin contratos ni mensualidades, recargas saldo y usas lo que necesitas. O Empresarial: todo sin límite y soporte 24/7. Pide tu demostración gratis en jiban.ec, o escríbenos al WhatsApp que ves en pantalla."""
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
b=[{'jivan':'jiban','hivan':'jiban','shivan':'jiban','posgres':'postgresql','recarga':'recargas','cola':'kola','plankton':'plancton','super':'superprofundo','aun':'aun'}.get(x,x) for x in b]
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
