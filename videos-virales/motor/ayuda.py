import json,os,re,unicodedata
_n=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
def reloj_palabras(arch):
    E=json.load(open(os.path.join(os.path.dirname(os.path.abspath(arch)),'episodio.json'),encoding='utf-8'))
    def w(esc,pal,k=0):
        """segundo, dentro de la escena, en que se dice la palabra"""
        e=next(x for x in E['escenas'] if x['id']==esc); L=[p['a'] for p in E['palabras'] if _n(p['p'])==_n(pal) and e['t0']-.05<=p['a']<e['t1']]
        return L[k]-e['t0']
    return w
