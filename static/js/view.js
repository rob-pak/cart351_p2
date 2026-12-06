let circles = [];
const ARRAY_LENGTH = 180;
let average_meter_values = Array(ARRAY_LENGTH).fill(0);
let filtered_values = [];
let submissions = 1;
let spread = 0;

const ELEMENTS = {
  SUBMISSIONS: null,
  PROMPT: null,
}


async function loadData() {
  const url = `/getSubmissions`;
  try {
    let res = await fetch(url);
    let data = await res.json();
    submissions = data.length;
    ELEMENTS.SUBMISSIONS.textContent = submissions;
    data.forEach(set => {
      set.data.length = ARRAY_LENGTH;
      for (let i = 0; i < ARRAY_LENGTH; i++) {
        average_meter_values[i] += set.data[i];
      }
    });

    try {
      let res = await fetch("/getPrompt");
      let data = await res.json();
      if (!res.ok) {
        console.log(await res.error);
      } else {
        ELEMENTS.PROMPT.textContent = data.prompt;
      }
    } catch (err) {
      console.log(err)
    }

    for (let i = 0; i < average_meter_values.length; i++) {
      average_meter_values[i] /= submissions;
      average_meter_values[i] = Math.round(average_meter_values[i] * 1000) / 1000; // round to 3 decimal places
    }

    const THRESHOLD = 0.08;
    const start = average_meter_values.findIndex((value) => value > THRESHOLD);
    if (start !== -1) {
      filtered_values = average_meter_values.slice(start);
    }

  } catch (err) {
    console.log(err)
  }
}

async function setup() {
  ELEMENTS.SUBMISSIONS = document.querySelector(".submissions-count");
  ELEMENTS.PROMPT = document.querySelector(".prompt");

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
