function main() {
  const meter = new Tone.Meter();
  const mic = new Tone.UserMedia().connect(meter);
  mic.open().then(() => {
      // promise resolves when input is available
      console.log("mic open");
      // print the incoming mic levels in decibels
      setInterval(() => console.log(meter.getValue()), 100);
  }).catch(e => {
      // promise is rejected when the user doesn't have or allow mic access
      console.log("mic not open");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  main();
})
