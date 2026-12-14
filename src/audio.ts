export type SfxName =
  | 'step'
  | 'jump'
  | 'shadow_switch'
  | 'recall'
  | 'dash'
  | 'switch'
  | 'coin'
  | 'runestone'
  | 'hit'
  | 'victory'
  | 'shield_break'
  | 'shield_block'
  | 'minion_summon';

const SFX_FILES: Record<SfxName, string> = {
  step: 'assets/audio/sfx_step.wav',
  jump: 'assets/audio/sfx_jump.wav',
  shadow_switch: 'assets/audio/sfx_shadow_switch.wav',
  recall: 'assets/audio/sfx_recall.wav',
  dash: 'assets/audio/sfx_dash.wav',
  switch: 'assets/audio/sfx_switch.wav',
  coin: 'assets/audio/sfx_coin.wav',
  runestone: 'assets/audio/sfx_runestone.wav',
  hit: 'assets/audio/sfx_hit.wav',
  victory: 'assets/audio/sfx_victory.wav',
  shield_break: 'assets/audio/sfx_shield_break.wav',
  shield_block: 'assets/audio/sfx_shield_block.wav',
  minion_summon: 'assets/audio/sfx_minion_summon.wav',
};

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private buffers = new Map<SfxName, AudioBuffer>();
  private bgmEl: HTMLAudioElement | null = null;
  private unlocked = false;
  private loadingStarted = false;

  musicVolume = 0.55;
  sfxVolume = 0.8;
  muted = false;

  unlock(): void {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
        this.sfxGain = this.ctx.createGain();
        this.sfxGain.connect(this.ctx.destination);
        this.applyVolumes();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.bgmEl) {
      this.bgmEl = new Audio('assets/audio/bgm_adventure.mp3');
      this.bgmEl.loop = true;
      this.bgmEl.preload = 'auto';
      this.applyVolumes();
    }
    if (!this.unlocked) {
      this.unlocked = true;
      this.bgmEl.play().catch(() => {});
    }
    if (!this.loadingStarted && this.ctx) {
      this.loadingStarted = true;
      this.preloadSfx();
    }
  }

  private async preloadSfx(): Promise<void> {
    if (!this.ctx) return;
    const entries = Object.entries(SFX_FILES) as [SfxName, string][];
    await Promise.all(
      entries.map(async ([name, url]) => {
        try {
          const resp = await fetch(url);
          if (!resp.ok) return;
          const buf = await resp.arrayBuffer();
          if (this.ctx) {
            const decoded = await this.ctx.decodeAudioData(buf);
            this.buffers.set(name, decoded);
          }
        } catch {
          // Ignore audio decode failure in headless environments
        }
      })
    );
  }

  applyVolumes(): void {
    const mVol = this.muted ? 0 : this.musicVolume;
    const sVol = this.muted ? 0 : this.sfxVolume;
    if (this.bgmEl) {
      this.bgmEl.volume = Math.max(0, Math.min(1, mVol * 0.65));
    }
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(sVol, this.ctx.currentTime);
    }
  }

  setSettings(musicVolume: number, sfxVolume: number, muted: boolean): void {
    this.musicVolume = musicVolume;
    this.sfxVolume = sfxVolume;
    this.muted = muted;
    this.applyVolumes();
  }

  play(name: SfxName, volume = 1.0, pitchJitter = 0.06): void {
    if (this.muted || !this.ctx || !this.sfxGain) return;
    const buf = this.buffers.get(name);
    if (!buf) return;
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = 1 + (Math.random() * 2 - 1) * pitchJitter;
      const g = this.ctx.createGain();
      g.gain.value = volume;
      src.connect(g);
      g.connect(this.sfxGain);
      src.start();
    } catch {
      // Safe no-op
    }
  }
}
