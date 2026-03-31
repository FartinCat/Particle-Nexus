import { Simulation, SimConfig } from "./simulation.js";
import { buildUI } from "./ui.js";
import { Particle } from "./particle.js";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;
const fpsEl = document.getElementById("fps")!;

let PARTICLE_COUNT = 200;

const config: SimConfig = {
  repulsionStrength: 1.2,
  attractionStrength: 0.4,
  repulsionRadius: 30,
  friction: 0.97,
  maxSpeed: 4,
};

function resize() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  sim?.resize(canvas.width, canvas.height);
}

let sim = new Simulation(PARTICLE_COUNT, canvas.width || window.innerWidth, canvas.height || window.innerHeight);

buildUI({
  config,
  onRandomise: () => sim.matrix.randomise(),
  onReset: () => { sim = new Simulation(PARTICLE_COUNT, canvas.width, canvas.height); },
  particleCount: PARTICLE_COUNT,
  setParticleCount: (n: number) => {
    PARTICLE_COUNT = n;
    sim = new Simulation(PARTICLE_COUNT, canvas.width, canvas.height);
  },
});

window.addEventListener("resize", resize);
resize();

// FPS tracking
let lastTime = performance.now();
let frames = 0;
let fps = 0;

function drawParticle(p: Particle) {
  // Determine glow color based on speed
  const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
  const lightness = 55 + (spd / config.maxSpeed) * 25;
  const alpha = 0.85;

  // Glow
  const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.5);
  gradient.addColorStop(0, `hsla(${p.hue}, 90%, ${lightness}%, ${alpha})`);
  gradient.addColorStop(1, `hsla(${p.hue}, 90%, ${lightness}%, 0)`);

  ctx.beginPath();
  ctx.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
  ctx.fillStyle = gradient;
  ctx.fill();

  // Core dot
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
  ctx.fillStyle = `hsla(${p.hue}, 95%, ${lightness + 10}%, 1)`;
  ctx.fill();
}

function loop(now: number) {
  requestAnimationFrame(loop);

  const dt = Math.min((now - lastTime) / 16.67, 3); // normalised to 60fps
  lastTime = now;

  frames++;
  if (frames % 30 === 0) {
    fps = Math.round(1000 / ((now - (lastTime - dt * 16.67)) / frames + 0.001));
    fps = Math.round(60 / Math.max(dt, 0.5));
    fpsEl.textContent = `${sim.particles.length} particles`;
    frames = 0;
  }

  // Fade trail
  ctx.fillStyle = "rgba(5, 5, 12, 0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  sim.step(config, dt);

  for (const p of sim.particles) drawParticle(p);
}

requestAnimationFrame(loop);
