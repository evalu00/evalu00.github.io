let aboutPopup = document.getElementById("about-popup");
let aboutClose = document.getElementById("about-close");

let mainLogo = document.getElementById("logo");
let waitingLogo = document.getElementById("waiting-logo");

if (!sessionStorage.getItem("visited")) {
  aboutPopup.style.display = "flex";
  sessionStorage.setItem("visited", "true");
}

mainLogo.addEventListener("click", function() {
  aboutPopup.style.display = "flex";
});

//open
waitingLogo.addEventListener("click", function() {
  aboutPopup.style.display = "flex";
});

//close
aboutClose.addEventListener("click", function() {
  aboutPopup.style.display = "none";
});

// close clicking outside
aboutPopup.addEventListener("click", function(event) {
  if (event.target === aboutPopup) {
    aboutPopup.style.display = "none";
  }
});
