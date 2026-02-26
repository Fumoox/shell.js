# shell.js

A lightweight JavaScript library for emulating terminal sessions. It can launch shell processes on the host and present them in a browser or Node context.

The goal is to provide a simple interface for spawning shells and attaching a frontend terminal (`xterm.js`), without concern for production use or robust security. Use it for demos, experiments, or to learn how pseudoterminals work.

## Features

- Spawn any shell binary available on the system.
- Automatically register backend definitions from `src/backends/`.
- Browser-compatible build with a fallback echo backend.
- Simple API and minimal dependencies (`node-pty` + `xterm.js`).

## Installation

```bash
git clone <repo>
cd shell.js
npm install
```

## Usage

### Node

Start a shell from the command line:

```bash
node src/index.js
```

By default this attempts to run `/usr/bin/bash` (Arch Linux path). You can also import the module:

```js
const { ShellEmulator, backends } = require('shell');
const emu = new ShellEmulator();
emu.spawnShell(backends.arch ? backends.arch.shell : '/bin/bash');
```

### Browser demo

1. Build the browser bundle:
   ```bash
   npm run build:browser
   ```
2. Serve the project root so that `dist/` and `node_modules/` are accessible.
   ```bash
   npx serve .
   # or python3 -m http.server 8000
   ```
3. Open `http://localhost:5000/texting/index.html` in a browser.

The page shows a terminal pane; keyboard input is echoed by the built-in browser backend.

## API example

```js
const { ShellEmulator, backends } = require('shell');
const emu = new ShellEmulator({ xterm: { cols: 80, rows: 24 } });

// spawn a backend
emu.spawnShell(backends.bash.shell);

emu.term.onData(ch => console.log('input:', ch));
```

`spawnShell()` accepts either a path string or a backend object (`{ shell, name, spawn }`).
Backends are loaded from the filesystem at module initialization.

## Backends

Each file in `src/backends/` should export at least `{ shell: '/path', name: 'id' }`. The browser backend also exports a `spawn(emulator)` method for custom logic. Add your own backend by dropping a new file in the directory.

## Internals

- `ShellEmulator` manages an `xterm.js` instance.
- In Node it uses `node-pty` to spawn the configured shell.
- In the browser it uses a dummy backend that echoes input.
- `src/index.js` scans `src/backends/` and collects exports.

## Limitations

- Not production-ready.
- May behave unpredictably on Windows.
- No security guarantees; do not expose to untrusted users.
- Minimal error handling and testing.

## Contributing

Contributions are welcome: bug fixes, new backends, tests, or documentation improvements. No formal process; just open a PR or issue.

---

That’s all. This project is intended as a starting point for experimentation rather than a polished library.