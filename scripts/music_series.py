"""Musiques originales de la série Love Infinity (120 BPM, mesures de 2 s).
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
preset = sys.argv[1]
out = sys.argv[2]
rng = np.random.default_rng({"pub": 11, "conseils": 23, "fil": 37}[preset])

CFG = {
    "pub": dict(dur=15.0, chords=[[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], roots=[45, 41, 36, 43],
                drums_from=0, drums_to=10, half=False, impacts=[2, 4, 6, 8, 10], whoosh=[1.8, 3.8, 5.8, 7.8, 9.8],
                riser=None, pops=[11.2], ending=13.0, pad_gain=0.18, mar_gain=0.13),
    "conseils": dict(dur=30.0, chords=[[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], roots=[48, 45, 41, 43],
                     drums_from=4, drums_to=24, half=True, impacts=[], whoosh=[3.85, 7.85, 11.85, 15.85, 19.85, 23.85],
                     riser=None, pops=[], ending=26.0, pad_gain=0.24, mar_gain=0.12),
    "fil": dict(dur=20.0, chords=[[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]], roots=[50, 47, 43, 45],
                drums_from=2, drums_to=16, half=False, impacts=[16.0], whoosh=[2.8, 7.8, 12.8],
                riser=(14.2, 1.8), pops=[9.6, 10.1, 17.6], ending=18.0, pad_gain=0.2, mar_gain=0.13),
}[preset]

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
