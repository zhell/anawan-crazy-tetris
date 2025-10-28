import { GRAVITY_MS, GRID_HEIGHT, GRID_WIDTH, TILE_SIZE } from '../consts/globals'
import SceneKey from '../consts/scene-key'
import Bag from '../utils/bag'

type Cell = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
type Tile = {
  x: number
  y: number
}
type Shape = Tile[][]

const COLORS = {
  1: 0x77d6c1,
  2: 0x1c92a7,
  3: 0xd1401f,
  4: 0xffd832,
  5: 0x9cb93b,
  6: 0x601761,
  7: 0xd9243c,
  8: 0xc03b94,
  9: 0x293b49,
  10: 0x833f34,
} as const

const SHAPES: Record<number, Shape> = {
  1: [[{ x: 0, y: 0 }], [{ x: 0, y: 0 }], [{ x: 0, y: 0 }], [{ x: 0, y: 0 }]],
  2: [
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
    ],
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
    ],
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ],
    [
      { x: 0, y: 0 },
      { x: 0, y: 1 },
    ],
  ],
  3: [
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
    ],
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 1, y: 0 },
    ],
    [
      { x: 0, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ],
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
    ],
  ],
  4: [
    [
      { x: -1, y: -1 },
      { x: -1, y: 0 },
      { x: -1, y: 1 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ],
    [
      { x: -1, y: -1 },
      { x: -1, y: 0 },
      { x: -1, y: 1 },
      { x: 0, y: -1 },
      { x: 1, y: -1 },
    ],
    [
      { x: 1, y: -1 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: -1 },
      { x: -1, y: -1 },
    ],
    [
      { x: 1, y: -1 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 1 },
      { x: -1, y: 1 },
    ],
  ],
  5: [
    [
      { x: 0, y: -1 },
      { x: 0, y: 0 },
      { x: 0, y: 1 },
      { x: -1, y: 0 },
      { x: 1, y: 0 },
    ],
    [
      { x: 0, y: -1 },
      { x: 0, y: 0 },
      { x: 0, y: 1 },
      { x: -1, y: 0 },
      { x: 1, y: 0 },
    ],
    [
      { x: 0, y: -1 },
      { x: 0, y: 0 },
      { x: 0, y: 1 },
      { x: -1, y: 0 },
      { x: 1, y: 0 },
    ],
    [
      { x: 0, y: -1 },
      { x: 0, y: 0 },
      { x: 0, y: 1 },
      { x: -1, y: 0 },
      { x: 1, y: 0 },
    ],
  ],
  6: [
    [
      { x: -1, y: 0 },
      { x: 0, y: -1 },
      { x: 1, y: 0 },
    ],
    [
      { x: 0, y: -1 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
    ],
    [
      { x: -1, y: -1 },
      { x: 0, y: 0 },
      { x: 1, y: -1 },
    ],
    [
      { x: 0, y: -1 },
      { x: -1, y: 0 },
      { x: 0, y: 1 },
    ],
  ],
  7: [
    [
      { x: -1, y: -1 },
      { x: 0, y: 0 },
      { x: 1, y: 1 },
    ],
    [
      { x: -1, y: 1 },
      { x: 0, y: 0 },
      { x: 1, y: -1 },
    ],
    [
      { x: -1, y: -1 },
      { x: 0, y: 0 },
      { x: 1, y: 1 },
    ],
    [
      { x: -1, y: 1 },
      { x: 0, y: 0 },
      { x: 1, y: -1 },
    ],
  ],
  8: [
    [
      { x: -1, y: 0 },
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: -1, y: -1 },
      { x: 1, y: 1 },
    ],
    [
      { x: 0, y: -1 },
      { x: 0, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: -1 },
      { x: -1, y: 1 },
    ],
    [
      { x: -1, y: 0 },
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: -1, y: -1 },
      { x: 1, y: 1 },
    ],
    [
      { x: 0, y: -1 },
      { x: 0, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: -1 },
      { x: -1, y: 1 },
    ],
  ],
  9: [
    [
      { x: -1, y: -1 },
      { x: -1, y: 0 },
      { x: -1, y: 1 },
      { x: 1, y: -1 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 0 },
    ],
    [
      { x: -1, y: -1 },
      { x: 0, y: -1 },
      { x: 1, y: -1 },
      { x: -1, y: 1 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 0, y: 0 },
    ],
    [
      { x: -1, y: -1 },
      { x: -1, y: 0 },
      { x: -1, y: 1 },
      { x: 1, y: -1 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 0 },
    ],
    [
      { x: -1, y: -1 },
      { x: 0, y: -1 },
      { x: 1, y: -1 },
      { x: -1, y: 1 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 0, y: 0 },
    ],
  ],
  10: [
    [
      { x: -1, y: -1 },
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 2 },
    ],
    [
      { x: 2, y: -1 },
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: -1, y: 2 },
    ],
    [
      { x: -1, y: -1 },
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 2 },
    ],
    [
      { x: 2, y: -1 },
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: -1, y: 2 },
    ],
  ],
}

export default class GameScene extends Phaser.Scene {
  private gfx!: Phaser.GameObjects.Graphics
  private grid: Cell[][] = []
  private currentTile!: Tile
  private currentShapeId!: number
  private nextShapeId!: number
  private currentRotation!: number
  private dropTimer!: number
  private gameOver!: boolean
  private gridOffsetX!: number
  private gridOffsetY!: number
  private bag!: Bag
  private hudLinesValue!: Phaser.GameObjects.Text
  private hudLevelValue!: Phaser.GameObjects.Text
  private lines!: number
  private level!: number
  private hudNextGfx!: Phaser.GameObjects.Graphics
  private gameOverContainer!: Phaser.GameObjects.Container

  private touchStartX: number = 0
  private touchStartY: number = 0
  private touchStartTime: number = 0
  private lastDragX: number = 0

  constructor() {
    super({ key: SceneKey.Game })
  }

  create() {
    this.lines = 0
    this.level = 1
    this.gameOver = false
    this.gfx = this.add.graphics()
    this.dropTimer = 0
    this.gridOffsetX = (this.scale.width - TILE_SIZE * GRID_WIDTH) / 2
    this.gridOffsetY = this.scale.height - TILE_SIZE * GRID_HEIGHT
    this.bag = new Bag(Object.keys(SHAPES).length)

    this.grid = Array.from({ length: GRID_HEIGHT }, () => Array.from({ length: GRID_WIDTH }, () => 0))
    this.nextShapeId = this.bag.next(this.level)

    this.input.keyboard?.on('keydown', this.handleKey, this)
    this.input.on('pointerdown', this.handleTouchStart, this)
    this.input.on('pointermove', this.handleTouchMove, this)
    this.input.on('pointerup', this.handleTouchEnd, this)

    this.add.rectangle(this.gridOffsetX, 32, TILE_SIZE * 3, this.gridOffsetY - 32 * 2, 0x030710).setOrigin(0)
    this.add
      .rectangle(this.gridOffsetX + TILE_SIZE * 4, 32, TILE_SIZE * 6, this.gridOffsetY - 32 * 2, 0x030710)
      .setOrigin(0)
    this.add.text(this.gridOffsetX + TILE_SIZE * 4 + 16, 32 + 16, 'LEVEL', {
      fontFamily: 'Arial',
      fontSize: '24px',
      color: '#ffffff',
    })
    this.hudLevelValue = this.add.text(this.gridOffsetX + TILE_SIZE * 4 + 16, 32 + 52, String(this.level), {
      fontFamily: 'Arial',
      fontSize: '24px',
      color: '#ffffff',
    })

    this.add.text(this.gridOffsetX + TILE_SIZE * 7 + 16, 32 + 16, 'LINES', {
      fontFamily: 'Arial',
      fontSize: '24px',
      color: '#ffffff',
    })
    this.hudLinesValue = this.add.text(this.gridOffsetX + TILE_SIZE * 7 + 16, 32 + 52, String(this.lines), {
      fontFamily: 'Arial',
      fontSize: '24px',
      color: '#ffffff',
    })

    this.hudNextGfx = this.add.graphics().setDepth(100)

    this.spawn()
    this.drawGrid()

    const { width, height } = this.scale
    this.gameOverContainer = this.add.container(0, 0).setDepth(200).setVisible(false)
    const gameOverBg = this.add.rectangle(0, 0, width, height, 0x000000, 0.75).setOrigin(0)
    const gameOverText = this.add
      .text(width / 2, height / 2, 'GAME OVER', {
        fontFamily: 'Arial',
        fontSize: '48px',
        color: '#ffffff',
      })
      .setOrigin(0.5)
    this.gameOverContainer.add([gameOverBg, gameOverText])
  }

  update(_: number, delta: number) {
    if (this.gameOver) {
      return
    }

    this.dropTimer += delta
    if (this.dropTimer >= GRAVITY_MS) {
      this.dropTimer = 0
      if (!this.tryMoveTo(0, 1)) {
        this.updateBoard()
      }
    }

    this.drawGrid()
  }

  clearLines() {
    let cleared = 0
    for (let y = GRID_HEIGHT - 1; y >= 0; y--) {
      if (this.grid[y].every((c) => c !== 0)) {
        this.grid.splice(y, 1)
        this.grid.unshift(Array.from({ length: GRID_WIDTH }, () => 0))
        y++
        cleared++
      }
    }
    if (cleared > 0) {
      this.lines += cleared
      this.hudLinesValue.setText(String(this.lines))

      this.level = Math.floor(this.lines / 5) + 1
      this.hudLevelValue.setText(String(this.level))
    }
  }

  handleTouchStart(pointer: Phaser.Input.Pointer) {
    this.touchStartX = pointer.x
    this.touchStartY = pointer.y
    this.lastDragX = pointer.x
    this.touchStartTime = pointer.downTime
  }

  handleTouchMove(pointer: Phaser.Input.Pointer) {
    if (!pointer.isDown) return

    const deltaX = pointer.x - this.lastDragX

    if (Math.abs(deltaX) >= TILE_SIZE / 2) {
      const dir = deltaX > 0 ? 1 : -1
      this.tryMoveTo(dir, 0)
      this.lastDragX = pointer.x
    }
  }

  handleTouchEnd(pointer: Phaser.Input.Pointer) {
    if (this.gameOver) {
      this.scene.restart()
    }

    const deltaX = pointer.x - this.touchStartX
    const deltaY = pointer.y - this.touchStartY
    const duration = pointer.upTime - this.touchStartTime

    const absX = Math.abs(deltaX)
    const absY = Math.abs(deltaY)

    if (absX < 10 && absY < 10) {
      this.tryRotate()
      return
    }

    if (absY > absX && deltaY > 10) {
      const speed = deltaY / duration

      if (speed > 1.0) {
        this.hardDrop()
      } else {
        this.tryMoveTo(0, 1)
        this.dropTimer = 0
      }
    }
  }

  handleKey(e: KeyboardEvent) {
    if (this.gameOver) {
      this.scene.restart()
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
      case 'ArrowUp':
        this.tryRotate()
        break
      case ' ':
        e.preventDefault()
        this.hardDrop()
    }
  }

  hardDrop() {
    while (this.tryMoveTo(0, 1)) {}
    this.dropTimer = 0
    this.updateBoard()
  }

  updateBoard() {
    this.addCurrentTileToGrid()
    this.clearLines()

    if (!this.spawn()) {
      this.end()
    }
  }

  end() {
    this.gameOverContainer.setVisible(true)
    this.gameOver = true
  }

  addCurrentTileToGrid() {
    for (const tile of SHAPES[this.currentShapeId][this.currentRotation]) {
      const dx = this.currentTile.x + tile.x
      const dy = this.currentTile.y + tile.y
      if (dy < 0) {
        this.end()
        return
      }
      this.grid[dy][dx] = this.currentShapeId as Cell
    }
  }

  spawn() {
    this.currentTile = { x: 4, y: 0 }
    this.currentRotation = 0
    this.currentShapeId = this.nextShapeId
    this.nextShapeId = this.bag.next(this.level)
    this.drawNextShape()
    return this.isValidPosition(this.currentTile.x, this.currentTile.y)
  }

  drawNextShape() {
    this.hudNextGfx.clear()

    const id = this.nextShapeId
    const color = COLORS[id as keyof typeof COLORS]
    const shape = SHAPES[id][0]
    const cell = TILE_SIZE * 0.6

    const xs = shape.map((p) => p.x)
    const ys = shape.map((p) => p.y)
    const minx = Math.min(...xs)
    const maxx = Math.max(...xs)
    const miny = Math.min(...ys)
    const maxy = Math.max(...ys)
    const w = (maxx - minx + 1) * cell
    const h = (maxy - miny + 1) * cell

    const offsetX = TILE_SIZE * 3.25 - w / 2 - minx * cell
    const offsetY = TILE_SIZE * 2 - h / 2 - miny * cell

    this.hudNextGfx.fillStyle(color)
    for (const p of shape) {
      const x = offsetX + p.x * cell
      const y = offsetY + p.y * cell
      this.hudNextGfx.fillRect(x - 1, y + 1, cell - 2, cell - 2)
    }
  }

  tryRotate() {
    const newRotation = (this.currentRotation + 1) % 4
    const kicks: Tile[] = [
      { x: 0, y: 0 },
      { x: -1, y: 0 },
      { x: 1, y: 0 },
      { x: -2, y: 0 },
      { x: 2, y: 0 },
      { x: 0, y: -1 },
    ]

    for (const kick of kicks) {
      const dx = this.currentTile.x + kick.x
      const dy = this.currentTile.y + kick.y
      if (this.isValidPosition(dx, dy, newRotation)) {
        this.currentRotation = newRotation
        this.currentTile = { x: dx, y: dy }
        return true
      }
    }

    return false
  }

  tryMoveTo(dx: number, dy: number) {
    if (this.isValidPosition(this.currentTile.x + dx, this.currentTile.y + dy)) {
      this.currentTile.x += dx
      this.currentTile.y += dy
      return true
    }
    return false
  }

  isValidPosition(x: number, y: number, targetRotation?: number) {
    const rotation = targetRotation ?? this.currentRotation
    for (const tile of SHAPES[this.currentShapeId][rotation]) {
      const dx = tile.x + x
      const dy = tile.y + y
      if (dx < 0 || dx >= GRID_WIDTH || dy >= GRID_HEIGHT) {
        return false
      }
      if (dy >= 0 && this.grid[dy][dx] !== 0) {
        return false
      }
    }

    return true
  }

  drawGrid() {
    this.gfx.clear()
    const { width, height } = this.scale

    this.gfx.fillStyle(0x353658)
    this.gfx.fillRect(0, 0, this.gridOffsetX, height)
    this.gfx.fillRect(width - this.gridOffsetX, 0, this.gridOffsetX, height)
    this.gfx.fillRect(0, 0, width, this.gridOffsetY)

    for (let y = 0; y < GRID_WIDTH; y++) {
      for (let x = 0; x < GRID_HEIGHT; x++) {
        if (this.grid[x][y] !== 0) {
          const color = COLORS[this.grid[x][y] as keyof typeof COLORS]
          this.drawTileAt(y, x, color)
        }
      }
    }

    this.drawShape()
  }

  drawShape() {
    const { x, y } = this.currentTile
    const color = COLORS[this.currentShapeId as keyof typeof COLORS]
    for (const tile of SHAPES[this.currentShapeId][this.currentRotation]) {
      this.drawTileAt(x + tile.x, y + tile.y, color)
    }
  }

  drawTileAt(x: number, y: number, color: number) {
    if (y < 0) return
    this.gfx.fillStyle(color)
    this.gfx.fillRect(
      this.gridOffsetX + x * TILE_SIZE + 2,
      y * TILE_SIZE + this.gridOffsetY + 4,
      TILE_SIZE - 4,
      TILE_SIZE - 4
    )
  }
}
