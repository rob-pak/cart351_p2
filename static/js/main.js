
let pg;
const PIXEL = 1;

let meter_values = [];
let filtered_values = [];
const circles = [];
let spread = 0;

function main() {
  const record_button = document.querySelector("#record");
  record_button.addEventListener("click", recordMic);
  for (const [key, value] of Object.entries(G.COLORS)) {
    document.documentElement.style.setProperty(`--${key.toLowerCase()}`, value);
  }
}

function recordMic() {
  meter_values.length = 0;
  circles.length = 0;
  const meter = new Tone.Meter({smoothing: 0.6, normalRange: true});
  const mic = new Tone.UserMedia().connect(meter);
  mic.open().then(() => {
      // promise resolves when input is available
      console.log("mic open");
      // print the incoming mic levels in decibels

    const record_interval_id = setInterval(() => {
        console.log(meter.getValue())
        meter_values.push(meter.getValue());

      }, 1000/60);
    setTimeout(() => {
      clearInterval(record_interval_id);

      // meter_values = [...G.TEST_RECORDINGS[Math.floor(Math.random() * G.TEST_RECORDINGS.length)]];
      const max_meter_value = Math.max(...meter_values);
      for (let i = 0; i < meter_values.length; i++) {
        meter_values[i] = meter_values[i] / max_meter_value; // normalize with loudest value
        meter_values[i] = Math.round(meter_values[i] * 1000) / 1000; // round to 3 decimal places
      }

      const THRESHOLD = 0.08;
      const start = meter_values.findIndex((value) => value > THRESHOLD);
      filtered_values = [];
      if (start !== -1) {
        filtered_values = meter_values.slice(start);
      }



      const n = filtered_values.length > 0 ? filtered_values.length : 2;
      const margin = width * 0.05;
      const container = width - margin * 2;
      const interval_x = container / (n - 1);
      for (let i = 0; i < n; i++) {
        const x = margin + interval_x * i;
        circles.push(new Circle(i / n, filtered_values[i]));
      }
      const average = filtered_values.reduce((sum, value) => sum + value, 0) / n;
      const variance = filtered_values.reduce((sum, value) => sum + (value - average) ** 2, 0) / n;
      spread = Math.sqrt(variance);
      console.log(spread);

      mic.close();
      console.log(meter_values);
    }, 3000);
  }).catch(e => {
      // promise is rejected when the user doesn't have or allow mic access
      console.log("mic not open");
  });
}

function setup() {
  G.canvas = createCanvas(windowWidth, windowHeight);
  createBuffer();
}

function draw() {
  pg.colorMode(RGB);

  pg.background(G.COLORS.BACKGROUND);
  G.HUE += deltaTime / 1000 * 20;
  if (G.HUE > 360) {
    G.HUE -= 360;
  }
  circles.forEach(c => c.draw(pg, spread));
  // pg.filter(BLUR, 1);
  pg.noSmooth();
  image(pg, 0, 0, width, height);
}

function createBuffer() {
  pg = createGraphics(ceil(width / PIXEL), ceil(height / PIXEL));
  pg.pixelDensity(1);
  pg.noStroke();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  createBuffer();
}



document.addEventListener("DOMContentLoaded", () => {
  main();
})
