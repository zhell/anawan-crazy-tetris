export default class Bag {
  private size: number
  private bag: number[]

  constructor(size: number) {
    this.size = size
    this.bag = []
  }

  next(level: number = 1): number {
    if (this.bag.length === 0) {
      const weights: number[] = []
      const adjustedSize = Math.min(this.size, this.size + level - 4)

      for (let id = 1; id <= adjustedSize; id++) {
        const weight = adjustedSize - id + 1
        for (let n = 0; n < weight; n++) {
          weights.push(id)
        }
      }

      for (let i = weights.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[weights[i], weights[j]] = [weights[j], weights[i]]
      }

      this.bag = weights
      console.log(this.bag)
    }

    return this.bag.pop()!
  }
}
