import { GRAVITY_MS, TILE_SIZE } from '../consts/globals'
import SceneKey from '../consts/scene-key'

type Cell = 0 | 1
type Tile = {
  x: number
  y: number
}

export default class GameScene extends Phaser.Scene {
  private gfx!: Phaser.GameObjects.Graphics
  private grid: Cell[][] = []
  private currentTile!: Tile
  private dropTimer!: number

  constructor() {
    super({ key: SceneKey.Game })
  }

  create() {
    this.gfx = this.add.graphics()
    this.currentTile = { x: 5, y: 0 }
    this.dropTimer = 0
  }

  update(_: number, delta: number) {
    this.dropTimer += delta
    if (this.dropTimer >= GRAVITY_MS) {
      this.dropTimer = 0
      this.drawTile()
      this.moveTileDown()
    }
  }

  moveTileDown() {
    this.currentTile.y += 1
  }

  drawTile() {
    this.gfx.clear()
    this.gfx.fillStyle(0x007899)
    this.gfx.fillRect(this.currentTile.x * TILE_SIZE, this.currentTile.y * TILE_SIZE, TILE_SIZE, TILE_SIZE)
  }
}
