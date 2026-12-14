import { AssetBank } from './assets';
import { AudioEngine } from './audio';
import { ShadowSwitchGame } from './game';
import { UIController } from './ui';
import { loadSave, registerAutoSave } from './platform';

async function bootstrap(): Promise<void> {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  if (!canvas) throw new Error('Missing #game-canvas');

  const [save, assets] = await Promise.all([
    loadSave(),
    (async () => {
      const bank = new AssetBank();
      await bank.loadAll(4);
      return bank;
    })(),
  ]);

  const audio = new AudioEngine();
  audio.setSettings(save.settings.musicVolume, save.settings.sfxVolume, save.settings.muted);

  const game = new ShadowSwitchGame(canvas, assets, audio, save);
  new UIController(game, audio);

  registerAutoSave(() => game.save);
  game.startLoop();
}

bootstrap().catch((err) => {
  console.error('Shadow Switch bootstrap failed:', err);
});
