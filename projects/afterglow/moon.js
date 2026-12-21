let moonEvents = [];

let phases = [
  "New Moon",
  "Waxing Crescent",
  "First Quarter",
  "Waxing Gibbous",
  "Full Moon",
  "Waning Gibbous",
  "Last Quarter",
  "Waning Crescent"
];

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


/* retrieve moon phase data from API */

async function loadMoonData() {

  let startDate = new Date(Date.now() - 12 * 86400000);
  let date = startDate.toISOString().slice(0, 10);

  let url = "https://aa.usno.navy.mil/api/moon/phases/date?date="
    + date + "&nump=5&ID=afterglow";

  let controller = new AbortController();

  let timeout = setTimeout(function() {
    controller.abort();
  }, 6000);

  try {

    let response = await fetch(url, {
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error("Unable to retrieve moon data");
    }

    let data = await response.json();

    moonEvents = data.phasedata.map(function(item) {

      let time = item.time.split(":");

      return {
        index: phases.indexOf(item.phase),

        date: new Date(Date.UTC(
          item.year,
          item.month - 1,
          item.day,
          Number(time[0]),
          Number(time[1])
        ))
      };

    });

  } catch (error) {

    console.log("Using estimated moon phase");

  } finally {

    clearTimeout(timeout);
    updateMoon();

  }

}


/* determine current moon phase */

function getPhaseIndex() {

  let now = new Date();

  for (let i = 0; i < moonEvents.length - 1; i++) {

    let previous = moonEvents[i];
    let next = moonEvents[i + 1];

    if (now >= previous.date && now < next.date) {

      let progress =
        (now - previous.date) /
        (next.date - previous.date);

      return Math.round(previous.index + progress * 2) % 8;

    }

  }


  /* fallback if API is unavailable */

  let newMoon = new Date("2026-12-09T00:52:00Z");
  let lunarCycle = 29.530588;

  let days = (now - newMoon) / 86400000;

  let moonAge =
    ((days % lunarCycle) + lunarCycle) % lunarCycle;

  return Math.round(moonAge / lunarCycle * 8) % 8;

}


/* update moon phase and icon */

function updateMoon() {

  let phaseIndex = getPhaseIndex();

  document.getElementById("moon-phase").textContent =
    phases[phaseIndex];

  document.getElementById("moon-icon").innerHTML =

    `<circle cx="12" cy="12" r="10"
      stroke="white"
      stroke-width="0.7"
      fill="${phaseIndex === 4 ? "white" : "none"}"/>` +

    `<path d="${moonShapes[phaseIndex]}" fill="white"/>`;

}


updateMoon();

const moonReady = loadMoonData();

setInterval(updateMoon, 60000);

setInterval(loadMoonData, 24 * 60 * 60 * 1000);