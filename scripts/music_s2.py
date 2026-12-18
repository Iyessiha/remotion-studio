"""Musiques originales Love Infinity · Saison 2 (calées sur src/Saison2/plan.json).
Usage : python3 scripts/music_s2.py <id épisode> sortie.wav
Base : série 1 (120 BPM, mesures de 2 s).
Usage : python3 scripts/music_series.py <pub|conseils|fil> sortie.wav
- pub      : 15 s, énergique (afro-pop), impacts à chaque changement de plan (toutes les 2 s).
- conseils : 30 s, doux (demi-temps), pad + marimba + shaker léger, carte toutes les 4 s.
- fil      : 20 s, groove moyen, accents à 3, 8, 13 et 16 s.
"""
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt

SR = 48000
BEAT = 0.5
BAR = 2.0
import json
ep_id = sys.argv[1]
out = sys.argv[2]
PLAN = json.load(open("src/Saison2/plan.json"))
EP = next(e for e in PLAN["episodes"] if e["id"] == ep_id)
rng = np.random.default_rng(sum(map(ord, ep_id)))
beats = EP["beats"]
cuts = list(np.cumsum(beats))[:-1]
dur = float(sum(beats))
end_at = cuts[-1]
K = EP["key"]
MOODS = {
    "warm": ([[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], True, 0.24, 0.12),
    "groove": ([[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], False, 0.18, 0.13),
    "tender": ([[53, 57, 60], [57, 60, 64], [50, 53, 57], [48, 52, 55]], True, 0.26, 0.14),
}
ch, half, pg, mg = MOODS[EP["mood"]]
ch = [[m + K for m in c] for c in ch]
CFG = dict(dur=dur, chords=ch, roots=[c[0] - 12 for c in ch],
           drums_from=999 if EP["mood"] == "tender" else beats[0] - 0.01, drums_to=end_at - 0.01, half=half,
           impacts=[cuts[0], end_at] if EP["mood"] == "groove" else [end_at],
           whoosh=[c - 0.2 for c in cuts], riser=(end_at - 1.6, 1.6), pops=[end_at + 2.6],
           ending=end_at, pad_gain=pg, mar_gain=mg)
preset = ep_id
DUR = CFG["dur"]
N = int(SR * DUR)
NBARS = int(np.ceil(DUR / BAR))


def t_(d):
    return np.arange(int(SR * d)) / SR


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def add(buf, sig, at, gain=1.0):
    i = int(at * SR)
    if i >= len(buf) or i < 0:
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i] * gain


def lp(x, fc):
    return sosfilt(butter(2, fc, 'low', fs=SR, output='sos'), x)


def hp(x, fc):
    return sosfilt(butter(2, fc, 'high', fs=SR, output='sos'), x)


def env(n, a, d, s, r):
    e = np.ones(n) * s
    A, D, R = int(a * SR), int(d * SR), int(r * SR)
    e[:A] = np.linspace(0, 1, A, endpoint=False)
    k = max(0, min(D, n - A))
    e[A:A + k] = np.linspace(1, s, D, endpoint=False)[:k]
    if R:
        e[-R:] *= np.linspace(1, 0, R)
    return e


def saw(f, d):
    t = t_(d)
    return sum(2 * ((t * f * 2 ** (det / 12)) % 1) - 1 for det in (-0.1, 0, 0.12)) / 3


def marimba(f, d=0.6):
    t = t_(d)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + 0.25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 22)) * np.minimum(1, t * 400)


def kick():
    t = t_(0.35)
    f = 48 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def shaker(g):
    t = t_(0.07)
    return hp(rng.standard_normal(len(t)), 6000) * np.exp(-t * 60) * g


def rim():
    t = t_(0.08)
    return (np.sin(2 * np.pi * 1700 * t) * 0.6 + hp(rng.standard_normal(len(t)), 2500) * 0.4) * np.exp(-t * 70)


def clap():
    t = t_(0.2)
    n = hp(rng.standard_normal(len(t)), 1200)
    e = np.exp(-t * 25) + 0.6 * np.exp(-np.maximum(0, t - 0.012) * 40) * (t > 0.012)
    return lp(n, 7000) * e


def impact():
    t = t_(1.0)
    return np.sin(2 * np.pi * (40 + 60 * np.exp(-t * 20)) * t) * np.exp(-t * 5) + lp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 12) * 0.4


def whoosh(d=0.4):
    t = t_(d)
    return lp(hp(rng.standard_normal(len(t)), 800), 5000) * np.exp(-((t - d * 0.6) / (d * 0.25)) ** 2)


def pop(f):
    t = t_(0.09)
    return np.sin(2 * np.pi * np.cumsum(f * (1 + 0.6 * np.exp(-t * 60))) / SR) * np.exp(-t * 45)


pad = np.zeros(N); bass = np.zeros(N); drums = np.zeros(N); mar = np.zeros(N); fx = np.zeros(N)
CH, RT = CFG["chords"], CFG["roots"]
END = CFG["ending"]

for b in range(NBARS):
    at = b * BAR
    if at >= END:
        break
    ch = CH[b % 4]
    s = lp(sum(saw(midi(m), BAR + 0.6) for m in ch) / 3, 1300)
    add(pad, s * env(len(s), 0.3, 0.3, 0.8, 0.6), at, CFG["pad_gain"])
    # marimba
    notes = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12, ch[0] + 24, ch[2] + 12]
    pats = [0, 4, 8, 12] if CFG["half"] else [0, 3, 6, 8, 10, 12, 14]
    for k, s16 in enumerate(pats):
        add(mar, marimba(midi(notes[k % len(notes)])), at + s16 * BEAT / 4, CFG["mar_gain"])
    if CFG["drums_from"] <= at < CFG["drums_to"]:
        r = RT[b % 4]
        for pos, ln in ((0.0, 0.6), (0.75, 0.3), (1.25, 0.4), (1.625, 0.2)) if not CFG["half"] else ((0.0, 1.2), (1.25, 0.5)):
            tt = t_(ln)
            sg = (np.sin(2 * np.pi * midi(r) * tt) + 0.35 * np.sin(4 * np.pi * midi(r) * tt)) * env(len(tt), 0.005, 0.1, 0.7, 0.06)
            add(bass, sg, at + pos, 0.45)
        K = kick()
        kpos = (0, 0.75, 1.0) if not CFG["half"] else (0,)
        for p in kpos:
            add(drums, K, at + p, 0.75 if not CFG["half"] else 0.45)
        if CFG["half"]:
            add(drums, rim(), at + 1.0, 0.18)
        else:
            add(drums, clap(), at + 0.5, 0.22)
            add(drums, clap(), at + 1.5, 0.22)
            for s16 in (3, 6, 10, 13):
                add(drums, rim(), at + s16 * BEAT / 4, 0.18)
        for s16 in range(16):
            if CFG["half"] and s16 % 2:
                continue
            add(drums, shaker(1.0 if s16 % 2 else 0.5), at + s16 * BEAT / 4, 0.12 if CFG["half"] else 0.15)

# fin : accord tenu + carillon
fin = [CH[0][0] + 12, CH[0][1] + 12, CH[0][2] + 12, CH[0][0] + 24]
s = lp(sum(saw(midi(m), DUR - END + 0.5) for m in fin) / 4, 1500)
add(pad, s * env(len(s), 0.02, 0.6, 0.6, 1.2), END, 0.26)
for k, m in enumerate(fin):
    add(mar, marimba(midi(m + 12), 1.6), END + k * 0.125, 0.14)

for a in CFG["impacts"]:
    add(fx, impact(), a, 0.45)
for a in CFG["whoosh"]:
    add(fx, whoosh(), a, 0.3)
for a in CFG["pops"]:
    add(fx, pop(1100), a, 0.3)
if CFG["riser"]:
    a, d = CFG["riser"]
    tt = t_(d)
    add(fx, lp(hp(rng.standard_normal(len(tt)), 1500), 9000) * (tt / d) ** 2, a, 0.22)

mix = pad + bass + drums + mar + fx
it = t_(1.5)
ir = lp(rng.standard_normal(len(it)) * np.exp(-it * 4.2), 5000)
ir /= np.sqrt((ir ** 2).sum())
mix = mix + 0.2 * fftconvolve(mix, ir)[:N]
fi = int(0.04 * SR); mix[:fi] *= np.linspace(0, 1, fi)
fo = int(1.2 * SR); mix[-fo:] *= np.linspace(1, 0, fo) ** 1.5
mix = np.tanh(mix * 0.9)
mix /= np.max(np.abs(mix)) / 0.89
st = np.stack([mix, np.roll(mix, int(0.004 * SR)) * 0.98 + mix * 0.02], 1)
wavfile.write(out, SR, (st * 32767).astype(np.int16))
print('ok', preset, DUR)
