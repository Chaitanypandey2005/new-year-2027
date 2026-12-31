const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
let sparks = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

// One firework = 80 sparks flying out from a point
function firework(x = Math.random() * canvas.width,
                  y = Math.random() * canvas.height * 0.6) {
  const hue = Math.random() * 360;
  for (let i = 0; i < 80; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1;
    sparks.push({ x, y, vx: Math.cos(angle) * speed,
                  vy: Math.sin(angle) * speed, life: 1, hue });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sparks = sparks.filter(s => s.life > 0);
  for (const s of sparks) {
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.04;        // gravity
    s.life -= 0.012;     // fade out
    ctx.fillStyle = `hsla(${s.hue}, 100%, 65%, ${Math.max(s.life, 0)})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(animate);
}

// Countdown to 1 January 2027, 12:00 AM
const newYear = new Date(2027, 0, 1);
const timer = document.getElementById("timer");
function countdown() {
  const left = newYear - new Date();
  if (left <= 0) {
    timer.textContent = "2027 is here!";
    return;
  }
  const h = Math.floor(left / 3600000);
  const m = Math.floor(left / 60000) % 60;
  const s = Math.floor(left / 1000) % 60;
  timer.textContent = `Countdown: ${h}h ${m}m ${s}s`;
}

// Personal wish: index.html?name=Rahul
const name = new URLSearchParams(location.search).get("name");
if (name) {
  document.getElementById("wish").textContent =
    `Dear ${name}, wishing you health, success and happiness.`;
}

document.getElementById("boom").addEventListener("click", () => {
  for (let i = 0; i < 4; i++) firework();
});
window.addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") firework(e.clientX, e.clientY);
});

setInterval(countdown, 1000);
setInterval(firework, 900);
countdown();
firework();
animate();

// Song: browsers only allow sound after a click
const song = document.getElementById("song");
const music = document.getElementById("music");
music.addEventListener("click", () => {
  if (song.paused) song.play();
  else song.pause();
});
song.addEventListener("play", () => music.textContent = "Pause song");
song.addEventListener("pause", () => music.textContent = "Play song");
music.addEventListener("click", () => {
  speechSynthesis.cancel();
  if (song.paused) return;
  const voice = new SpeechSynthesisUtterance(
    "नया साल मुबारक, नई सौगात लाया है। तेरे लिए खुशियों की बारात लाया है।");
  voice.lang = "hi-IN";
  voice.rate = 0.8;
  song.volume = 0.25;
  voice.onend = () => song.volume = 1;
  speechSynthesis.speak(voice);
});