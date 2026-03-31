// Interaction matrix: stores attraction/repulsion coefficients between hue groups
// We discretise hue into NUM_GROUPS buckets and assign random force signs.
export const NUM_GROUPS = 6;

export function getGroup(hue: number): number {
  return Math.floor((hue / 360) * NUM_GROUPS) % NUM_GROUPS;
}

export class InteractionMatrix {
  matrix: Float32Array; // NUM_GROUPS x NUM_GROUPS

  constructor() {
    this.matrix = new Float32Array(NUM_GROUPS * NUM_GROUPS);
    for (let i = 0; i < this.matrix.length; i++) {
      // Random value between -1 and 1; negative = repel, positive = attract
      this.matrix[i] = (Math.random() * 2 - 1);
    }
    // Always repel self slightly to avoid clumping
    for (let i = 0; i < NUM_GROUPS; i++) {
      this.matrix[i * NUM_GROUPS + i] = -Math.abs(this.matrix[i * NUM_GROUPS + i]);
    }
  }

  get(groupA: number, groupB: number): number {
    return this.matrix[groupA * NUM_GROUPS + groupB];
  }

  randomise() {
    for (let i = 0; i < this.matrix.length; i++) {
      this.matrix[i] = (Math.random() * 2 - 1);
    }
    for (let i = 0; i < NUM_GROUPS; i++) {
      this.matrix[i * NUM_GROUPS + i] = -Math.abs(this.matrix[i * NUM_GROUPS + i]);
    }
  }
}
