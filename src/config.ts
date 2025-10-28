import BootScene from './scenes/boot-scene'
import PreloaderScene from './scenes/preloader-scene'
import GameScene from './scenes/game-scene'

export const GameConfig: Phaser.Types.Core.GameConfig = {
  title: 'Tetris Random',
  version: '1.0.0',
  parent: 'game',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 540,
    height: 960,
  },
  type: Phaser.AUTO,
  pixelArt: true,
  roundPixels: false,
  antialias: false,
  backgroundColor: '#030710',
  scene: [BootScene, PreloaderScene, GameScene],
}
