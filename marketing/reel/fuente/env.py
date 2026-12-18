import wave, array, json, sys, math
w = wave.open(sys.argv[1]); sr = w.getframerate(); n = w.getnframes()
d = array.array('h', w.readframes(n)); fps = 30; step = sr // fps
vals = []
for i in range(0, len(d), step):
    seg = d[i:i+step]
    vals.append(math.sqrt(sum(x*x for x in seg)/max(1,len(seg))))
m = sorted(vals)[int(len(vals)*0.97)]
out = [round(min(1, v/m), 3) for v in vals]
open(sys.argv[2], 'w').write('window.ENV=' + json.dumps(out) + ';')
print(len(out))
