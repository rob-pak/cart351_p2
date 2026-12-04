class Circle {

  constructor(n_position, m) {
    this.n_position = n_position
    this.m = m; //meter value
    this.t = 0;
    colorMode(HSB);
    this.color = color(G.HUE, 50, 50);

    // this.speed = 0.5;
    this.offset = this.n_position * 10;

  }

  setup() {

  }

  draw(spread) {
    // console.log(spread);
    this.t += deltaTime / 1000;
    const margin = width * 0.2;
    const container = width - margin * 2;
    const x = margin + this.n_position * container;
    const d = container / 4 * this.m;
    const amplitude = height * map(spread, 0.15, 0.25, 0.1, 0.3) * 0.5;
    this.speed = map(spread, 0.15, 0.25, 0.25, 1.5);
    colorMode(HSB);
    this.color = color(G.HUE, 75, 100);
    const y = height / 2 + amplitude * Math.sin(this.t * this.speed + this.offset);
    stroke(G.COLORS.STROKE)
    strokeWeight(Math.max(1.5, 2/960 * width));
    // noStroke();
      fill(this.color);
      rect(x - d / 2, y - d / 2, d, d);
      // circle(x, y, d);
  }
}
