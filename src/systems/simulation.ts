import { RandomGenerator } from '../utils/random.js';

export class SimulationSystem {
  private time: number = 0;
  private paused: boolean = false;
  private speed: number = 1;
  private random: RandomGenerator;

  constructor(random: RandomGenerator) {
    this.random = random;
  }

  public update(delta: number): void {
    if (this.paused) return;
    this.time += delta * this.speed;
  }

  public setTime(time: number): void {
    this.time = time;
  }

  public getTime(): number {
    return this.time;
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public setSpeed(s: number): void {
    this.speed = Math.max(0.1, Math.min(5, s));
  }

  public getSpeed(): number {
    return this.speed;
  }

  public reset(): void {
    this.time = 0;
    this.paused = false;
    this.speed = 1;
  }

  public getRandom(): RandomGenerator {
    return this.random;
  }
}
