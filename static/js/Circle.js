class Circle {
  constructor(n_position, m) {
    this.n_position = n_position
    this.m = m; //meter value
    this.t = 0;
    // colorMode(HSB);
    this.color = color("#E7D5A3");

    this.speed = 1;
    this.offset = this.n_position * 10;

  }

  setup() {

  }

  draw(pg) {
    this.t += deltaTime / 1000;
    const margin = pg.width * 0.1;
    const container = pg.width - margin * 2;
    const x = margin + this.n_position * container;
    const d = container / 4 * this.m;
    const amplitude = pg.height * 0.15 * map(this.m, 0, 1, 0.3, 1);
    const y = pg.height / 2 + amplitude * Math.sin(this.t * this.speed + this.offset);
    pg.stroke("#61BDA4")
    pg.strokeWeight(3);
    // pg.noStroke();
      pg.fill(this.color);
      pg.circle(x, y, d);
  }
}
