// code i took from the smiley class found on this page: https://editor.p5js.org/Erica_T/sketches/QXF0GoJEz
// i just adapted it so it works with my project
class Smiley {
  constructor(x, y, d) {
    this.x = x;
    this.y = y;
    this.d = d;
  }

  draw(volume) {
    this.x = width / 2;
    this.y = height / 2;
    this.d = width / 8;

    // head
    colorMode(HSB);
    fill(G.HUE, 75, 100);
    stroke(G.STROKE);
    strokeWeight(map(this.d, 40, 1920/8, 3, 6));
    ellipse(this.x, this.y, this.d);

    // mouth
    this.drawMouth(volume);

    // eyes
    colorMode(RGB);
    noStroke();
    fill(G.STROKE);
    circle(this.x - (this.d * 0.1), this.y - (this.d * 0.03), map(this.d, 40, 1920/8, 4, 12));
    circle(this.x + (this.d * 0.1), this.y - (this.d * 0.03), map(this.d, 40, 1920/8, 4, 12));
  }

  drawMouth(volume) {
    // change shape of mouth depending on volume
    if (volume < 0.05) {
      arc(this.x, this.y, this.d * 2 / 5, this.d * 1.5 / 5, PI / 12, PI * 11 / 12);
    } else if (volume < 0.1) {
      ellipse(this.x, this.y + this.d / 6, this.d / 4, this.d / 8);
    } else if (volume < 0.3) {
      ellipse(this.x, this.y + this.d / 6, this.d / 8, this.d / 4);
    } else {
      ellipse(this.x, this.y + this.d / 6, this.d / 3, this.d / 4);
    }

  }
}
