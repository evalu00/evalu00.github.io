
let particles = [];
let numParticles = 5250;

let interactionRadius = 65;

let waveAmplitude = 0.55;
let waveSpeed = 0.35;
let waveScale = 0.1;

let sensitivity = 3.8;
let fadeSpeed = 0.13;

let glowStrength = 7.5;
let activationSpeed = 0.55;

let splashes = [];
let rippleSpeed = 300;


/**
 * Initializes the environment.
 * Sets up the canvas, configures the color mode for smoother blending, 
 * and populates our initial array of particles.
 */
function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 1);
  noStroke();

  for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle());
  }
}

function draw() {
  blendMode(BLEND);
  background(220, 80, 4);

  let t = millis() / 1000;

  for (let i = splashes.length - 1; i >= 0; i--) {
    if (t - splashes[i].time > 5) {
      splashes.splice(i, 1);
    }
  }

  blendMode(ADD);

  for (let p of particles) {
    p.update(t);
    p.edges();
    p.show();
  }

  blendMode(BLEND);
}

function waveHeight(x, y, t) {
  return (
    sin(x * waveScale * 0.9 + t * waveSpeed) * 0.5 +
    sin(y * waveScale * 1.3 - t * waveSpeed * 1.15) * 0.4 +
    sin((x + y) * waveScale * 0.55 + t * waveSpeed * 0.7) * 0.35 +
    sin((x - y) * waveScale * 1.7 + t * waveSpeed * 1.4) * 0.2
  ) * waveAmplitude;
}

function mousePressed() {
  splashes.push({
    x: mouseX,
    y: mouseY,
    time: millis() / 1000
  });
}

/**
 * Adapts the canvas dimensions gracefully if the user resizes their browser window.
 */
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

/**
 * Represents an individual moving point in our system.
 * Handles its own position, physics, and layered rendering.
 */
class Particle {
  constructor() {
    this.pos = createVector(random(width), random(height));
    this.vel = createVector(0, 0);

    this.z = random(0.2, 1);

    this.baseSize = random(1, 3.75);
    this.maxSpeed = random(0.04, 0.3);

    this.hue = random(175, 220);
    this.sat = random(75, 100);
    this.bri = random(85, 100);

    this.offset = random(1000);
    this.currentAlpha = 0;
    this.previousWave = 0;
  }

  update(t) {
    let angle = noise(
      this.pos.x * 0.003,
      this.pos.y * 0.003,
      frameCount * 0.0002 + this.offset
    ) * TWO_PI * 3;

    let flow = p5.Vector.fromAngle(angle);
    flow.mult(0.012 * this.z);

    this.vel.add(flow);
    this.vel.mult(0.92);
    this.vel.limit(this.maxSpeed);

    this.pos.add(this.vel);

    let wave = waveHeight(this.pos.x, this.pos.y, t);
    let waveChange = abs(wave - this.previousWave);

    this.previousWave = wave;

    let targetAlpha = constrain(waveChange * 1.5, 0, 0.06);

    let dx = mouseX - pmouseX;
    let dy = mouseY - pmouseY;

    let lengthSq = dx * dx + dy * dy;

    let progress = 0;

    if (lengthSq > 0) {
      progress = constrain(
        ((this.pos.x - pmouseX) * dx +
        (this.pos.y - pmouseY) * dy) / lengthSq,
        0, 1
      );
    }

    let closestX = pmouseX + progress * dx;
    let closestY = pmouseY + progress * dy;

    let d = dist(this.pos.x, this.pos.y, closestX, closestY);

    if (d < interactionRadius) {
      let glow = map(d, 0, interactionRadius, 1, 0);
      targetAlpha = max(targetAlpha, glow);
    }

    for (let splash of splashes) {
      let age = t - splash.time;
      let ringRadius = age * rippleSpeed;

      let splashDistance = dist(
        this.pos.x,
        this.pos.y,
        splash.x,
        splash.y
      );

      let band = abs(splashDistance - ringRadius);
      let ringWidth = interactionRadius * 0.5;

      if (band < ringWidth) {
        let glow = map(band, 0, ringWidth, 1, 0);
        glow *= exp(-age * 0.9);

        targetAlpha = max(targetAlpha, glow);
      }
    }

    let twinkle = (
      sin(t * 2 + this.offset) * 0.5 + 0.5
    ) * 0.0085;

    targetAlpha = max(targetAlpha, twinkle);
    targetAlpha = constrain(targetAlpha * sensitivity, 0, 1);

    if (targetAlpha > this.currentAlpha) {
      this.currentAlpha = lerp(this.currentAlpha, targetAlpha, 0.5);
    } else {
      this.currentAlpha = lerp(this.currentAlpha, targetAlpha, fadeSpeed);
    }
  }

  edges() {
    let margin = 20;
    if (this.pos.x > width + margin) this.pos.x = -margin;
    if (this.pos.x < -margin) this.pos.x = width + margin;
    if (this.pos.y > height + margin) this.pos.y = -margin;
    if (this.pos.y < -margin) this.pos.y = height + margin;
  }

  show() {
    if (this.currentAlpha > 0.014) {
      let size = this.baseSize * (1 + this.currentAlpha * 1.19);

      fill(this.hue, this.sat, this.bri * 0.7, this.currentAlpha * 0.12);
      circle(this.pos.x, this.pos.y, size * 6.1);

      fill(this.hue, this.sat, this.bri * 0.9, this.currentAlpha * 0.22);
      circle(this.pos.x, this.pos.y, size * 3.05);

      fill(this.hue, this.sat, this.bri, this.currentAlpha * 0.45);
      circle(this.pos.x, this.pos.y, size * 1.425);

      fill(this.hue, this.sat * 0.725, this.bri, this.currentAlpha * 0.8);
      circle(this.pos.x, this.pos.y, size * 0.575);
    }
  }
}
