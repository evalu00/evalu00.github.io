let openingTime = 20 * 60 + 30;
let closingTime = 5 * 60 + 30;

let waiting = document.getElementById("waiting");
let experience = document.getElementById("experience");
let logo = document.getElementById("logo");
let camera = document.getElementById("camera");

let descriptionTitle = document.getElementById("description-title");
let descriptionText = document.getElementById("description-text");

let currentStage = 1;

let params = new URLSearchParams(window.location.search);
let override = params.get("stage");


function checkViewingTime() {
  let now = new Date();

  let currentTime =
    now.getHours() * 60 + now.getMinutes();

  let isOpen =
    currentTime >= openingTime ||
    currentTime < closingTime;

    let moonPhase = document.getElementById("moon-phase").textContent;

    if (
      moonPhase === "Full Moon" ||
      moonPhase === "Waxing Gibbous" ||
      moonPhase === "Waning Gibbous"
    ) {
      currentStage = 1;
    } else if (
      moonPhase === "First Quarter" ||
      moonPhase === "Last Quarter"
    ) {
      currentStage = 2;
    } else {
      currentStage = 3;
    }

  if (override === "0") {
    isOpen = false;
  }

  if (["1", "2", "3"].includes(override)) {
    isOpen = true;
    currentStage = Number(override);
  }

  if (isOpen) {
    waiting.style.display = "none";
    experience.style.display = "block";
    logo.style.display = "block";
    camera.style.display = "block";

    let stageFile = "stage" + currentStage + ".html";

    if (experience.getAttribute("src") !== stageFile) {
      experience.src = stageFile;
    }

    updateDescription(currentStage);

  } else {
    waiting.style.display = "block";
    experience.style.display = "none";
    logo.style.display = "none";
    camera.style.display = "none";

    if (experience.hasAttribute("src")) {
      experience.removeAttribute("src");
    }

    updateDescription(0);
  }
}


function updateDescription(stage) {

  let heading = "";
  let paragraph = "";

  if (stage === 0) {
    heading = "";

    paragraph = "Dinoflagellates are microscopic marine organisms that can be present in the ocean even when we cannot observe their bioluminescence. Their ability to produce light and our ability to see it both depend on environmental and biological conditions, but their glow is often most visible around the new moon.";
  }

  if (stage === 1) {
    heading = "What causes coastal bioluminescence?";

    paragraph = "Physical disturbances can trigger a chemical reaction inside the cells of certain dinoflagellates, causing energy to be translated into brief flashes of blue light.";
  }

  if (stage === 2) {
    heading = "What affects the visibility of bioluminescence?";

    paragraph = "The intensity of the glow of coastal bioluminescence depends on the concentration of organisms, water movement, and surrounding light pollution, with other factors including temperature, ocean currents, and the availability of nutrients. Different species of dinoflagellates thrive within different temperature ranges, and some can proliferate particularly well in waters enriched by runoff.";
  }

  if (stage === 3) {
    heading = "Is coastal bioluminescence always harmless?";

    paragraph = "The phenomenon’s glow itself is harmless, though certain dinoflagellate species can produce toxins that accumulate in organisms and make its way through the food web. These large algal blooms can also deplete oxygen levels in the surrounding water as they decompose, and in humans, exposure to harmful blooms can cause skin and eye irritation as well as other complications.";
  }
  
  if (descriptionTitle.textContent !== heading) {
    descriptionTitle.textContent = heading;
  }

  if (descriptionText.textContent !== paragraph) {
    descriptionText.textContent = paragraph;
  }
}


moonReady.then(function() {

  checkViewingTime();

  setInterval(checkViewingTime, 1000);

});
