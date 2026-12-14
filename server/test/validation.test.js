import test from "node:test";
import assert from "node:assert/strict";
import { validateTask } from "../src/validation/taskValidation.js";

test("accepts a valid task and the model's defaultable optional fields", () => {
  assert.deepEqual(validateTask({ title: " Finish assignment " }), []);
});

test("rejects missing, blank, and overlong titles", () => {
  assert.match(validateTask({})[0], /Title is required/);
  assert.match(validateTask({ title: "   " })[0], /Title is required/);
  assert.match(validateTask({ title: "x".repeat(101) })[0], /100 characters/);
});

test("accepts maximum supported text lengths and rejects overlong values", () => {
  assert.deepEqual(validateTask({
    title: "x".repeat(100),
    subject: "x".repeat(60),
    description: "x".repeat(500)
  }), []);
  assert.match(validateTask({ title: "Task", subject: "x".repeat(61) })[0], /Subject/);
  assert.match(validateTask({ title: "Task", description: "x".repeat(501) })[0], /Description/);
});

test("requires text values for description and subject", () => {
  assert.match(validateTask({ title: "Task", description: 5 })[0], /Description must be a string/);
  assert.match(validateTask({ title: "Task", subject: ["Math"] })[0], /Subject must be a string/);
});

test("accepts only supported priority and status values", () => {
  assert.deepEqual(validateTask({ title: "Task", priority: "High", status: "In Progress" }), []);
  assert.match(validateTask({ title: "Task", priority: "Urgent" })[0], /Priority/);
  assert.match(validateTask({ title: "Task", status: "Started" })[0], /Status/);
});

test("accepts ISO calendar dates and date-times, and rejects malformed dates", () => {
  assert.deepEqual(validateTask({ title: "Task", dueDate: "2024-02-29" }), []);
  assert.deepEqual(validateTask({ title: "Task", dueDate: "0001-01-01" }), []);
  assert.deepEqual(validateTask({ title: "Task", dueDate: "2026-12-20T12:30:00Z" }), []);
  assert.deepEqual(validateTask({ title: "Task", dueDate: null }), []);
  assert.match(validateTask({ title: "Task", dueDate: "2026-02-30" })[0], /ISO date/);
  assert.match(validateTask({ title: "Task", dueDate: "2026-02-30T12:30:00Z" })[0], /ISO date/);
  assert.match(validateTask({ title: "Task", dueDate: "tomorrow" })[0], /ISO date/);
});

test("rejects malformed bodies, empty partial updates, and unknown fields", () => {
  assert.match(validateTask(null)[0], /JSON object/);
  assert.match(validateTask([])[0], /JSON object/);
  assert.match(validateTask({}, true)[0], /At least one/);
  assert.match(validateTask({ title: "Task", isAdmin: true })[0], /Unsupported field/);
});

test("allows a valid partial update without requiring an unchanged title", () => {
  assert.deepEqual(validateTask({ status: "Completed" }, true), []);
  assert.match(validateTask({ title: " " }, true)[0], /Title is required/);
});
