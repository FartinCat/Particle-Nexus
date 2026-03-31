export class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: number;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    const speed = 0.5 + Math.random() * 1.5;
    const angle = Math.random() * Math.PI * 2;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.radius = 3 + Math.random() * 3;
    this.hue = Math.random() * 360;
  }
}
