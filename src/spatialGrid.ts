import { Particle } from "./particle.js";

export class SpatialGrid {
  cellSize: number;
  cols: number;
  rows: number;
  cells: Map<number, Particle[]>;

  constructor(width: number, height: number, cellSize: number) {
    this.cellSize = cellSize;
    this.cols = Math.ceil(width / cellSize);
    this.rows = Math.ceil(height / cellSize);
    this.cells = new Map();
  }

  private key(col: number, row: number): number {
    return row * this.cols + col;
  }

  clear() {
    this.cells.clear();
  }

  insert(p: Particle) {
    const col = Math.floor(p.x / this.cellSize);
    const row = Math.floor(p.y / this.cellSize);
    const k = this.key(col, row);
    if (!this.cells.has(k)) this.cells.set(k, []);
    this.cells.get(k)!.push(p);
  }

  query(p: Particle, radius: number): Particle[] {
    const result: Particle[] = [];
    const minCol = Math.max(0, Math.floor((p.x - radius) / this.cellSize));
    const maxCol = Math.min(this.cols - 1, Math.floor((p.x + radius) / this.cellSize));
    const minRow = Math.max(0, Math.floor((p.y - radius) / this.cellSize));
    const maxRow = Math.min(this.rows - 1, Math.floor((p.y + radius) / this.cellSize));
    for (let r = minRow; r <= maxRow; r++) {
      for (let c = minCol; c <= maxCol; c++) {
        const cell = this.cells.get(this.key(c, r));
        if (cell) result.push(...cell);
      }
    }
    return result;
  }
}
