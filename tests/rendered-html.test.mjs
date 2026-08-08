import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("publica a central de privacidade e suporte", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Gestor de Aulas Personal/);
  assert.match(html, /Política de Privacidade/);
  assert.match(html, /Suporte humano/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("publica uma política direta e completa", async () => {
  const response = await render("/privacidade");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Dados não coletados/);
  assert.match(html, /Lei Geral de Proteção de Dados/);
  assert.match(html, /17 de julho de 2026/);
});

test("publica a política do Aulas em Dia para iPhone", async () => {
  const response = await render("/aulas-em-dia/privacidade");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Aulas em Dia/);
  // o erro que originou esta página: a App Store apontava para a política do
  // produto de macOS, que não descreve este app
  assert.doesNotMatch(html, /Gestor de Aulas Personal/);
  assert.match(html, /Face ID/);
  assert.match(html, /notificação local/i);
  assert.match(html, /Lei Geral de Proteção de Dados/);
  assert.match(html, /8 de agosto de 2026/);
});

// O GitHub Pages serve docs/, NÃO a saída do build. São artefatos separados, e foi
// a divergência entre eles que fez a App Store apontar, por semanas, para a política
// do produto de macOS. Estes testes olham o arquivo que o revisor realmente abre.
test("docs/ publica a política do Aulas em Dia", () => {
  const html = readFileSync(new URL("../docs/aulas-em-dia/privacidade/index.html", import.meta.url), "utf8");
  assert.match(html, /Aulas em Dia/);
  assert.doesNotMatch(html, /Gestor de Aulas Personal/);
  assert.match(html, /Face ID/);
  assert.match(html, /notificação local/i);
  assert.match(html, /Lei Geral de Proteção de Dados/);
  assert.match(html, /8 de agosto de 2026/);
  // dois níveis de profundidade: caminho relativo errado quebra o estilo e o link
  assert.match(html, /href="\.\.\/\.\.\/styles\.css"/);
  assert.match(html, /href="\.\.\/\.\.\/"/);
});

test("a central publicada aponta para as duas políticas", () => {
  const html = readFileSync(new URL("../docs/index.html", import.meta.url), "utf8");
  assert.match(html, /href="privacidade\/"/);
  assert.match(html, /href="aulas-em-dia\/privacidade\/"/);
});

test("publica o canal oficial de suporte", async () => {
  const response = await render("/suporte");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Falar pelo WhatsApp/);
  assert.match(html, /Compra e licença/);
});
