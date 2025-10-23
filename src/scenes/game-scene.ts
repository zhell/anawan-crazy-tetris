import { GRAVITY_MS, GRID_HEIGHT, GRID_WIDTH, TILE_SIZE } from '../consts/globals'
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
    this.dropTimer = 0

    this.grid = Array.from({ length: GRID_HEIGHT }, () => Array.from({ length: GRID_WIDTH }, () => 0))

    this.spawn()
    this.drawGrid()
  }

  update(_: number, delta: number) {
    this.dropTimer += delta
    if (this.dropTimer >= GRAVITY_MS) {
      this.dropTimer = 0
      if (!this.moveTileDown()) {
        this.addCurrentTileToGrid()
        this.spawn()
      }

      this.drawGrid()
    }
  }

  addCurrentTileToGrid() {
    this.grid[this.currentTile.y][this.currentTile.x] = 1
  }

  spawn() {
    this.currentTile = { x: 5, y: 10 }
  }

  moveTileDown() {
    if (this.currentTile.y + 1 >= GRID_HEIGHT) {
      return false
    }

    if (this.grid[this.currentTile.y + 1][this.currentTile.x] !== 0) {
      return false
    }

    this.currentTile.y += 1
    return true
  }

  drawGrid() {
    this.gfx.clear()
    this.gfx.fillStyle(0x007899)

    for (let y = 0; y < GRID_WIDTH; y++) {
      for (let x = 0; x < GRID_HEIGHT; x++) {
        if (this.grid[x][y] !== 0) {
          this.drawTileAt(y, x)
        }
      }
    }

    this.drawTileAt(this.currentTile.x, this.currentTile.y)
  }

  drawTileAt(x: number, y: number) {
    this.gfx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE)
  }
}
