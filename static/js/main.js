
const meter_values = [];
const circles = [];

function main() {
  const record_button = document.querySelector("#record");
  record_button.addEventListener("click", recordMic);
}

function recordMic() {
  meter_values.length = 0;
  circles.length = 0;
  const meter = new Tone.Meter({smoothing: 0.3, normalRange: true});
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


      const max_meter_value = Math.max(...meter_values);

      for (let i = 0; i < meter_values.length; i++) {
        meter_values[i] = meter_values[i] / max_meter_value; // normalize with loudest value
        meter_values[i] = Math.round(meter_values[i] * 1000) / 1000; // round to 3 decimal places
      }

      const filtered_values = meter_values.filter((value) => {
        return value > 0.1;
      });
      if (filtered_values.length > 0) {
        for (let i = 0; i < filtered_values.length; i++) {
          const interval_x = (windowWidth - windowWidth * 0.5) / filtered_values.length * 4
          circles.push(new Circle(windowWidth * 0.05 + interval_x * i, windowHeight / 2, windowWidth / 3 * filtered_values[i], filtered_values[i]));
        }
      }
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
}

function draw() {
  background(233);
  circles.toReversed().forEach(circle => {
    circle.draw();
  });
}



document.addEventListener("DOMContentLoaded", () => {
  main();
})
