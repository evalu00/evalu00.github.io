function updateDateTime() {
  let now = new Date();

  let localDate = now.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric"
  }).replace(/,/g, "");

  let localTime = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h24",
    timeZoneName: "short"
  });

  document.getElementById("datetime").textContent =
    localDate + "  " + localTime;
}


updateDateTime();

setInterval(updateDateTime, 1000);
