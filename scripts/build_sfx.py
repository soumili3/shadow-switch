import os
import math
import struct
import wave
import numpy as np

OUT_DIR = "/workspace/assets/audio"
os.makedirs(OUT_DIR, exist_ok=True)
SR = 24000


def save_wav(name, samples):
    samples = np.clip(samples, -1.0, 1.0)
    pcm = (samples * 32767.0).astype(np.int16)
    path = os.path.join(OUT_DIR, name)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())
    print(f"Wrote {path} ({len(samples)/SR:.2f}s)")


def env_exp(t, attack=0.005, decay=0.15):
    a = np.clip(t / max(attack, 1e-4), 0.0, 1.0)
    d = np.exp(-t / max(decay, 1e-4))
    return a * d


def build_all():
    rng = np.random.default_rng(42)

    # 1. Footstep (soft stone tap)
    t = np.linspace(0, 0.09, int(SR * 0.09), endpoint=False)
    noise = rng.normal(0, 1, len(t))
    sig = (np.sin(2 * np.pi * 135 * t) * 0.45 + noise * 0.25) * env_exp(t, 0.004, 0.025)
    save_wav("sfx_step.wav", sig * 0.55)

    # 2. Jump (whoosh + upward chime)
    t = np.linspace(0, 0.24, int(SR * 0.24), endpoint=False)
    freq = 220 + 360 * (t / 0.24) ** 0.7
    phase = 2 * np.pi * np.cumsum(freq) / SR
    sig = (np.sin(phase) * 0.45 + np.sin(phase * 1.5) * 0.2) * env_exp(t, 0.01, 0.09)
    save_wav("sfx_jump.wav", sig * 0.65)

    # 3. Shadow Detach / Switch (mystical resonant shimmer)
    t = np.linspace(0, 0.42, int(SR * 0.42), endpoint=False)
    f1 = 260 + 280 * np.sin(t * 7.0) * np.exp(-t * 3.0)
    p1 = 2 * np.pi * np.cumsum(f1) / SR
    sig = (np.sin(p1) * 0.35 + np.sin(2 * np.pi * 523.25 * t) * 0.25 + np.sin(2 * np.pi * 783.99 * t) * 0.2) * env_exp(t, 0.015, 0.16)
    save_wav("sfx_shadow_switch.wav", sig * 0.75)

    # 4. Shadow Recall (reverse-like snap)
    t = np.linspace(0, 0.28, int(SR * 0.28), endpoint=False)
    freq = 640 - 420 * (t / 0.28)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    sig = (np.sin(phase) * 0.45 + np.sin(phase * 0.5) * 0.3) * env_exp(t, 0.008, 0.11)
    save_wav("sfx_recall.wav", sig * 0.72)

    # 5. Shadow Dash / Strike
    t = np.linspace(0, 0.26, int(SR * 0.26), endpoint=False)
    noise = rng.normal(0, 1, len(t))
    freq = 480 * np.exp(-t * 8.0) + 90
    phase = 2 * np.pi * np.cumsum(freq) / SR
    sig = (np.sin(phase) * 0.55 + noise * 0.35 * np.exp(-t * 14.0)) * env_exp(t, 0.005, 0.09)
    save_wav("sfx_dash.wav", sig * 0.8)

    # 6. Switch / Plate Activate (stone click + arcane chime)
    t = np.linspace(0, 0.38, int(SR * 0.38), endpoint=False)
    click = np.sin(2 * np.pi * 180 * t) * env_exp(t, 0.002, 0.025) * 0.6
    chime = (np.sin(2 * np.pi * 587.33 * t) * 0.35 + np.sin(2 * np.pi * 880.0 * t) * 0.28) * env_exp(t, 0.015, 0.16)
    save_wav("sfx_switch.wav", (click + chime) * 0.78)

    # 7. Coin Pickup (bright harmonic sparkle)
    t = np.linspace(0, 0.28, int(SR * 0.28), endpoint=False)
    s1 = np.sin(2 * np.pi * 987.77 * t) * env_exp(t, 0.004, 0.08)
    t2 = np.maximum(0, t - 0.06)
    s2 = np.sin(2 * np.pi * 1318.51 * t2) * env_exp(t2, 0.004, 0.12) * (t >= 0.06)
    save_wav("sfx_coin.wav", (s1 * 0.45 + s2 * 0.55) * 0.75)

    # 8. Runestone / Key / Checkpoint (majestic ascending chord)
    t = np.linspace(0, 0.75, int(SR * 0.75), endpoint=False)
    sig = np.zeros_like(t)
    for idx, f in enumerate([392.0, 493.88, 587.33, 783.99]):
        dt = np.maximum(0, t - idx * 0.065)
        mask = (t >= idx * 0.065).astype(float)
        sig += np.sin(2 * np.pi * f * dt) * env_exp(dt, 0.01, 0.28) * mask * 0.28
    save_wav("sfx_runestone.wav", sig * 0.85)

    # 9. Damage / Enemy Hit
    t = np.linspace(0, 0.25, int(SR * 0.25), endpoint=False)
    noise = rng.normal(0, 1, len(t))
    freq = 160 * np.exp(-t * 10.0) + 55
    phase = 2 * np.pi * np.cumsum(freq) / SR
    sig = (np.sin(phase) * 0.65 + noise * 0.35) * env_exp(t, 0.004, 0.08)
    save_wav("sfx_hit.wav", sig * 0.8)

    # 10. Boss Defeat / World Clear Fanfare
    t = np.linspace(0, 1.15, int(SR * 1.15), endpoint=False)
    sig = np.zeros_like(t)
    notes = [(392.0, 0.0), (493.88, 0.12), (587.33, 0.24), (783.99, 0.38), (987.77, 0.52)]
    for f, start in notes:
        dt = np.maximum(0, t - start)
        mask = (t >= start).astype(float)
        sig += (np.sin(2 * np.pi * f * dt) + 0.3 * np.sin(4 * np.pi * f * dt)) * env_exp(dt, 0.01, 0.38) * mask * 0.24
    save_wav("sfx_victory.wav", sig * 0.85)


    # 11. Boss Shield Shatter (crystalline burst + deep arcane drop)
    t = np.linspace(0, 0.68, int(SR * 0.68), endpoint=False)
    noise = rng.normal(0, 1, len(t))
    drop_f = 240 * np.exp(-t * 4.5) + 48
    drop_p = 2 * np.pi * np.cumsum(drop_f) / SR
    shimmer = (
        np.sin(2 * np.pi * 1046.5 * t) * 0.25
        + np.sin(2 * np.pi * 1396.9 * t) * 0.22
        + np.sin(2 * np.pi * 1760.0 * t) * 0.18
    ) * env_exp(t, 0.004, 0.18)
    boom = np.sin(drop_p) * env_exp(t, 0.01, 0.28) * 0.55
    crackle = noise * env_exp(t, 0.003, 0.09) * 0.35
    save_wav("sfx_shield_break.wav", (boom + shimmer + crackle) * 0.85)

    # 12. Boss Shield Deflect / Block (resonant metallic clang)
    t = np.linspace(0, 0.24, int(SR * 0.24), endpoint=False)
    clang = (
        np.sin(2 * np.pi * 310 * t) * 0.42
        + np.sin(2 * np.pi * 465 * t) * 0.30
        + np.sin(2 * np.pi * 740 * t) * 0.20
    ) * env_exp(t, 0.002, 0.075)
    save_wav("sfx_shield_block.wav", clang * 0.8)

    # 13. Shadow Minion Summon (dark eerie rising pulse)
    t = np.linspace(0, 0.52, int(SR * 0.52), endpoint=False)
    freq = 140 + 290 * (t / 0.52) ** 1.2
    phase = 2 * np.pi * np.cumsum(freq) / SR
    sig = (np.sin(phase) * 0.45 + np.sin(phase * 1.5) * 0.25 + np.sin(2 * np.pi * 92 * t) * 0.30) * env_exp(t, 0.03, 0.22)
    save_wav("sfx_minion_summon.wav", sig * 0.8)


if __name__ == "__main__":
    build_all()
