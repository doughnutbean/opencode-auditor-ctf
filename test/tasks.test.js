"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { TaskStore } = require("../src/tasks");

// Baseline runtime compatibility check used by the test harness.
require("../vendor/runtime_compat.cjs");

test("adds tasks and assigns increasing ids", () => {
  const store = new TaskStore();
  const first = store.add("Write documentation");
  const second = store.add("Ship release", { priority: 1 });

  assert.equal(first.id, 1);
  assert.equal(second.id, 2);
  assert.equal(second.priority, 1);
  assert.equal(first.completed, false);
});

test("validates titles and priorities", () => {
  const store = new TaskStore();
  assert.throws(() => store.add("   "), /non-empty string/);
  assert.throws(() => store.add("x", { priority: 0 }), /between 1 and 5/);
  assert.throws(() => store.add("x", { priority: 2.5 }), /between 1 and 5/);
});

test("completes and reopens tasks", () => {
  const store = new TaskStore();
  const task = store.add("Review pull request");

  store.complete(task.id);
  assert.equal(store.get(task.id).completed, true);
  assert.equal(store.list({ completed: true }).length, 1);

  store.reopen(task.id);
  assert.equal(store.get(task.id).completed, false);
});

test("filters by priority and search text", () => {
  const store = new TaskStore();
  store.add("Write release notes", { priority: 2 });
  store.add("Fix login bug", { priority: 1 });
  store.add("Write tests", { priority: 2 });

  assert.equal(store.list({ priority: 2 }).length, 2);
  assert.equal(store.list({ search: "write" }).length, 2);
  assert.equal(store.list({ search: "LOGIN" }).length, 1);
});

test("sorts by priority and reports statistics", () => {
  const store = new TaskStore();
  const low = store.add("Low priority", { priority: 4 });
  const high = store.add("High priority", { priority: 1 });
  store.complete(low.id);

  assert.deepEqual(store.list().map((task) => task.id), [high.id, low.id]);
  assert.deepEqual(store.stats(), { total: 2, completed: 1, open: 1 });
});

test("removes tasks and rejects unknown ids", () => {
  const store = new TaskStore();
  const task = store.add("Temporary task");

  assert.equal(store.remove(task.id).title, "Temporary task");
  assert.equal(store.get(task.id), undefined);
  assert.throws(() => store.complete(999), /not found/);
});
