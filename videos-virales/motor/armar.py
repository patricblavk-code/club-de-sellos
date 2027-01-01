#!/usr/bin/env python3
"""armar.py <carpeta> : guion.txt (id|texto con *clave*) + seg.json -> episodio.json (palabras, escenas, sonidos)"""
import sys,json,re,unicodedata,difflib,subprocess,os
n=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
d=sys.argv[1].rstrip('/');S=[w for w in json.load(open(d+'/seg.json')) if n(w['text'])];ex=json.load(open(d+'/extra.json')) if os.path.exists(d+'/extra.json') else {}
W=[];esc=[]
for l in open(d+'/guion.txt',encoding='utf-8'):
    if '|' not in l:continue
    i,t=l.strip().split('|',1);esc.append([i.strip(),len(W)]);W+=t.split()
a=[n(w) for w in W];b=[n(w['text']) for w in S];T=[None]*len(W)
for m in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
    for k in range(m.size):T[m.a+k]=(S[m.b+k]['start'],S[m.b+k]['end'],m.b+k)
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',d+'/voz.mp3']))
i=0
while i<len(W):
    if T[i]:i+=1;continue
    j=i
    while j<len(W) and not T[j]:j+=1
    sa=T[i-1][2]+1 if i else 0;sb=T[j][2]-1 if j<len(W) else len(S)-1
    if sb>=sa: t0,t1=S[sa]['start'],S[sb]['end']
    else: t0=T[i-1][1] if i else 0;t1=T[j][0] if j<len(W) else dur
    t1=max(t1,t0+.05*(j-i));L=[len(a[k])+2 for k in range(i,j)];c=t0;u=(t1-t0)/sum(L)
    for k in range(i,j):T[k]=(c,c+L[k-i]*u,sb if k==j-1 else sa-1);c+=L[k-i]*u
    i=j
P=[dict(p=w.replace('*',''),a=round(T[k][0],3),b=round(max(T[k][1],T[k][0]+.06),3),**({'clave':True} if '*' in w else {})) for k,w in enumerate(W)]
D=round((dur+1.2)*30)/30;E=[]
for q,(i,k) in enumerate(esc):E.append(dict(id=i,t0=0 if q==0 else round(max(0,P[k]['a']-.08),2)))
for q,e in enumerate(E):e['t1']=E[q+1]['t0'] if q+1<len(E) else D+1;e.update(ex.get('esc',{}).get(e['id'],{}))
tp={e['id']:e['t0'] for e in E}
so=[dict(t=max(0,e['t0']-.12),s='whoosh',v=.4,d=.4,p=.9+.2*(q%3)) for q,e in enumerate(E) if q]
for s in ex.get('sonidos',[]):
    s=dict(s);s['t']=round(tp[s.pop('e')]+s.get('t',0),2);so.append(s)
json.dump(dict(titulo=ex.get('titulo',d),duracion=D,subtitulo='A',marca=ex.get('marca',''),palabras=P,escenas=E,sonidos=so,musica=ex.get('musica',dict(tipo='misterio',v=.5)),fuentes=ex.get('fuentes',[])),open(d+'/episodio.json','w'),ensure_ascii=False,indent=0)
print(d,D,' '.join(f"{e['id']}:{e['t0']}" for e in E))
