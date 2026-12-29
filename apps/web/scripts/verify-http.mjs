import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createInterface } from "node:readline";
import assert from "node:assert/strict";

const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const port = "34871";
const server = spawn(process.execPath, [next, "start", "-H", "localhost", "-p", port], {
  stdio: ["ignore", "pipe", "inherit"],
});
const exited = once(server, "exit");
const lines = createInterface({ input: server.stdout });
const timer = setTimeout(() => server.kill(), 30000);
try {
  let ready = false;
  for await (const line of lines) {
    if (line.includes("Ready in")) {
      ready = true;
      break;
    }
  }
  clearTimeout(timer);
  assert.ok(ready, "Server lokal gagal dimulai dalam 30 detik");
  const routes = ["/api/health", "/", "/harga", "/kebijakan-privasi", "/syarat-ketentuan", "/api/user/progress"];
  for (const path of routes) {
    const start = performance.now();
    const response = await fetch(`http://localhost:${port}${path}`, {
      redirect: "manual",
      signal: AbortSignal.timeout(5000),
    });
    const body = await response.text();
    console.log(path, response.status, Math.round(performance.now() - start), "ms");
    assert.equal(response.status, path === "/api/user/progress" ? 401 : 200, path);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    if (path.startsWith("/api/")) {
      assert.match(response.headers.get("cache-control") ?? "", /no-store/);
      if (path === "/api/health") assert.equal(JSON.parse(body).status, "ok");
    } else {
      assert.match(body, /<html lang="id"/);
    }
  }
} finally {
  clearTimeout(timer);
  server.kill();
  await exited;
}
