import { Particle } from "./particle.js";
import { SpatialGrid } from "./spatialGrid.js";
import { InteractionMatrix, getGroup } from "./interactionMatrix.js";

export interface SimConfig {
  repulsionStrength: number;
  attractionStrength: number;
  repulsionRadius: number;
  friction: number;
  maxSpeed: number;
}

export class Simulation {
  particles: Particle[];
  grid: SpatialGrid;
  matrix: InteractionMatrix;
  width: number;
  height: number;

  constructor(count: number, width: number, height: number) {
    this.width = width;
    this.height = height;
    this.particles = Array.from({ length: count }, () => new Particle(width, height));
    this.grid = new SpatialGrid(width, height, 80);
    this.matrix = new InteractionMatrix();
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.grid = new SpatialGrid(width, height, 80);
  }

  step(cfg: SimConfig, dt: number) {
    const { repulsionStrength, attractionStrength, repulsionRadius, friction, maxSpeed } = cfg;
    const attractRadius = repulsionRadius * 3;

    // Rebuild spatial grid
    this.grid.clear();
    for (const p of this.particles) this.grid.insert(p);

    for (const p of this.particles) {
      const neighbours = this.grid.query(p, attractRadius);
      const ga = getGroup(p.hue);

      let fx = 0, fy = 0;

      for (const q of neighbours) {
        if (q === p) continue;
        const dx = q.x - p.x;
        const dy = q.y - p.y;
        const distSq = dx * dx + dy * dy;
        if (distSq === 0) continue;
        const dist = Math.sqrt(distSq);

        if (dist < repulsionRadius) {
          // Hard repulsion — always push apart
          const overlap = repulsionRadius - dist;
          const strength = repulsionStrength * (overlap / repulsionRadius);
          fx -= (dx / dist) * strength;
          fy -= (dy / dist) * strength;
        } else if (dist < attractRadius) {
          // Soft attraction/repulsion from interaction matrix
          const gb = getGroup(q.hue);
          const coeff = this.matrix.get(ga, gb);
          const falloff = 1 - (dist - repulsionRadius) / (attractRadius - repulsionRadius);
          const strength = attractionStrength * coeff * falloff;
          fx += (dx / dist) * strength;
          fy += (dy / dist) * strength;
        }
      }

      p.vx = (p.vx + fx * dt) * friction;
      p.vy = (p.vy + fy * dt) * friction;

      // Clamp speed
      const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      if (spd > maxSpeed) {
        p.vx = (p.vx / spd) * maxSpeed;
        p.vy = (p.vy / spd) * maxSpeed;
      }

      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < 0) p.x += this.width;
      if (p.x > this.width) p.x -= this.width;
      if (p.y < 0) p.y += this.height;
      if (p.y > this.height) p.y -= this.height;
    }
  }
}
