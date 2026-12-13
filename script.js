// Microinteraction: Switch On/Off Mode Gelap (tersimpan di localStorage)
(function () {
  const toggle = document.getElementById("themeToggle");
  const label = document.getElementById("themeLabel");
  if (!toggle) return;
  const saved = localStorage.getItem("spmb_dark_mode") === "true";
  if (saved) {
    document.body.classList.add("dark-mode");
    toggle.checked = true;
    if (label) label.textContent = "Mode Terang";
  }
  toggle.addEventListener("change", function () {
    document.body.classList.toggle("dark-mode", this.checked);
    localStorage.setItem("spmb_dark_mode", this.checked);
    if (label) label.textContent = this.checked ? "Mode Terang" : "Mode Gelap";
  });
})();

// Helper 8. Secondary Action: Konfeti
function launchConfetti(el, count) {
  const rect = el.getBoundingClientRect();
  const ox = rect.left + rect.width / 2;
  const oy = rect.top + rect.height / 2;
  const colors = ["#198754", "#ffc107", "#0d4d2c", "#20c997"];
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "anim-confetti-dot";
    dot.style.left = ox + "px";
    dot.style.top = oy + "px";
    dot.style.backgroundColor = colors[i % colors.length];
    const angle = (Math.PI * 2 * i) / count;
    const dist = 45 + Math.random() * 45;
    dot.style.setProperty("--tx", Math.cos(angle) * dist + "px");
    dot.style.setProperty("--ty", Math.sin(angle) * dist - 20 + "px");
    dot.style.setProperty("--rot", Math.random() * 360 + "deg");
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
  }
}