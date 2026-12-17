"""Arma la pista de audio del video "Limpia tus lentes" de Ópticas Mire Vea: música sintetizada (propia, sin derechos de terceros),
efectos sincronizados con las animaciones de promo.html y la voz en off de assets/voz/.
Uso: python3 audio.py  ->  build/musica.wav, build/sfx.wav, build/voz.wav (luego render.sh los mezcla)."""
import numpy as np, wave, subprocess, os
SR = 44100; DUR = 45.5; N = int(SR * DUR)
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'build'); os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)
t_all = np.arange(N) / SR

def save(name, x):
    x = np.clip(x, -1, 1); st = x if x.ndim == 2 else np.stack([x, x], 1)
    with wave.open(os.path.join(OUT, name), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())

def add(buf, at, sig):
    i = int(at * SR); j = min(len(buf), i + len(sig))
    if i < len(buf): buf[i:j] += sig[:j - i]

def env(n, a=0.005, d=0.2):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)

hz = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---------- música: 100 BPM, Fa maj7 - Mi m7 - Re m7 - Do maj7 (cálida, elegante) ----------
BPM = 108; beat = 60 / BPM; bar = beat * 4
L = np.zeros(N); R = np.zeros(N)
def kick():
    n = int(.35 * SR); t = np.arange(n) / SR
    f = 50 + 110 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * .9
def clap():
    n = int(.25 * SR); t = np.arange(n) / SR; nz = rng.standard_normal(n)
    nz = np.convolve(nz, np.ones(6) / 6, 'same'); return nz * np.exp(-t * 22) * .22
def hat():
    n = int(.06 * SR); t = np.arange(n) / SR; nz = rng.standard_normal(n); nz = np.diff(nz, prepend=0)
    return nz * np.exp(-t * 70) * .12
def pluck(f, d=.6, vol=.17):
    n = int(d * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t + 1.2 * np.exp(-t * 6) * np.sin(2 * np.pi * f * 2 * t))  # piano eléctrico FM
    return s * np.exp(-t * 5) * np.minimum(1, t / .004) * vol
def bass(f, d):
    n = int(d * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t)
    return s * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .03) * .32
def pad(fs, d):
    n = int(d * SR); t = np.arange(n) / SR; s = sum(np.sin(2 * np.pi * f * t + np.sin(2 * np.pi * .3 * t)) for f in fs)
    return s / len(fs) * np.minimum(1, t / .4) * np.minimum(1, (d - t) / .4) * .09
chords = [(48, [64, 67, 71]), (57, [64, 67, 72]), (53, [64, 69, 72]), (55, [62, 67, 71])]  # Cmaj7 Am7 Fmaj7 G
K, C, H = kick(), clap(), hat()
nb = int(DUR / bar) + 1
for b in range(nb):
    t0 = b * bar; root, notes = chords[b % 4]
    intro = t0 < bar * 1  # primer compás sin batería completa
    pd = pad([hz(m) for m in notes], bar); add(L, t0, pd); add(R, t0, pd)
    for k in range(4):
        tb = t0 + k * beat
        if not intro or k >= 2:
            add(L, tb, K); add(R, tb, K)
        if k in (1, 3) and not intro:
            add(L, tb, C * .9); add(R, tb, C)
        for h in (0, .5):
            hh = H * (1 if h else .6); add(L, tb + h * beat, hh * .8); add(R, tb + h * beat, hh)
        # bajo en corcheas
        for e in ((0,) if k % 2 else (0, .5)):
            bs = bass(hz(root - 12) * (2 if (k == 3 and e) else 1), beat * .45)
            add(L, tb + e * beat, bs); add(R, tb + e * beat, bs)
    # arpegio de plucks en semicorcheas (patrón)
    pat = [0, 1, 2, 1, 0, 2, 1, 2]
    for s16 in range(16):
        if s16 % 2 or (s16 % 4 and b % 2): continue
        m = notes[pat[s16 % 8]] + (12 if s16 in (6, 14) else 0)
        pl = pluck(hz(m)); pan = .5 + .35 * np.sin(s16)
        add(L, t0 + s16 * beat / 4, pl * (1 - pan) * 1.6); add(R, t0 + s16 * beat / 4, pl * pan * 1.6)
mus = np.stack([L, R], 1)
fade = np.ones(N); fo = int(2.2 * SR); fade[-fo:] = np.linspace(1, 0, fo); fade[:int(.05 * SR)] = np.linspace(0, 1, int(.05 * SR))
mus *= fade[:, None]; mus /= np.abs(mus).max() / .8
save('musica.wav', mus)

# ---------- efectos ----------
sfx = np.zeros(N)
def whoosh(d=.55, up=True):
    n = int(d * SR); t = np.arange(n) / SR; nz = rng.standard_normal(n)
    # filtro pasabanda móvil simple: suavizado variable
    out = np.zeros(n); y = 0.0
    a = np.linspace(.02, .35, n) if up else np.linspace(.35, .02, n)
    for i in range(n): y += a[i] * (nz[i] - y); out[i] = y
    e = np.sin(np.pi * t / d) ** 2; return out * e * .9
def popfx(f=900, d=.09, vol=.35):
    n = int(d * SR); t = np.arange(n) / SR; fr = f * (1 + 1.2 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40) * vol
def ding(f=1320, vol=.22):
    n = int(.7 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t * 6) * vol
def thud():
    n = int(.3 * SR); t = np.arange(n) / SR; f = 40 + 120 * np.exp(-t * 25)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .8 + rng.standard_normal(n) * np.exp(-t * 40) * .3) * np.exp(-t * 12)
def chime(vol=.12):  # brillo: arpegio rápido de campanitas
    o = np.zeros(int(1.2 * SR))
    for q, m in enumerate((84, 88, 91, 96)):
        n = int(.9 * SR); t = np.arange(n) / SR; c = np.sin(2 * np.pi * hz(m) * t) * np.exp(-t * 5) * vol
        i0 = int(q * .07 * SR); o[i0:i0 + n] += c[:len(o) - i0]
    return o
W = whoosh(); W2 = whoosh(.8)
def rub(d=.35, vol=.25):  # paño frotando el lente
    n = int(d * SR); t = np.arange(n) / SR; nz = rng.standard_normal(n)
    nz = np.convolve(nz, np.ones(3) / 3, 'same'); return nz * np.sin(np.pi * t / d) * (0.6 + .4 * np.sin(2 * np.pi * 18 * t)) * vol
def scratch():  # "rayón de disco" para la sorpresa
    n = int(.45 * SR); t = np.arange(n) / SR; f = 900 * np.exp(-t * 5) + 120
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * (rng.standard_normal(n) * .3 + .7) * np.exp(-t * 4) * .3
scene_starts = [6.2, 10, 15.8, 21.6, 31, 42]
for s in scene_starts: add(sfx, s - .25, W * .5)
add(sfx, .3, popfx(700, vol=.3)); add(sfx, .35, ding(1568, .12))           # llega el mensaje
for a_ in (2.2, 2.7, 3.3): add(sfx, a_, popfx(1000, vol=.2))
for k in range(6): add(sfx, 6.2 + .9 + k * .38, rub())                     # limpia los lentes
add(sfx, 6.2 + 3.2, chime(.14))
add(sfx, 10 + 1.05, scratch()); add(sfx, 10 + 1.6, popfx(500, .12, .3))   # se lee bien
add(sfx, 10 + 4.4, popfx(800, vol=.25))                                     # Jajajaja
add(sfx, 15.8 + 1.7, W * .4); add(sfx, 15.8 + 1.9, ding(1046, .16))
for a_ in (1.6, 3.4, 6.6): add(sfx, 21.6 + a_, W * .35); add(sfx, 21.6 + a_ + .35, popfx(500, .12, .28))
add(sfx, 31 + .2, thud() * .5); add(sfx, 31 + .5, chime(.12)); add(sfx, 31 + 3.6, ding(1046, .18))
add(sfx, 42 + .25, thud() * .45)
add(sfx, 42 + 1.2, popfx(1400, .05, .45)); add(sfx, 42 + 1.22, popfx(2200, .03, .3))   # clic del cursor
save('sfx.wav', sfx / max(1, np.abs(sfx).max() / .9))

# ---------- voz: cada frase en su segundo ----------
VOZ = [('g1', .9), ('g2', 6.6), ('g3', 11.0), ('g4', 14.5), ('n1', 16.1), ('n2', 21.9), ('n3', 31.3)]
voz = np.zeros(N)
for k, at in VOZ:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(HERE, 'assets/voz', f'{k}.mp3'), '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    add(voz, at, np.frombuffer(raw, '<i2') / 32768)
save('voz.wav', voz)
print('audio listo en', OUT)
