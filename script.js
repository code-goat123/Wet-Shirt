let shirt = document.getElementById("shirt");
let mouseDown = false;

for (let i = 0; i < 400; i++) {
  let patch = document.createElement("div");
  patch.className = "patch";

  patch.addEventListener("mousedown", function () {
    mouseDown = true;
    patch.className = "patch wet";
  });

  patch.addEventListener("mouseover", function () {
    if (mouseDown) {
      patch.className = "patch wet";
    }
  });

  shirt.appendChild(patch);
}

document.addEventListener("mouseup", function () {
  mouseDown = false;
});

document.getElementById("white").addEventListener("click", function () {
  shirt.className = "white";
});

document.getElementById("yellow").addEventListener("click", function () {
  shirt.className = "yellow";
});

document.getElementById("blue").addEventListener("click", function () {
  shirt.className = "blue";
});

document.getElementById("dry").addEventListener("click", function () {
  let patches = document.querySelectorAll(".patch");
  for (let i = 0; i < patches.length; i++) {
    patches[i].className = "patch";
  }
});

let angleSlider = document.getElementById("angle");
let angleText = document.getElementById("angle-text");
let resultText = document.getElementById("result");
let rayIn = document.getElementById("ray-in");
let rayOut = document.getElementById("ray-out");

function updateLight() {
  let angle = angleSlider.value;
  let radians = angle * Math.PI / 180;

  rayIn.setAttribute("x1", 200 - 70 * Math.tan(radians));

  let bend = 1.33 * Math.sin(radians);

  if (bend < 1) {
    let outAngle = Math.asin(bend);
    rayOut.setAttribute("x2", 200 + 75 * Math.tan(outAngle));
    rayOut.setAttribute("y2", 5);
    resultText.textContent = "The light escapes into the air.";
  } else {
    rayOut.setAttribute("x2", 200 + 70 * Math.tan(radians));
    rayOut.setAttribute("y2", 150);
    resultText.textContent = "The light is trapped and bounces back into the shirt.";
  }

  angleText.textContent = angle;
}

angleSlider.addEventListener("input", updateLight);
updateLight();
