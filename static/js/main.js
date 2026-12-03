
const meter_values = [];

function main() {
  const record_button = document.querySelector("#record");
  record_button.addEventListener("click", recordMic);
}

function recordMic() {
  meter_values.length = 0;
  const meter = new Tone.Meter({smoothing: 0.3, normalRange: true});
  const mic = new Tone.UserMedia().connect(meter);
  mic.open().then(() => {
      // promise resolves when input is available
      console.log("mic open");
      // print the incoming mic levels in decibels

    const record_interval_id = setInterval(() => {
        console.log(meter.getValue())
        meter_values.push(meter.getValue());
      }, 100);
    setTimeout(() => {
      clearInterval(record_interval_id);
      const max_meter_value = Math.max(...meter_values);
      console.log(max_meter_value)
      for (let i = 0; i < meter_values.length; i++) {
        meter_values[i] = meter_values[i] / max_meter_value; // normalize with loudest value
        meter_values[i] = Math.round(meter_values[i] * 100) / 100; // round to 2 decimal places
      }
      console.log(meter_values);
    }, 3000);
  }).catch(e => {
      // promise is rejected when the user doesn't have or allow mic access
      console.log("mic not open");
  });
}

function setup() {
  G.canvas = createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(233);
  if (meter_values.length > 0) {
    for (let i = 0; i < meter_values.length; i++) {
      noFill();
      if (meter_values[i] > 0.05) {
        circle(windowWidth / 2, windowHeight / 2, windowWidth / 4 * meter_values[i]);
      }
    }
  }
}



document.addEventListener("DOMContentLoaded", () => {
  main();
})
