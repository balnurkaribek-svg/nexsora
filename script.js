// NEXORA | script.js = сайттың "жандануы"

// 1. ЖҰЛДЫЗДАР: canvas-қа нүктелер салып, баяу қозғаймыз
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  // Жұлдыздар саны экран өлшеміне байланысты
  const count = Math.floor((canvas.width * canvas.height) / 9000);
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.6 + 0.3,       // радиусы
    speed: Math.random() * 0.25 + 0.05, // жылдамдығы
    color: Math.random() > 0.5 ? "#00d4ff" : "#a855ff"
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = s.color;
    ctx.globalAlpha = 0.4 + s.r / 3;
    ctx.fill();
    s.y += s.speed;                      // төмен қарай жылжиды
    if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
  }
  requestAnimationFrame(drawStars);
}

window.addEventListener("resize", resize);
resize();
// Анимацияны қаламаса, жұлдыздар қозғалмайды
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  stars.forEach(s => (s.speed = 0));
}
drawStars();

// 2. ТЕЛЕФОН МӘЗІРІ: батырманы басқанда ашылады/жабылады
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
// Сілтемені басқанда мәзір жабылады
menu.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => menu.classList.remove("open"))
);

// 3. СКРОЛЛ: карталар экранға келгенде ақырын пайда болады
const items = document.querySelectorAll(".card, .timeline li, .video-box, .lead");
items.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      observer.unobserve(e.target); // бір рет қана
    }
  });
}, { threshold: 0.15 });
items.forEach(el => observer.observe(el));

// 4. 3D ЭФФЕКТ: карта тінтуір бағытына қарай бұрылады (тек компьютерде)
if (window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".tilt").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;   // -0.5 ... 0.5
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(8px)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}
