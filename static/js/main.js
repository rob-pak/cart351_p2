
let pg;
const PIXEL = 2;

let meter_values = [];
const circles = [];

function main() {
  const record_button = document.querySelector("#record");
  record_button.addEventListener("click", recordMic);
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
        // meter_values.push(meter.getValue());

      }, 1000/60);
    setTimeout(() => {
      clearInterval(record_interval_id);

      meter_values = [
        0, 0, 0, 0, 0, 0, 0, 0, 0.005, 0.007, 0.014, 0.018, 0.017, 0.014, 0.003, 0.019,
        0.014, 0.009, 0.012, 0.01, 0.013, 0.004, 0.003, 0.003, 0.018, 0.004, 0.002, 0.012, 0.006, 0.016, 0.031, 0.034,
        0.015, 0.015, 0.016, 0.019, 0.017, 0.015, 0.008, 0.008, 0.004, 0.005, 0.015, 0.005, 0.006, 0.002, 0.004, 0.005,
        0.004, 0.765, 0.539, 0.135, 0.465, 0.272, 0.319, 0.08, 0.111, 0.028, 0.032, 0.008, 0.009, 0.007, 0.005, 0.013,
        0.02, 0.005, 0.011, 0.09, 0.189, 0.127, 0.078, 0.047, 0.048, 0.032, 0.014, 0.017, 0.005, 0.003, 0.014, 0.003,
        0.003, 0.007, 0.008, 0.033, 0.654, 0.423, 0.209, 0.115, 0.066, 0.051, 0.071, 0.021, 0.055, 0.038, 0.044, 0.023,
        0.03, 0.024, 0.022, 0.021, 0.011, 0.017, 0.01, 0.023, 0.044, 0.105, 0.154, 0.038, 0.035, 0.011, 0.046, 0.017,
        0.02, 0.019, 0.005, 0.026, 0.007, 0.01, 0.009, 0.012, 0.007, 0.003, 0.562, 1, 0.576, 0.282, 0.25, 0.072,
        0.162, 0.04, 0.037, 0.015, 0.015, 0.009, 0.013, 0.008, 0.013, 0.007, 0.002, 0.011, 0.138, 0.233, 0.058, 0.039,
        0.028, 0.042, 0.041, 0.024, 0.029, 0.009, 0.003, 0.006, 0.019, 0.007, 0.006, 0.004, 0.021, 0.005, 0.346, 0.273,
        0.158, 0.189, 0.11, 0.146, 0.055, 0.028, 0.023, 0.008, 0.019, 0.005, 0.013, 0.004, 0.012, 0.018, 0.011, 0.024,
        0.009, 0.067, 0.118, 0.075, 0.035, 0.06, 0.128, 0.033, 0.075, 0.019, 0.023, 0.006
      ];
      const max_meter_value = Math.max(...meter_values);
      for (let i = 0; i < meter_values.length; i++) {
        meter_values[i] = meter_values[i] / max_meter_value; // normalize with loudest value
        meter_values[i] = Math.round(meter_values[i] * 1000) / 1000; // round to 3 decimal places
      }

      const THRESHOLD = 0.04;
      const start = meter_values.findIndex((value) => value > THRESHOLD);
      let filtered_values = [];
      if (start !== -1) {
        filtered_values = meter_values.slice(start);
      }



      const n = filtered_values.length;
      if (n > 1) {
        const margin = width * 0.05;
        const container = width - margin * 2;
        const interval_x = container / (n - 1);
        for (let i = 0; i < n; i++) {
          const x = margin + interval_x * i;
          circles.push(new Circle(i / n, filtered_values[i]));
        }
      }
      mic.close();
      console.log(meter_values);
    }, 1);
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

  pg.background(235, 230, 226);
  circles.forEach(c => c.draw(pg));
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
