"""Musique originale Love Infinity — 120 BPM, 28 s (14 mesures de 2 s).
Synthèse numpy/scipy : pad, basse, kick, shaker, rim, marimba, riser, impacts, whooshes, pops.
Usage : python3 scripts/music.py public/li/music.wav
"""
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt

SR = 48000
DUR = 28.0
N = int(SR * DUR)
BEAT = 0.5
BAR = 2.0
rng = np.random.default_rng(7)


def t_(d):
    return np.arange(int(SR * d)) / SR


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def add(buf, sig, at, gain=1.0):
    i = int(at * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i] * gain


def lp(x, fc, order=2):
    return sosfilt(butter(order, fc, 'low', fs=SR, output='sos'), x)


def hp(x, fc, order=2):
    return sosfilt(butter(order, fc, 'high', fs=SR, output='sos'), x)


def env_adsr(n, a, d, s, r):
    e = np.ones(n) * s
    A, D, R = int(a * SR), int(d * SR), int(r * SR)
    e[:A] = np.linspace(0, 1, A, endpoint=False)
    e[A:A + D] = np.linspace(1, s, D, endpoint=False)[: max(0, min(D, n - A))]
    if R > 0:
        e[-R:] *= np.linspace(1, 0, R)
    return e


# Accords (Bm - G - D - A), une mesure chacun, en ré majeur
CHORDS = [[59, 62, 66], [55, 59, 62], [62, 66, 69], [57, 61, 64]]
ROOTS = [47, 43, 38, 45]

# --- pistes
pad = np.zeros(N)
bass = np.zeros(N)
drums = np.zeros(N)
mar = np.zeros(N)
fx = np.zeros(N)


def saw(f, d):
    t = t_(d)
    out = np.zeros_like(t)
    for det in (-0.12, 0.0, 0.11):
        ff = f * 2 ** (det / 12)
        out += 2 * ((t * ff) % 1) - 1
    return out / 3


# Pad : toutes les mesures, filtré, doux
for bar in range(14):
    ch = CHORDS[bar % 4]
    d = BAR + 0.6
    s = sum(saw(midi(m), d) for m in ch) / 3
    s = lp(s, 1400 if 2 <= bar < 13 else 900)
    s *= env_adsr(len(s), 0.35, 0.3, 0.8, 0.6)
    add(pad, s, bar * BAR, 0.22)

# Basse : à partir de la mesure 2, rythme syncopé (1, 2.75, 3.5)
for bar in range(2, 13):
    r = ROOTS[bar % 4]
    for pos, ln in ((0.0, 0.6), (0.75 * BEAT * 2, 0.3), (2.5 * BEAT, 0.4), (3.25 * BEAT, 0.2)):
        d = ln
        t = t_(d)
        f = midi(r)
        s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t)
        s *= env_adsr(len(s), 0.005, 0.1, 0.7, 0.06)
        add(bass, s, bar * BAR + pos, 0.5)


def kick():
    t = t_(0.35)
    f = 48 + 90 * np.exp(-t * 30)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 9)


def shaker(g=1.0):
    t = t_(0.07)
    return hp(rng.standard_normal(len(t)), 6000) * np.exp(-t * 60) * g


def rim():
    t = t_(0.08)
    return (np.sin(2 * np.pi * 1700 * t) * 0.6 + hp(rng.standard_normal(len(t)), 2500) * 0.4) * np.exp(-t * 70)


K = kick()
RIM = rim()
for bar in range(2, 13):
    b0 = bar * BAR
    # kick : 1, (2.5), 3
    for p in (0, 1.5, 2.0):
        add(drums, K, b0 + p * BEAT * 1.0 if p != 1.5 else b0 + 1.5 * BEAT, 0.8)
    # rim afro : 3e et 7e double-croches + 2e temps
    for s16 in (3, 6, 10, 13):
        add(drums, RIM, b0 + s16 * BEAT / 4, 0.22)
    # shaker : toutes les double-croches, accent sur les contretemps
    for s16 in range(16):
        add(drums, shaker(1.0 if s16 % 2 else 0.45), b0 + s16 * BEAT / 4, 0.16)


def marimba(f, d=0.6):
    t = t_(d)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + 0.25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 22)
    return s * np.minimum(1, t * 400)


# Arpège / motif marimba : intro calme puis motif syncopé
pattern = [0, 3, 6, 8, 10, 12, 14]  # positions en double-croches
for bar in range(0, 13):
    ch = CHORDS[bar % 4]
    notes = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12, ch[0] + 24, ch[2] + 12]
    pats = [0, 4, 8, 12] if bar < 2 else pattern
    for k, s16 in enumerate(pats):
        add(mar, marimba(midi(notes[k % len(notes)])), bar * BAR + s16 * BEAT / 4, 0.16 if bar < 2 else 0.14)

# Fin : accord final tenu + carillon (24 s → 28 s, drums coupés à 26 s)
final = sum(saw(midi(m), 4.2) for m in [62, 66, 69, 74]) / 4
final = lp(final, 1600) * env_adsr(int(4.2 * SR), 0.02, 0.6, 0.6, 1.6)
add(pad, final, 26.0, 0.26)
for k, m in enumerate([74, 78, 81, 86]):
    add(mar, marimba(midi(m), 1.6), 26.0 + k * 0.125, 0.15)


# --- FX
def riser(d):
    t = t_(d)
    s = bp_noise = hp(rng.standard_normal(len(t)), 1500)
    s = lp(s, 9000) * (t / d) ** 2
    return s


def impact():
    t = t_(1.2)
    s = np.sin(2 * np.pi * (40 + 60 * np.exp(-t * 20)) * t) * np.exp(-t * 4)
    s += lp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 10) * 0.4
    return s


def whoosh(d=0.45):
    t = t_(d)
    n = rng.standard_normal(len(t))
    sweep = np.exp(-((t - d * 0.55) / (d * 0.25)) ** 2)
    return lp(hp(n, 800), 5000) * sweep


def pop(f=900):
    t = t_(0.09)
    fr = f * (1 + 0.6 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 45)


def tick():
    t = t_(0.05)
    return np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 90)


add(fx, riser(1.8), 2.2, 0.25)
add(fx, impact(), 4.0, 0.55)
for at in (7.75, 11.75, 15.75, 19.75):
    add(fx, whoosh(), at, 0.35)
add(fx, impact(), 24.0, 0.4)
for at in (9.0, 9.35, 9.7):  # coches de vérification
    add(fx, tick(), at, 0.25)
for at, f in ((20.9, 820), (21.7, 980), (22.5, 1100)):  # bulles de chat
    add(fx, pop(f), at, 0.3)
add(fx, pop(1300), 25.2, 0.25)  # bouton CTA

# --- mix
mix = pad + bass * 0.9 + drums + mar + fx
# ducking léger de la musique sous les impacts
# reverb simple
ir_t = t_(1.6)
ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 4.2)
ir = lp(ir, 5000)
ir /= np.sqrt((ir ** 2).sum())
wet = fftconvolve(mix, ir)[:N]
mix = mix + 0.18 * wet
# fondus
fi = int(0.05 * SR)
mix[:fi] *= np.linspace(0, 1, fi)
fo = int(1.4 * SR)
mix[-fo:] *= np.linspace(1, 0, fo) ** 1.5
mix = np.tanh(mix * 0.9)
mix /= np.max(np.abs(mix)) / 0.89
st = np.stack([mix, np.roll(mix, int(0.004 * SR)) * 0.98 + mix * 0.02], 1)
wavfile.write(sys.argv[1], SR, (st * 32767).astype(np.int16))
print('ok', sys.argv[1], DUR)
