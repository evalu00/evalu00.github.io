/* background color fade ! */

function rememberColor() {
  const color = getComputedStyle(document.body).backgroundColor;
  sessionStorage.setItem("previousBackground", color);
}

// remember the color before opening another page
document.querySelectorAll("a.choice").forEach(function(link) {
  link.addEventListener("click", rememberColor);
});

// fade from the previous color when the new page opens
window.addEventListener("pageshow", function() {
  const oldColor = sessionStorage.getItem("previousBackground");

  if (oldColor) {
    const newColor = getComputedStyle(document.body).backgroundColor;

    document.body.style.setProperty("--old-color", oldColor);
    document.body.style.setProperty("--new-color", newColor);

    document.body.classList.remove("color-fade");
    void document.body.offsetWidth;
    document.body.classList.add("color-fade");

    sessionStorage.removeItem("previousBackground");
  }
});


/* retrace ur steps ! */

const backButton = document.querySelector(".retrace");

if (backButton) {
  backButton.addEventListener("click", function() {

    // remember the color before going back
    rememberColor();

    // go back to the previous page
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "index.html";
    }

  });
}



/* audio ! */

const audio = document.getElementById("background-sound");
const soundButton = document.querySelector(".sound-label");


/* reset sound if the website is refreshed ! */

const navigation = performance.getEntriesByType("navigation")[0];

if (navigation && navigation.type === "reload") {
  sessionStorage.removeItem("soundEnabled");
}


/* remember sound preference between pages ! */

let soundOn = sessionStorage.getItem("soundEnabled") === "on";

if (audio && soundButton) {

  /* update sound label and icon ! */

  function updateSoundButton() {

    if (soundOn) {
      soundButton.textContent = "SOUND ON";
      soundButton.classList.remove("sound-off");
    } else {
      soundButton.textContent = "SOUND OFF";
      soundButton.classList.add("sound-off");
    }

    soundButton.setAttribute("aria-pressed", soundOn);

  }


  /* play sound if it has been enabled ! */

  function applySoundPreference() {

    soundOn = sessionStorage.getItem("soundEnabled") === "on";
    updateSoundButton();

    if (soundOn) {
      audio.play().catch(function() {
        // keep the preference on if autoplay is blocked
      });
    } else {
      audio.pause();
    }

  }


  /* restore sound when a page opens ! */

  applySoundPreference();

  window.addEventListener("pageshow", function(event) {
    if (event.persisted) {
      applySoundPreference();
    }
  });

  window.addEventListener("pagehide", function() {
    audio.pause();
  });


  /* sound on & off ! */

  soundButton.addEventListener("click", function() {

    soundOn = !soundOn;

    if (soundOn) {
      sessionStorage.setItem("soundEnabled", "on");
    } else {
      sessionStorage.removeItem("soundEnabled");
    }

    applySoundPreference();

  });


  /* retry if the browser blocks autoplay ! */

  document.addEventListener("click", function(event) {

    if (soundOn && audio.paused && !soundButton.contains(event.target)) {
      applySoundPreference();
    }

  });

}