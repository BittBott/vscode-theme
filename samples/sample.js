// @ts-nocheck
/** @typedef {{ crop: string, litres: number }} Batch */

const BATCH_RE = /^(?<crop>[a-z]+)-(?<year>\d{4})$/i
const CAPACITY_ML = 40_000n

class Press {
  static #built = 0
  #queue = []

  constructor(name = 'old-crank') {
    this.name = name
    Press.#built += 1
  }

  get backlog() {
    return this.#queue.length
  }

  /**
   * @param {string} tag e.g. "apple-2026"
   * @returns {Batch | null}
   */
  enqueue(tag, litres = 5.5) {
    const match = BATCH_RE.exec(tag)
    if (!match?.groups) return null
    const batch = { crop: match.groups.crop, litres }
    this.#queue.push(batch)
    return batch
  }

  async *drain() {
    while (this.#queue.length > 0) {
      const { crop, litres } = this.#queue.shift()
      yield `pressed ${litres} L of ${crop} cider`
      await new Promise((tick) => setTimeout(tick, 50))
    }
  }
}

const press = new Press()
press.enqueue('apple-2026', 7.25)
press.enqueue(`quince-${new Date().getFullYear()}`)

for await (const line of press.drain()) {
  console.log(line, typeof line, press instanceof Press)
}
