let cameraButton = document.getElementById("camera");
let particleFrame = document.getElementById("experience");

cameraButton.addEventListener("click", function() {

  try {

    let particles = particleFrame.contentDocument.querySelector("canvas");

    if (!particles || !particles.width) {
      throw new Error("The particle canvas is not ready yet.");
    }

    let screenshot = document.createElement("canvas");

    screenshot.width = particles.width;
    screenshot.height = particles.height;

    let ctx = screenshot.getContext("2d");

    // bioluminescence
    ctx.drawImage(particles, 0, 0);

    ctx.scale(
      screenshot.width / window.innerWidth,
      screenshot.height / window.innerHeight
    );

    function drawText(id) {

      let element = document.getElementById(id);
      let rect = element.getBoundingClientRect();
      let style = getComputedStyle(element);

      ctx.font = style.fontSize + " " + style.fontFamily;
      ctx.fillStyle = style.color;
      ctx.textBaseline = "middle";

      ctx.fillText(
        element.textContent,
        rect.left,
        rect.top + rect.height / 2
      );
    }

    drawText("datetime");
    drawText("moon-phase");

    // moon icon
    let moon = document.getElementById("moon-icon");
    let rect = moon.getBoundingClientRect();

    ctx.save();

    ctx.translate(rect.left, rect.top);
    ctx.scale(rect.width / 24, rect.height / 24);

    let circle = moon.querySelector("circle");

    ctx.beginPath();
    ctx.arc(12, 12, 10, 0, Math.PI * 2);

    ctx.fillStyle = "white";

    if (circle && circle.getAttribute("fill") !== "none") {
      ctx.fill();
    }

    ctx.strokeStyle = "white";
    ctx.lineWidth = 0.7;
    ctx.stroke();

    let path = moon.querySelector("path");

    if (path && path.getAttribute("d")) {
      ctx.fill(new Path2D(path.getAttribute("d")));
    }

    ctx.restore();

    // download
    let link = document.createElement("a");

    link.download = "afterglow-" + Date.now() + ".png";
    link.href = screenshot.toDataURL("image/png");

    document.body.appendChild(link);
    link.click();
    link.remove();

  } catch (error) {

    console.error(error);
    alert("Capture failed: " + error.message);

  }

});
