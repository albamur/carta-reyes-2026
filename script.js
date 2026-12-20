// Copos de nieve cayendo
(function () {
  const contenedor = document.querySelector(".snow");
  if (!contenedor || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const simbolos = ["❄", "❅", "❆", "•"];
  const total = window.innerWidth < 600 ? 18 : 50;

  for (let i = 0; i < total; i++) {
    const copo = document.createElement("span");
    copo.className = "copo";
    copo.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    copo.style.left = Math.random() * 100 + "vw";
    copo.style.fontSize = 0.6 + Math.random() * 1.2 + "rem";
    copo.style.opacity = 0.4 + Math.random() * 0.6;
    copo.style.animationDuration = 8 + Math.random() * 12 + "s";
    copo.style.animationDelay = -Math.random() * 20 + "s";
    copo.style.setProperty("--deriva", (Math.random() * 120 - 60) + "px");
    contenedor.appendChild(copo);
  }
})();
