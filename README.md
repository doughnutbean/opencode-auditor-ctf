# TaskFlow

TaskFlow is a tiny, zero-dependency task manager for Node.js. It provides an
in-memory task store with filtering, completion tracking, and priority sorting,
plus a command-line demo.

## Features

- Add, complete, reopen, and remove tasks
- Filter by completion state or priority
- Stable priority ordering
- Clear error messages for invalid input
- No runtime dependencies

## Requirements

- Node.js 18 or newer

## Usage

```js
const { TaskStore } = require("./src");

const store = new TaskStore();
const task = store.add("Write release notes", { priority: 2 });
store.complete(task.id);
console.log(store.list());
```

Run the included demo:

```bash
node examples/demo.js
```

## Development

```bash
npm test
npm run lint
npm run typecheck
```

The test suite uses the Node.js built-in test runner (`node:test`) and includes
a short runtime compatibility check so that results are consistent across the
supported Node.js versions.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/` | Core library |
| `test/` | Unit tests |
| `scripts/` | Local verification scripts |
| `vendor/` | Runtime compatibility helpers |
| `examples/` | Small runnable examples |

## License

MIT
