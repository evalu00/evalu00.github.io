function updateMoon() {
  let now = new Date();
  let newMoon = new Date("2026-12-08T19:51:00Z");
  let lunarCycle = 29.530588;
  let days = (now - newMoon) / 86400000;
  let moonAge = ((days % lunarCycle) + lunarCycle) % lunarCycle;
  let phaseIndex = Math.round(moonAge / lunarCycle * 8) % 8;

  let phases = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"];
  let moonShapes = [
    "",
    "M12 2 A10 10 0 0 1 12 22 A7 10 0 0 0 12 2 Z",
    "M12 2 A10 10 0 0 1 12 22 Z",
    "M12 2 A10 10 0 0 1 12 22 A7 10 0 0 1 12 2 Z",
    "",
    "M12 2 A10 10 0 0 0 12 22 A7 10 0 0 0 12 2 Z",
    "M12 2 A10 10 0 0 0 12 22 Z",
    "M12 2 A10 10 0 0 0 12 22 A7 10 0 0 1 12 2 Z"
  ];
  document.getElementById("moon-phase").textContent = phases[phaseIndex];
  document.getElementById("moon-icon").innerHTML =
    `<circle cx="12" cy="12" r="10" stroke="white" stroke-width="0.7" fill="${phaseIndex === 4 ? "white" : "none"}"/>` +
    `<path d="${moonShapes[phaseIndex]}" fill="white"/>`;
}
updateMoon();
setInterval(updateMoon, 60000);
