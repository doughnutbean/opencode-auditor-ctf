"use strict";

const { TaskStore } = require("../src");

const store = new TaskStore();
store.add("Draft release notes", { priority: 2 });
store.add("Tag version", { priority: 1 });
const review = store.add("Review changelog", { priority: 3 });
store.complete(review.id);

for (const task of store.list()) {
  const mark = task.completed ? "x" : " ";
  console.log(`[${mark}] #${task.id} (p${task.priority}) ${task.title}`);
}

console.log("summary:", store.stats());
