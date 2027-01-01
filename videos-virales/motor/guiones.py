# ep: (prefijo, [inicio de cada escena], palabras clave, titulo, musica, fuentes)
import os,re,json,shutil,subprocess,sys
G={
'cebolla':('z',['La cebolla crece','Mientras está','En un instante','Tus ojos','¿Y el ajo','Dos trucos','Envíaselo'],'llorar atacando hambre arma entera cortas gas ojos agua manguera ajo cuchillo nevera frío','Por qué la cebolla te hace llorar','alegre',['NPR','Library of Congress','The Conversation']),
'cuervos':('v',['En dos mil','Pero los cuervos','Y lo más','O sea','Así que','Etiqueta'],'cuervo cara máscara cavernícola perdonaron gritaban perseguían años chisme hijos respeto','Los cuervos recuerdan tu cara','misterio',['NWF','NPR','PBS Nova']),
'delfin':('d',['Piénsalo','Entonces','Una mitad','Y mientras','Después','Lo descubrieron','¿Te imaginas'],'delfín ahogarse aire medio cerebro descansa respirar ojo tiburón turno manatíes','Duerme con medio cerebro','calma',['Scientific American','PMC8665646']),
'groenlandia':('g',['Es el tiburón','¿Cómo supieron','En dos mil','No es exacto','Y otra locura','Nada despacio','¿Tú'],'país Groenlandia lentísimo ojos trescientos noventa columna ciento cincuenta adolescencia secreto','El tiburón de casi 400 años','misterio',['Science 2016','Smithsonian','Scientific American']),
'derrame':('r',['Uno','Dos','Tres','Con una','Puede ser','Y el reloj','¿Y si','Cara'],'tres cara sonría brazos habla emergencias derrame sangre cuatro media hospital Guarda','3 señales de un derrame cerebral','misterio',['NINDS','NHS','Cleveland Clinic']),
'apendice':('a',['Empieza','Te quita','Puede ser','Cuando se','Ojo','No tomes','¿Y se'],'barriga ombligo derecho hambre náuseas apéndice globo emergencia mitad seis urgencias laxante','Señales de apendicitis','misterio',['Cleveland Clinic','MedlinePlus'])}
if os.path.exists(os.path.expanduser('~/guiones2.py')):exec(open(os.path.expanduser('~/guiones2.py')).read())
nz=lambda s:re.sub(r'[¿?¡!,.:;]','',s).lower()
for n in sys.argv[1:]:
    pre,ini,kw,tit,mus,fu=G[n];d=os.path.expanduser(f'~/maquina/episodios/{n}');os.makedirs(d,exist_ok=True);v=os.path.expanduser(f'~/vid/{n}')
    t=[open(v+'/'+f).read().strip() for f in os.listdir(v) if f.endswith('.txt')][0];pos=[0];
    for s in ini:
        k=t.find(s,pos[-1]+3);assert k>0,(n,s);pos.append(k)
    K=set(nz(x) for x in kw.split());L=[]
    for i,a in enumerate(pos):
        x=t[a:pos[i+1] if i+1<len(pos) else None].strip();L.append(f'{pre}{i+1}|'+' '.join(f'*{q}*' if nz(q) in K else q for q in x.split()))
    open(d+'/guion.txt','w').write('\n'.join(L)+'\n');shutil.copy(v+'/voz.mp3',d);shutil.copy(v+'/seg.json',d)
    json.dump(dict(titulo=tit,musica=dict(tipo=mus,v=.45),fuentes=fu,sonidos=[dict(e=pre+'1',t=.1,s='golpe',v=.5)]+[dict(e=f'{pre}{i}',t=.35,s=['pop','chispa','golpe'][i%3],v=.4) for i in range(2,len(pos)+1)]),open(d+'/extra.json','w'),ensure_ascii=False)
    subprocess.run(['python3','armar.py','episodios/'+n],cwd=os.path.expanduser('~/maquina'),check=True)
