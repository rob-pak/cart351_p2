let circles = [];
const ARRAY_LENGTH = 180;
let average_meter_values = Array(ARRAY_LENGTH).fill(0);
let filtered_values = [];
let participants = 1;
let spread = 0;

async function loadData() {
  const url = `/getSubmissions`;
  try {
    let res = await fetch(url);
    let data = await res.json();
    participants = data.length;
    data.forEach(set => {
      set.data.length = ARRAY_LENGTH;
      for (let i = 0; i < ARRAY_LENGTH; i++) {
        average_meter_values[i] += set.data[i];
      }
    });

    for (let i = 0; i < average_meter_values.length; i++) {
      average_meter_values[i] /= participants;
      average_meter_values[i] = Math.round(average_meter_values[i] * 1000) / 1000; // round to 3 decimal places
    }

    const THRESHOLD = 0.08;
    const start = average_meter_values.findIndex((value) => value > THRESHOLD);
    if (start !== -1) {
      filtered_values = average_meter_values.slice(start);
    }

    console.log(filtered_values)
  } catch (err) {
    console.log(err)
  }
}

async function setup() {
  await loadData();
  const n = filtered_values.length > 0 ? filtered_values.length : 2;
  for (let i = 0; i < n; i++) {
    circles.push(new Circle(i / n, filtered_values[i]));
  }
  console.log(circles)

  const average = filtered_values.reduce((sum, value) => sum + value, 0) / n;
  const variance = filtered_values.reduce((sum, value) => sum + (value - average) ** 2, 0) / n;
  spread = Math.sqrt(variance);

  G.canvas = createCanvas(windowWidth, windowHeight);
}

function draw() {
  colorMode(RGB);
  background(G.COLORS.BACKGROUND);
  G.HUE += deltaTime / 1000 * 20;
  if (G.HUE > 360) {
    G.HUE -= 360;
  }

  circles.forEach(c => c.draw(spread));
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
