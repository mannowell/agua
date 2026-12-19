// Lógica pura do slider e do resumo de pedido (sem DOM, testável).
export const SLIDE_IDS = ["home", "produto", "cobertura", "como-pedir", "pedido"];

export function nextIndex(current, total) {
  if (!Number.isInteger(total) || total <= 0) return 0;
  return (((current + 1) % total) + total) % total;
}

export function prevIndex(current, total) {
  if (!Number.isInteger(total) || total <= 0) return 0;
  return (((current - 1) % total) + total) % total;
}

export function slideIndexFromHash(hash) {
  const id = String(hash || "").replace(/^#/, "");
  const index = SLIDE_IDS.indexOf(id);
  return index === -1 ? 0 : index;
}

export function clampQuantity(value) {
  const n = Math.trunc(Number(value));
  if (!Number.isFinite(n)) return 1;
  return Math.min(99, Math.max(1, n));
}

// Resumo honesto: o repositório não regista preço nem contacto atual,
// por isso o resumo não inventa valores nem finge envio.
export function buildOrderSummary(quantity) {
  const qty = clampQuantity(quantity);
  const noun = qty === 1 ? "garrafão" : "garrafões";
  return [
    "Pedido — Distribuidor Oliveira (versão demonstrativa)",
    `${qty} ${noun} de água mineral de 20 litros`,
    "Preço: por confirmar",
    "Contacto e entrega: por confirmar",
  ].join("\n");
}
