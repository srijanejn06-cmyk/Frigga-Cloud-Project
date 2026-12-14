import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import app from "../src/app.js";

test("HTTP API returns health, validation, and not-found responses", async () => {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  async function get(path) {
    return fetch(`${baseUrl}${path}`);
  }

  async function post(path, body) {
    return fetch(`${baseUrl}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
  }

  try {
    const health = await get("/api/health");
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: "ok", service: "CampusTask API" });

    const invalidFilter = await get("/api/tasks?status=Unknown");
    assert.equal(invalidFilter.status, 400);
    assert.match((await invalidFilter.json()).message, /Status must be/);

    const repeatedFilter = await get("/api/tasks?status=Pending&status=Completed");
    assert.equal(repeatedFilter.status, 400);
    assert.match((await repeatedFilter.json()).message, /single text values/);

    const invalidTitle = await post("/api/tasks", { title: "   " });
    assert.equal(invalidTitle.status, 400);
    assert.match((await invalidTitle.json()).message, /Title is required/);

    const invalidDate = await post("/api/tasks", { title: "Task", dueDate: "2026-02-30" });
    assert.equal(invalidDate.status, 400);
    assert.match((await invalidDate.json()).message, /ISO date/);

    const emptyUpdate = await fetch(`${baseUrl}/api/tasks/507f1f77bcf86cd799439011`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    });
    assert.equal(emptyUpdate.status, 400);
    assert.match((await emptyUpdate.json()).message, /At least one/);

    const invalidId = await get("/api/tasks/not-an-id");
    assert.equal(invalidId.status, 400);
    assert.match((await invalidId.json()).message, /Invalid task ID/);

    const unknownRoute = await get("/api/missing");
    assert.equal(unknownRoute.status, 404);
    assert.match((await unknownRoute.json()).message, /Route not found/);
  } finally {
    server.close();
    await once(server, "close");
  }
});
