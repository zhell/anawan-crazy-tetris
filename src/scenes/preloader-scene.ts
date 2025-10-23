import SceneKey from '../consts/scene-key'

export default class PreloaderScene extends Phaser.Scene {
  constructor() {
    super({ key: SceneKey.Preloader })
  }

  preload() {}

  create() {
    this.scene.start(SceneKey.Game)
  }
}
