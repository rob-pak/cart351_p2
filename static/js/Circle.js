class Circle {

  constructor(n_position, m) {
    this.n_position = n_position // its position inside the sin wave
    this.m = m; //meter value
    this.t = 0;
    colorMode(HSB);
    this.color = color(G.HUE, 50, 50);

    // i first draw them all on the screen's center, then i offset them depending on their wave position
    this.offset = this.n_position * 10;
  }

  draw(spread) {

    // to animate sin wave
    this.t += deltaTime / 1000;

    // math to compute its position on the canvas (centered with margins)
    const margin = width * 0.2;
    const container = width - margin * 2;
    const x = margin + this.n_position * container;

    // dimensions of square or diameter of circle
    const d = container / 4 * this.m;

    // compute sin wave on each draw call because its positions are normalized (they change with screen resolution)
    const amplitude = height * map(spread, 0, 0.25, 0.1, 0.4) * 0.5;
    this.speed = map(spread, 0, 0.25, 0.25, 1.5);
    const y = height / 2 + amplitude * Math.sin(this.t * this.speed + this.offset);

    // actually draw the shape
    colorMode(HSB);
    this.color = color(G.HUE, 75, 100);
    stroke(G.COLORS.STROKE)
    strokeWeight(Math.max(1.5, 2/960 * width));
    fill(this.color);
    rect(x - d / 2, y - d / 2, d, d);
      // circle(x, y, d);
  }
}
