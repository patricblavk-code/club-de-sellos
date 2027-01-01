import json,sys,os
for n in sys.argv[1:]:
    e=json.load(open(os.path.expanduser(f'~/maquina/episodios/{n}/episodio.json')));T=[]
    for s in e['escenas']:
        a,b=s['t0'],min(s['t1'],e['duracion']);d=b-a;T+=[a+.45*d,a+.92*d] if d<4.5 else [a+.25*d,a+.6*d,a+.94*d]
    print(','.join(f'{x:.1f}' for x in T))
