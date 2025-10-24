export default class Bag {
  private size: number
  private bag: number[]

  constructor(size: number) {
    this.size = size
    this.bag = []
  }

  next(): number {
    if (this.bag.length === 0) {
      this.bag = Array.from({ length: this.size }, (_, i) => i + 1)
      for (let i = this.bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]]
      }
    }

    return this.bag.pop()!
  }
}
