import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { HelloScene } from './scenes/HelloScene';

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: '#1a1a2e',
  pixelArt: true,
  autoRound: true,
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    parent: 'game-container',
  },
  render: {
    antialias: false,
    roundPixels: true,
    powerPreference: 'high-performance',
  },
  scene: [BootScene, HelloScene],
};
