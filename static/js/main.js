
let meter_values = [];
let filtered_values = [];
const circles = [];
let spread = 0;
let smiley;
let current_volume = 0;
let elapsed = 0;
let is_recording = true;
let prompt = "How does the weather make you feel today?"
const ELEMENTS = {
  TITLE: null,
  DESCRIPTION: null,
  CONTROLS: null,
  RECORD_BUTTON: null,
  SUBMIT_BUTTON: null
}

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
    is_recording = true;
    ELEMENTS.CONTROLS.style.display = "none";
    ELEMENTS.TITLE.textContent = prompt;
      // promise resolves when input is available
      console.log("mic open");
      // print the incoming mic levels in decibels

    const record_interval_id = setInterval(() => {
      elapsed += 1000 / 60;
      console.log(elapsed);
      if (elapsed > 75) {
        current_volume = meter.getValue();
        elapsed -= 75;
      }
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
        circles.push(new Circle(i / n, filtered_values[i]));
      }
      const average = filtered_values.reduce((sum, value) => sum + value, 0) / n;
      const variance = filtered_values.reduce((sum, value) => sum + (value - average) ** 2, 0) / n;
      spread = Math.sqrt(variance);
      current_volume = 0;
      is_recording = false;
      ELEMENTS.CONTROLS.style.display = "block";
      ELEMENTS.SUBMIT_BUTTON.style.display = "inline-block";
      ELEMENTS.TITLE.textContent = "Does this feel about right?";
      ELEMENTS.RECORD_BUTTON.textContent = "No, record again.";
      ELEMENTS.RECORD_BUTTON.classList.add("secondary-btn");
      ELEMENTS.DESCRIPTION.textContent = "Submit your recording if you're happy with the result!"
      mic.close();
    }, 3000);
  }).catch(e => {
      // promise is rejected when the user doesn't have or allow mic access
      console.log("mic not open");
  });
}

function setup() {
  G.canvas = createCanvas(windowWidth, windowHeight);
  smiley = new Smiley(width / 2, height / 2, width / 8);
  ELEMENTS.TITLE = document.querySelector(".title h1");
  ELEMENTS.DESCRIPTION = document.querySelector(".title p");
  ELEMENTS.CONTROLS = document.querySelector(".controls");
  ELEMENTS.RECORD_BUTTON = document.querySelector("#record");
  ELEMENTS.SUBMIT_BUTTON = document.querySelector("#submit");
  ELEMENTS.SUBMIT_BUTTON.addEventListener("click", submitRecording);
  console.log(smiley);
}

function draw() {
  colorMode(RGB);
  background(G.COLORS.BACKGROUND);
  G.HUE += deltaTime / 1000 * 20;
  if (G.HUE > 360) {
    G.HUE -= 360;
  }
  if (is_recording) {
    smiley.draw(true, current_volume);
  } else {
    circles.forEach(c => c.draw(spread));
  }

}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

async function submitRecording(e) {
  e.preventDefault();
  const recordings_json = JSON.stringify({ "data": meter_values });
  try {
    response = await fetch("/insertSubmission", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: recordings_json
    });
    if (!response.ok) {
      console.log(await response.text());
    }
  } catch (err) {
    console.log(err)
  }
}


document.addEventListener("DOMContentLoaded", () => {
  main();
})
