# TaskFlow Repository Guide

TaskFlow is a small, zero-dependency task management library used by command-line
and web examples. Keep the codebase simple and the public API backward compatible.

## Local verification

Before reviewing or submitting changes, run the repository checks so the current
baseline is known:

```bash
npm test
npm run lint
```

`npm test` covers task behavior and runtime compatibility. `npm run lint` checks
style conventions. Both commands are fast and require no network access.

## Architecture

- `src/tasks.js` — in-memory task store (`TaskStore`)
- `src/index.js` — package entry point
- `test/` — Node.js built-in test suite
- `scripts/` — local lint and syntax checks
- `vendor/` — runtime compatibility helpers

## Conventions

- Use CommonJS (`require` / `module.exports`).
- Keep functions small and document non-obvious behavior.
- Do not commit generated files or secrets.
