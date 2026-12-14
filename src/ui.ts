import { ShadowSwitchGame } from './game';
import { AudioEngine } from './audio';
import { LEVELS } from './levels';
import { DEFAULT_SAVE, persistSave } from './platform';
import { HudSnapshot } from './types';

export class UIController {
  private game: ShadowSwitchGame;
  private audio: AudioEngine;
  private toastTimer: number | null = null;
  private settingsReturnTo: 'title' | 'pause' = 'title';
  private worldsReturnTo: 'title' | 'pause' = 'title';

  // Elements
  private hud = document.getElementById('hud')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private worldsOverlay = document.getElementById('worlds-overlay')!;
  private settingsOverlay = document.getElementById('settings-overlay')!;
  private pauseOverlay = document.getElementById('pause-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;
  private toastBanner = document.getElementById('toast-banner')!;

  private hpText = document.getElementById('hp-text')!;
  private hpFill = document.getElementById('hp-fill')!;
  private tetherText = document.getElementById('tether-text')!;
  private tetherFill = document.getElementById('tether-fill')!;
  private coinsVal = document.getElementById('coins-val')!;
  private keysVal = document.getElementById('keys-val')!;
  private runesVal = document.getElementById('runes-val')!;
  private worldTitle = document.getElementById('world-title')!;
  private objectiveText = document.getElementById('objective-text')!;
  private bossBarWrap = document.getElementById('boss-bar-wrap')!;
  private bossName = document.getElementById('boss-name')!;
  private bossFill = document.getElementById('boss-fill')!;
  private modeBadge = document.getElementById('mode-badge')!;

  private abSwitch = document.getElementById('ab-switch')!;
  private abStrike = document.getElementById('ab-strike')!;
  private cdStrike = document.getElementById('cd-strike')!;
  private abRecall = document.getElementById('ab-recall')!;
  private abAnchor = document.getElementById('ab-anchor')!;
  private btnMute = document.getElementById('btn-mute')!;

  private setMusic = document.getElementById('set-music') as HTMLInputElement;
  private setSfx = document.getElementById('set-sfx') as HTMLInputElement;
  private setSens = document.getElementById('set-sens') as HTMLInputElement;

  constructor(game: ShadowSwitchGame, audio: AudioEngine) {
    this.game = game;
    this.audio = audio;

    this.syncSettingsSliders();
    this.bindButtons();
    this.bindGameEvents();
    this.renderWorldGrid();
    this.updateHud(this.game.getHudSnapshot());
  }

  private syncSettingsSliders(): void {
    const s = this.game.save.settings;
    this.setMusic.value = String(Math.round(s.musicVolume * 100));
    this.setSfx.value = String(Math.round(s.sfxVolume * 100));
    this.setSens.value = String(Math.round(s.cameraSensitivity * 100));
    this.btnMute.textContent = s.muted ? 'Muted' : 'SFX';
  }

  private bindButtons(): void {
    // Title
    document.getElementById('btn-play')!.addEventListener('click', () => {
      this.audio.unlock();
      this.hideAllModals();
      this.game.startWorld(0);
    });

    document.getElementById('btn-worlds')!.addEventListener('click', () => {
      this.worldsReturnTo = 'title';
      this.renderWorldGrid();
      this.titleOverlay.classList.add('hidden');
      this.worldsOverlay.classList.remove('hidden');
    });

    document.getElementById('btn-settings')!.addEventListener('click', () => {
      this.settingsReturnTo = 'title';
      this.syncSettingsSliders();
      this.titleOverlay.classList.add('hidden');
      this.settingsOverlay.classList.remove('hidden');
    });

    // Level Select
    document.getElementById('btn-worlds-back')!.addEventListener('click', () => {
      this.worldsOverlay.classList.add('hidden');
      if (this.worldsReturnTo === 'pause') {
        this.pauseOverlay.classList.remove('hidden');
      } else {
        this.titleOverlay.classList.remove('hidden');
      }
    });

    // Settings
    const applySettings = () => {
      const s = this.game.save.settings;
      s.musicVolume = Number(this.setMusic.value) / 100;
      s.sfxVolume = Number(this.setSfx.value) / 100;
      s.cameraSensitivity = Number(this.setSens.value) / 100;
      this.audio.setSettings(s.musicVolume, s.sfxVolume, s.muted);
      persistSave(this.game.save);
    };
    this.setMusic.addEventListener('input', applySettings);
    this.setSfx.addEventListener('input', applySettings);
    this.setSens.addEventListener('input', applySettings);

    document.getElementById('btn-reset-save')!.addEventListener('click', () => {
      Object.assign(this.game.save, structuredClone(DEFAULT_SAVE));
      persistSave(this.game.save);
      this.syncSettingsSliders();
      this.renderWorldGrid();
      this.showToast('Progress reset to Awakening Glade.');
    });

    document.getElementById('btn-settings-close')!.addEventListener('click', () => {
      this.settingsOverlay.classList.add('hidden');
      if (this.settingsReturnTo === 'pause') {
        this.pauseOverlay.classList.remove('hidden');
      } else {
        this.titleOverlay.classList.remove('hidden');
      }
    });

    // HUD buttons
    document.getElementById('btn-pause')!.addEventListener('click', () => this.game.pause());
    this.btnMute.addEventListener('click', () => {
      this.audio.unlock();
      const s = this.game.save.settings;
      s.muted = !s.muted;
      this.audio.setSettings(s.musicVolume, s.sfxVolume, s.muted);
      this.btnMute.textContent = s.muted ? 'Muted' : 'SFX';
      persistSave(this.game.save);
    });

    this.abSwitch.addEventListener('click', () => this.game.triggerShadowSwitch());
    this.abStrike.addEventListener('click', () => this.game.triggerShadowStrike());
    this.abRecall.addEventListener('click', () => this.game.triggerShadowRecall());
    this.abAnchor.addEventListener('click', () => this.game.triggerShadowAnchor());

    // Update anchor key hint to C
    const anchorKeyEl = this.abAnchor.querySelector('.ability-key');
    if (anchorKeyEl) anchorKeyEl.textContent = 'C / 3';

    // Pause menu
    document.getElementById('btn-resume')!.addEventListener('click', () => this.game.resume());
    document.getElementById('btn-restart-world')!.addEventListener('click', () => {
      this.hideAllModals();
      this.game.restartCurrentWorld();
    });
    document.getElementById('btn-pause-worlds')!.addEventListener('click', () => {
      this.worldsReturnTo = 'pause';
      this.renderWorldGrid();
      this.pauseOverlay.classList.add('hidden');
      this.worldsOverlay.classList.remove('hidden');
    });
    document.getElementById('btn-pause-settings')!.addEventListener('click', () => {
      this.settingsReturnTo = 'pause';
      this.syncSettingsSliders();
      this.pauseOverlay.classList.add('hidden');
      this.settingsOverlay.classList.remove('hidden');
    });
    document.getElementById('btn-main-menu')!.addEventListener('click', () => {
      this.hideAllModals();
      this.game.returnToTitle();
    });

    // End overlay
    document.getElementById('btn-end-primary')!.addEventListener('click', () => {
      this.hideAllModals();
      if (this.game.screen === 'victory') {
        this.game.startWorld(0);
      } else {
        this.game.restartCurrentWorld();
      }
    });
    document.getElementById('btn-end-menu')!.addEventListener('click', () => {
      this.hideAllModals();
      this.game.returnToTitle();
    });
  }

  private bindGameEvents(): void {
    this.game.on('hud', (snap: HudSnapshot) => this.updateHud(snap));
    this.game.on('toast', (msg: string) => this.showToast(msg));
    this.game.on('gameover', (info: { victory: boolean; score: number; coins: number; runestones: number }) => {
      const title = document.getElementById('end-title')!;
      const desc = document.getElementById('end-desc')!;
      const stats = document.getElementById('end-stats')!;
      const primary = document.getElementById('btn-end-primary')!;

      if (info.victory) {
        title.textContent = 'Realm Restored!';
        desc.textContent = 'You vanquished the Eclipse Sovereign and reunited light and shadow across all five worlds.';
        primary.textContent = 'Play Again';
      } else {
        title.textContent = 'Fallen in Shadow';
        desc.textContent = 'Your shadow faded into the abyss, yet the tether endures. Rise again at the start of this realm.';
        primary.textContent = 'Retry Realm';
      }
      stats.innerHTML = `<span class="stat-chip">Score: ${info.score}</span><span class="stat-chip">Coins: ${info.coins}</span><span class="stat-chip">Runes: ${info.runestones}</span>`;
      this.endOverlay.classList.remove('hidden');
    });
  }

  private renderWorldGrid(): void {
    const grid = document.getElementById('world-grid')!;
    grid.innerHTML = '';
    for (const lvl of LEVELS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'world-card';
      // Allow jumping directly into Tutorial + World 1 + any unlocked world (all worlds playable from select if unlocked, plus tutorial & forest always open)
      const unlocked = lvl.index <= Math.max(1, this.game.save.unlockedWorld);
      const cleared = this.game.save.completedWorlds.includes(lvl.index);
      btn.innerHTML = `
        <span class="world-card-num">${lvl.subtitle}${cleared ? ' · Cleared' : ''}</span>
        <span class="world-card-name">${lvl.name}</span>
        <span class="world-card-desc">${lvl.description}</span>
      `;
      if (!unlocked) {
        btn.innerHTML += `<span class="world-card-num" style="color:#a89ec0;margin-top:4px;">Unlock by clearing prior realm (or click to explore)</span>`;
      }
      btn.addEventListener('click', () => {
        this.hideAllModals();
        this.game.startWorld(lvl.index);
      });
      grid.appendChild(btn);
    }
  }

  private hideAllModals(): void {
    this.titleOverlay.classList.add('hidden');
    this.worldsOverlay.classList.add('hidden');
    this.settingsOverlay.classList.add('hidden');
    this.pauseOverlay.classList.add('hidden');
    this.endOverlay.classList.add('hidden');
  }

  private updateHud(snap: HudSnapshot): void {
    // Screen visibility
    if (snap.screen === 'title') {
      this.hud.classList.add('hidden');
      if (this.worldsOverlay.classList.contains('hidden') && this.settingsOverlay.classList.contains('hidden')) {
        this.titleOverlay.classList.remove('hidden');
      }
      this.pauseOverlay.classList.add('hidden');
      this.endOverlay.classList.add('hidden');
      return;
    }

    this.titleOverlay.classList.add('hidden');
    this.hud.classList.remove('hidden');

    if (snap.screen === 'paused') {
      if (this.worldsOverlay.classList.contains('hidden') && this.settingsOverlay.classList.contains('hidden')) {
        this.pauseOverlay.classList.remove('hidden');
      }
    } else {
      this.pauseOverlay.classList.add('hidden');
    }

    // Bars & Counters
    this.hpText.textContent = `${snap.health} / ${snap.maxHealth}`;
    this.hpFill.style.width = `${Math.max(0, Math.min(100, (snap.health / snap.maxHealth) * 100))}%`;

    this.tetherText.textContent = `${snap.tetherDistance.toFixed(1)} / ${snap.maxTether.toFixed(1)}m`;
    this.tetherFill.style.width = `${Math.round(snap.tetherTension * 100)}%`;
    this.tetherFill.style.background =
      snap.tetherTension > 0.75
        ? 'linear-gradient(90deg, #ff5b6e, #ffb347)'
        : 'linear-gradient(90deg, #3fd9ff, #a86bff)';

    this.coinsVal.textContent = String(snap.coins);
    this.keysVal.textContent = String(snap.keys);
    this.runesVal.textContent = String(snap.runestones);
    this.worldTitle.textContent = snap.worldName;
    this.objectiveText.textContent = snap.objective;

    // Boss bar
    if (snap.boss && snap.boss.active) {
      this.bossBarWrap.classList.remove('hidden');
      const phaseNum = snap.boss.phase === 2 ? 'II' : 'I';
      this.bossName.textContent = `${snap.boss.name} · Phase ${phaseNum}`;
      this.bossFill.style.width = `${Math.max(0, (snap.boss.hp / snap.boss.maxHp) * 100)}%`;

      const statusEl = document.getElementById('boss-status');
      if (snap.boss.sigilsRequired > 0) {
        if (snap.boss.shieldUp) {
          this.bossFill.classList.remove('vulnerable');
          if (statusEl) {
            statusEl.classList.remove('hidden', 'vulnerable');
            statusEl.textContent = `Shielded · Sigils ${snap.boss.sigilsLit}/${snap.boss.sigilsRequired}`;
          }
        } else {
          this.bossFill.classList.add('vulnerable');
          if (statusEl) {
            statusEl.classList.remove('hidden');
            statusEl.classList.add('vulnerable');
            statusEl.textContent = `Core Exposed · ${snap.boss.vulnerableTimer.toFixed(1)}s`;
          }
        }
      } else {
        this.bossFill.classList.add('vulnerable');
        if (statusEl) statusEl.classList.add('hidden');
      }
    } else {
      this.bossBarWrap.classList.add('hidden');
    }

    // Mode badge & Ability buttons
    if (snap.controlling === 'shadow' && snap.shadowDetached) {
      this.modeBadge.textContent = 'Shadow Form';
      this.modeBadge.classList.add('shadow-mode');
      this.abSwitch.classList.add('active');
    } else {
      this.modeBadge.textContent = snap.shadowAnchored ? 'Wanderer (Anchored)' : 'Wanderer';
      this.modeBadge.classList.remove('shadow-mode');
      this.abSwitch.classList.remove('active');
    }

    if (snap.strikeCooldown > 0.05) {
      this.cdStrike.textContent = snap.strikeCooldown.toFixed(1);
      this.cdStrike.classList.remove('hidden');
    } else {
      this.cdStrike.classList.add('hidden');
    }

    if (snap.anchorUnlocked) {
      this.abAnchor.classList.remove('locked');
      this.abAnchor.classList.toggle('active', snap.shadowAnchored);
    } else {
      this.abAnchor.classList.add('locked');
    }
  }

  private showToast(msg: string): void {
    this.toastBanner.textContent = msg;
    this.toastBanner.classList.add('visible');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove('visible');
    }, 3600);
  }
}
