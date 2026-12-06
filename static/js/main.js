
// recorded values (volume)
let meter_values = [];
// filtered and rounded
let filtered_values = [];
// the visual used to be based on circles but it looked like a flying turd, still does but less
const circles = [];
// this is the standard deviation of filtered values, i use to scale amplitude and speed on the sine wave
let spread = 0;
// smiley face :)
let smiley;
// to reset the smiley face at the end of a recording
let current_volume = 0;
// to slow down polling and make the smiley face animation less sensitive to volume change
let elapsed = 0;
// flag
let is_recording = true;

// DOM elements
const ELEMENTS = {
  TITLE: null,
  DESCRIPTION: null,
  CONTROLS: null,
  RECORD_BUTTON: null,
  SUBMIT_BUTTON: null
}

function recordMic() {
  // reset arrays when recording again
  meter_values.length = 0;
  circles.length = 0;

  // a lot of the code here comes from Tone js documentation examples
  const meter = new Tone.Meter({smoothing: 0.6, normalRange: true});
  const mic = new Tone.UserMedia().connect(meter);
  mic.open().then(() => {
    is_recording = true;
    ELEMENTS.CONTROLS.style.display = "none";
    ELEMENTS.TITLE.textContent = "Recording";


    const record_interval_id = setInterval(() => {
      // update smiley face every 75ms
      elapsed += 1000 / 60;
      if (elapsed > 75) {
        current_volume = meter.getValue();
        elapsed -= 75;
      }
      // record the volume meter values
      meter_values.push(meter.getValue());
    }, 1000 / 60);


    // trigger this code after 3 seconds
    setTimeout(() => {
      // stop recording
      clearInterval(record_interval_id);

      // find the max value recorded so we can normalize all values based on loudest value. this is to make sure quieter mics still have interesting visuals
      const max_meter_value = Math.max(...meter_values);
      for (let i = 0; i < meter_values.length; i++) {
        meter_values[i] = meter_values[i] / max_meter_value; // normalize with loudest value
        meter_values[i] = Math.round(meter_values[i] * 1000) / 1000; // round to 3 decimal places
      }

      // i slice all values at the start of recording that are under this threshold S
      const THRESHOLD = 0.08;
      const start = meter_values.findIndex((value) => value > THRESHOLD);
      filtered_values = [];
      if (start !== -1) {
        filtered_values = meter_values.slice(start);
      }


      // i don't remember why i set it to 2 if array is empty, i think i had a division of n-1 at the time? either way, it needs to be >= 1
      const n = filtered_values.length > 0 ? filtered_values.length : 2;
      for (let i = 0; i < n; i++) {
        circles.push(new Circle(i / n, filtered_values[i]));
      }

      // applying what i learned in my stats class last semester
      const average = filtered_values.reduce((sum, value) => sum + value, 0) / n;
      const variance = filtered_values.reduce((sum, value) => sum + (value - average) ** 2, 0) / n;
      spread = Math.sqrt(variance);

      // reset state and flags
      current_volume = 0;
      is_recording = false;

      // ui stuff when recording stops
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

async function setup() {
  G.canvas = createCanvas(windowWidth, windowHeight);

  smiley = new Smiley(width / 2, height / 2, width / 8);

  ELEMENTS.TITLE = document.querySelector(".title h1");
  ELEMENTS.DESCRIPTION = document.querySelector(".title p");
  ELEMENTS.CONTROLS = document.querySelector(".controls");
  ELEMENTS.RECORD_BUTTON = document.querySelector("#record");
  ELEMENTS.SUBMIT_BUTTON = document.querySelector("#submit");
  ELEMENTS.SUBMIT_BUTTON.addEventListener("click", submitRecording);
  ELEMENTS.RECORD_BUTTON.addEventListener("click", recordMic);

  // get the prompt of the day from the db, should have put this into its own class
  try {
    let res = await fetch("/getPrompt");
    let data = await res.json();
    if (!res.ok) {
      console.log(await res.error);
    } else {
      ELEMENTS.TITLE.textContent = data.prompt;
    }
  } catch (err) {
    console.log(err)
  }


}

function draw() {
  colorMode(RGB);
  background(G.COLORS.BACKGROUND);
  // change HUE value on each frame, range is [0;360]
  // i use it to color things in HSB / HSL color modes
  G.HUE += deltaTime / 1000 * 20;
  if (G.HUE > 360) {
    G.HUE -= 360;
  }
  // draw smiley face if recording
  if (is_recording) {
    smiley.draw(current_volume);
  } else {
    // otherwise i draw the sin shape thingy
    circles.forEach(c => c.draw(spread));
  }

}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// submit a recording to the db, then redirect to view.html page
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
    } else {
      window.location.href = "/view";
    }
  } catch (err) {
    console.log(err)
  }
}
