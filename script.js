let cont = document.getElementById("cont");
let count = 50;
for (let i = 0; i < count; i++) {
  let left = Math.floor(Math.random() * cont.clientWidth);
  let top = Math.floor(Math.random() * cont.clientHeight);
  let width = Math.floor(Math.random() * 50);
  let dur = Math.floor(Math.random() * 5) + 5;

  let d = document.createElement("div");
  d.classList.add("snow");

  d.style.left = left + "px";
  d.style.top = top + "px";
  d.style.width = width + "px";
  d.style.height = width + "px";
  d.style.animationDuration = dur + "s";

  cont.appendChild(d);
}

document.addEventListener("mousemove", parallax);

function parallax(e) {
  const container = document.querySelector("#cont");
  const { width, height, top, left } = container.getBoundingClientRect();

  // Calculate the center coordinates of the container
  const centerX = left + width / 2;
  const centerY = top + height / 2;

  // Calculate the offset of the mouse from the center
  const offsetX = e.clientX - centerX;
  const offsetY = e.clientY - centerY;

  // Select all parallax items
  document.querySelectorAll(".layer").forEach((item) => {
    const speedX = item.getAttribute("data-speed-x");
    const speedY = item.getAttribute("data-speed-y");

    // Calculate the movement amount based on speed and mouse position
    // Dividing by a value (e.g., 50) controls the intensity of the overall effect
    const x = (offsetX * speedX) / 50;
    const y = (offsetY * speedY) / 50;

    // Apply the transform relative to their initial centered position
    item.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  });
}

const btn = document.getElementById("animateBtn");
const overlay = document.getElementById("trans");
btn.addEventListener(
  "click",
  () => {
    overlay.classList.add("animate");
    btn.disabled = true;
    overlay.addEventListener(
      "animationend",
      () => {
        overlay.remove();
      },
      { once: true }
    );
  },
  { once: true }
);

function playMusic() {
  var audio = document.getElementById("bgMusic");
  audio.play();
}
