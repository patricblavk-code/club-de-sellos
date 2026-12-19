import json, re, unicodedata, difflib, sys
txt = """Dicen que el MP3 está obsoleto. ¿Seguro? Una encuesta en Estados Unidos dice que revisamos el celular unas 186 veces al día. Pones una canción… y te llega un mensaje. Otro. Una notificación. Y la canción se quedó sonando sola. Un MP3 hace una sola cosa: música. Sin notificaciones, sin redes, sin distracciones. Tampoco necesita internet. Ni datos, ni wifi, ni señal. En el bus, en el gym o en la montaña, tu música sigue sonando. Y ojo con esto: tu música es tuya. No depende de una suscripción, y no desaparece cuando una app la saca de su catálogo. En una tarjeta de 128 gigas caben más de 10.000 canciones en MP3. ¿Te importa el sonido? Este modelo lee FLAC y WAV, que son archivos sin pérdida, y trae un DAC Hi-Fi integrado. Con audífonos de cable, escuchas cada detalle tal como se grabó. Si prefieres sin cables, tiene Bluetooth. Y si quieres algo en vivo, radio FM. Y mientras tanto, la batería de tu celular sigue intacta para lo que de verdad la necesitas. Es pequeño, liviano, y perfecto para entrenar, para correr… o para que los niños escuchen música sin entrar a redes. ¿Obsoleto? No. Enfocado. Escríbenos y llévate el tuyo."""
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
b=[{'flak':'flac','wab':'wav','hifi':'hifi','cola':'kola','plankton':'plancton','super':'superprofundo','aun':'aun'}.get(x,x) for x in b]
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
