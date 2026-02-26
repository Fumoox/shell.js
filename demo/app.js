import { ShellEmulator, backends } from '/dist/shell-browser.js';

// initialize xterm in the #terminal element
const termContainer = document.getElementById('terminal');
const emulator = new ShellEmulator({ xterm: { cols: 100, rows: 30 } });
emulator.attachToElement(termContainer);

// spawn browser backend, which just echoes input
emulator.spawnShell(backends.browser);

// optional: handle form input, etc.
