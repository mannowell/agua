import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { nextIndex, prevIndex, slideIndexFromHash, clampQuantity, buildOrderSummary } from "../js/utils.js";

test("slider avança e volta com volta completa (wrap)", () => {
  assert.equal(nextIndex(0, 5), 1);
  assert.equal(nextIndex(4, 5), 0);
  assert.equal(prevIndex(0, 5), 4);
  assert.equal(prevIndex(3, 5), 2);
  assert.equal(nextIndex(0, 0), 0);
});

test("hash conhecido abre o slide certo; desconhecido volta ao início", () => {
  assert.equal(slideIndexFromHash("#produto"), 1);
  assert.equal(slideIndexFromHash("#pedido"), 4);
  assert.equal(slideIndexFromHash("#contato"), 0);
  assert.equal(slideIndexFromHash(""), 0);
});

test("quantidade fica entre 1 e 99", () => {
  assert.equal(clampQuantity(0), 1);
  assert.equal(clampQuantity(-3), 1);
  assert.equal(clampQuantity(3.9), 3);
  assert.equal(clampQuantity(500), 99);
  assert.equal(clampQuantity("abc"), 1);
});

test("resumo é honesto: sem preço nem contacto inventados", () => {
  const um = buildOrderSummary(1);
  assert.match(um, /1 garrafão de água mineral de 20 litros/);
  assert.match(um, /Preço: por confirmar/);
  assert.match(buildOrderSummary(2), /2 garrafões/);
  assert.doesNotMatch(um, /R\$/);
});

test("HTML sem contactos antigos, hotlinks nem promessas de envio", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  for (const banned of ["wa.me", "unsplash", "wixstatic", "sindibebidasma", "google.com/maps", "font-awesome", "fonts.googleapis", "user-scalable=no"]) {
    assert.ok(!html.includes(banned), `não devia conter: ${banned}`);
  }
  assert.match(html, /Versão demonstrativa/);
  assert.match(html, /por confirmar/);
  assert.match(html, /manifest\.webmanifest/);
});

test("manifest e vercel.json são JSON válido e coerente", () => {
  const manifest = JSON.parse(readFileSync(new URL("../manifest.webmanifest", import.meta.url), "utf8"));
  assert.equal(manifest.lang, "pt-BR");
  assert.equal(manifest.icons.length, 3);
  const vercel = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
  assert.match(vercel.buildCommand, /generate-icons/);
});
