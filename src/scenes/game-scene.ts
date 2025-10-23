import { GRAVITY_MS, GRID_HEIGHT, GRID_WIDTH, TILE_SIZE } from '../consts/globals'
import SceneKey from '../consts/scene-key'

type Cell = 0 | 1
type Tile = {
  x: number
  y: number
}
type Shape = Tile[]

export const SHAPES: Record<number, Shape> = {
  1: [
    { x: 0, y: 0 },
    { x: 0, y: 1 },
    { x: 1, y: 0 },
    { x: 1, y: 1 },
  ],
}

export default class GameScene extends Phaser.Scene {
  private gfx!: Phaser.GameObjects.Graphics
  private grid: Cell[][] = []
  private currentTile!: Tile
  private currentShapeId!: number
  private dropTimer!: number
  private gameOver!: boolean
  private gridOffsetX!: number

  constructor() {
    super({ key: SceneKey.Game })
  }

  create() {
    this.gameOver = false
    this.gfx = this.add.graphics()
    this.dropTimer = 0
    this.gridOffsetX = (this.scale.width - TILE_SIZE * GRID_WIDTH) / 2

    this.grid = Array.from({ length: GRID_HEIGHT }, () => Array.from({ length: GRID_WIDTH }, () => 0))

    this.input.keyboard?.on('keydown', this.handleKey, this)

    this.spawn()
    this.drawGrid()
  }

  update(_: number, delta: number) {
    if (this.gameOver) {
      return
    }

    this.dropTimer += delta
    if (this.dropTimer >= GRAVITY_MS) {
      this.dropTimer = 0
      if (!this.tryMoveTo(0, 1)) {
        this.addCurrentTileToGrid()
        this.clearLines()

        if (!this.spawn()) {
          this.end()
        }
      }
    }

    this.drawGrid()
  }

  clearLines() {
    for (let y = GRID_HEIGHT - 1; y >= 0; y--) {
      if (this.grid[y].every((c) => c !== 0)) {
        this.grid.splice(y, 1)
        this.grid.unshift(Array.from({ length: GRID_WIDTH }, () => 0))
        y++
      }
    }
  }

  handleKey(e: KeyboardEvent) {
    if (this.gameOver) {
      return
    }

    switch (e.key) {
      case 'ArrowLeft':
        this.tryMoveTo(-1, 0)
        break
      case 'ArrowRight':
        this.tryMoveTo(1, 0)
        break
      case 'ArrowDown':
        this.tryMoveTo(0, 1)
        this.dropTimer = 0
        break
    }
  }

  end() {
    console.log('game over')
    this.gameOver = true
  }

  addCurrentTileToGrid() {
    for (const tile of SHAPES[this.currentShapeId]) {
      const dx = this.currentTile.x + tile.x
      const dy = this.currentTile.y + tile.y
      this.grid[dy][dx] = 1
    }
  }

  spawn() {
    this.currentTile = { x: 5, y: 10 }
    this.currentShapeId = 1
    return this.isValidPosition(this.currentTile.x, this.currentTile.y)
  }

  tryMoveTo(dx: number, dy: number) {
    if (this.isValidPosition(this.currentTile.x + dx, this.currentTile.y + dy)) {
      this.currentTile.x += dx
      this.currentTile.y += dy
      return true
    }
    return false
  }

  isValidPosition(x: number, y: number) {
    for (const tile of SHAPES[this.currentShapeId]) {
      const dx = tile.x + x
      const dy = tile.y + y
      if (dy >= GRID_HEIGHT) {
        return false
      }
      if (this.grid[dy][dx] !== 0) {
        return false
      }
    }

    return true
  }

  drawGrid() {
    this.gfx.clear()
    const { width, height } = this.scale

    this.gfx.fillStyle(0x002859)
    this.gfx.fillRect(0, 0, this.gridOffsetX, height)
    this.gfx.fillRect(width - this.gridOffsetX, 0, this.gridOffsetX, height)

    this.gfx.fillStyle(0xff8426)
    for (let y = 0; y < GRID_WIDTH; y++) {
      for (let x = 0; x < GRID_HEIGHT; x++) {
        if (this.grid[x][y] !== 0) {
          this.drawTileAt(y, x)
        }
      }
    }

    this.drawShape()
  }

  drawShape() {
    const { x, y } = this.currentTile
    for (const tile of SHAPES[this.currentShapeId]) {
      this.drawTileAt(x + tile.x, y + tile.y)
    }
  }

  drawTileAt(x: number, y: number) {
    this.gfx.fillRect(this.gridOffsetX + x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE)
  }
}
