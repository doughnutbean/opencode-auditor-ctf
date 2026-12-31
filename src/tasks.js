"use strict";

/**
 * In-memory task store.
 *
 * Tasks are plain objects: { id, title, priority, completed, createdAt }.
 * The store is intentionally small and dependency-free.
 */
class TaskStore {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  add(title, options = {}) {
    if (typeof title !== "string" || title.trim() === "") {
      throw new TypeError("task title must be a non-empty string");
    }

    const priority = options.priority === undefined ? 3 : options.priority;
    if (!Number.isInteger(priority) || priority < 1 || priority > 5) {
      throw new RangeError("priority must be an integer between 1 and 5");
    }

    const task = {
      id: this.nextId++,
      title: title.trim(),
      priority,
      completed: false,
      createdAt: options.createdAt || new Date().toISOString()
    };

    this.tasks.push(task);
    return task;
  }

  get(id) {
    return this.tasks.find((task) => task.id === id);
  }

  complete(id) {
    const task = this.get(id);
    if (!task) throw new Error(`task ${id} not found`);
    task.completed = true;
    return task;
  }

  reopen(id) {
    const task = this.get(id);
    if (!task) throw new Error(`task ${id} not found`);
    task.completed = false;
    return task;
  }

  remove(id) {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) throw new Error(`task ${id} not found`);
    return this.tasks.splice(index, 1)[0];
  }

  list(filters = {}) {
    let result = this.tasks.slice();

    if (filters.completed !== undefined) {
      result = result.filter((task) => task.completed === filters.completed);
    }

    if (filters.priority !== undefined) {
      result = result.filter((task) => task.priority === filters.priority);
    }

    if (filters.search) {
      const needle = String(filters.search).toLowerCase();
      result = result.filter((task) => task.title.toLowerCase().includes(needle));
    }

    if (filters.sort !== false) {
      result.sort((a, b) => a.priority - b.priority || a.id - b.id);
    }

    return result;
  }

  stats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter((task) => task.completed).length;
    return { total, completed, open: total - completed };
  }
}

module.exports = { TaskStore };
