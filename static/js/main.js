function main() {
  const meter = new Tone.Meter({smoothing: 0.3, normalRange: true});
  const mic = new Tone.UserMedia().connect(meter);
  const meter_values = [];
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
      console.log(meter_values);
    }, 3000)
  }).catch(e => {
      // promise is rejected when the user doesn't have or allow mic access
      console.log("mic not open");
  });

}



document.addEventListener("DOMContentLoaded", () => {
  main();
})
