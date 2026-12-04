class Circle {
  constructor(x, y, d, m) {
    this.x = x / 2;
    this.y = y / 2;
    this.d = d / 2; //diameter
    this.m = m; //meter value
    this.t = 0;
  }

  draw() {
    this.t += deltaTime / 1000;
    const amplitude = 50;
    const speed = 1;
    const offset = this.x * 0.02;

    const y = this.y + amplitude * Math.sin(this.t * speed + offset);
    rect(this.x, y, this.d, this.d);
  }
}
