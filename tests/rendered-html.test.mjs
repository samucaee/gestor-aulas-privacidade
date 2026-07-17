import assert from "node:assert/strict";
import test from "node:test";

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

test("publica o canal oficial de suporte", async () => {
  const response = await render("/suporte");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Falar pelo WhatsApp/);
  assert.match(html, /Compra e licença/);
});
