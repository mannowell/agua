import { SLIDE_IDS, nextIndex, prevIndex, slideIndexFromHash, clampQuantity, buildOrderSummary } from "./utils.js";

const slides = [...document.querySelectorAll(".slide")];
const indicators = [...document.querySelectorAll(".indicator")];
const status = document.getElementById("slide-status");
let current = slideIndexFromHash(window.location.hash);

function showSlide(index) {
  current = index;
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    slide.setAttribute("aria-hidden", String(i !== index));
    slide.inert = i !== index;
  });
  indicators.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
    dot.setAttribute("aria-current", i === index ? "true" : "false");
  });
  if (status) status.textContent = `Slide ${index + 1} de ${slides.length}`;
  history.replaceState(null, "", `#${SLIDE_IDS[index]}`);
}

document.getElementById("next").addEventListener("click", () => showSlide(nextIndex(current, slides.length)));
document.getElementById("prev").addEventListener("click", () => showSlide(prevIndex(current, slides.length)));
indicators.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));

document.addEventListener("keydown", (event) => {
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) return;
  if (event.key === "ArrowRight") showSlide(nextIndex(current, slides.length));
  if (event.key === "ArrowLeft") showSlide(prevIndex(current, slides.length));
});

let touchStartX = null;
document.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
document.addEventListener("touchend", (e) => {
  if (touchStartX === null) return;
  const diff = touchStartX - e.changedTouches[0].screenX;
  touchStartX = null;
  if (Math.abs(diff) < 50) return;
  showSlide(diff > 0 ? nextIndex(current, slides.length) : prevIndex(current, slides.length));
}, { passive: true });

// Quantidade + resumo para copiar (sem envio: contactos por confirmar).
const qtyInput = document.getElementById("quantidade");
const summary = document.getElementById("resumo");
const feedback = document.getElementById("copiar-feedback");

function refreshSummary() {
  qtyInput.value = String(clampQuantity(qtyInput.value));
  summary.value = buildOrderSummary(qtyInput.value);
}
document.getElementById("menos").addEventListener("click", () => { qtyInput.value = String(clampQuantity(Number(qtyInput.value) - 1)); refreshSummary(); });
document.getElementById("mais").addEventListener("click", () => { qtyInput.value = String(clampQuantity(Number(qtyInput.value) + 1)); refreshSummary(); });
qtyInput.addEventListener("change", refreshSummary);

document.getElementById("copiar").addEventListener("click", async () => {
  refreshSummary();
  try {
    await navigator.clipboard.writeText(summary.value);
    feedback.textContent = "Resumo copiado. Nenhum pedido foi enviado — contactos por confirmar.";
  } catch {
    summary.select();
    feedback.textContent = "Não foi possível copiar automaticamente; o resumo está selecionado para copiar manualmente. Nenhum pedido foi enviado.";
  }
});

refreshSummary();
showSlide(current);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
