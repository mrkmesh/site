import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the MRK landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>MRK — 开放的私网中继基础设施<\/title>/i);
  assert.match(html, /为私有连接/);
  assert.match(html, /传输与结算分离/);
  assert.match(html, /1,000,000,000/);
  assert.match(html, /运行 Relay Node/);
  assert.match(html, /mrk node bootstrap --peer seed\.mrkc\.cc/);
  assert.match(html, /WARMING_UP/);
  assert.match(html, /\/meerkat-logo\.png/);
  assert.match(html, /\/explorer/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|signin-with-chatgpt/i);
});

test("ships social metadata and local assets", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /property="og:image"/i);
  assert.match(html, /https:\/\/mrkmesh\.com\/og\.png/i);
  assert.match(html, /name="twitter:card" content="summary_large_image"/i);
});
