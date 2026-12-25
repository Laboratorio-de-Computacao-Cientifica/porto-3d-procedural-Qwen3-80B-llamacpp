/**
 * Gerador pseudoaleatório baseado em seed para reproducibilidade procedural.
 * Usa Mulberry32 para garantir a mesma sequência com a mesma seed.
 */

export class RandomGenerator {
  private seed: number;

  constructor(seed: number = 12345) {
    this.seed = seed;
  }

  /**
   * Gera um número float entre 0 e 1
   */
  public next(): number {
    let t = (this.seed += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /**
   * Gera um número inteiro entre min e max (inclusive)
   */
  public int(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  /**
   * Escolhe um elemento aleatório de um array
   */
  public choice<T>(items: T[]): T {
    return items[this.int(0, items.length - 1)];
  }

  /**
   * Gera número float entre min e max
   */
  public float(min: number, max: number): number {
    return this.next() * (max - min) + min;
  }

  /**
   * Reinicia a seed
   */
  public reset(seed: number): void {
    this.seed = seed;
  }
}
