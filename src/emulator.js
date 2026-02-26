const { Terminal } = require('xterm');
let pty;
try {
  pty = require('node-pty');
} catch (e) {
  // browser environment: node-pty not available
  pty = null;
}

class ShellEmulator {
  constructor(options = {}) {
    this.term = new Terminal(options.xterm || {});
    this.ptyProcess = null;
  }

  attachToElement(domElement) {
    this.term.open(domElement);
  }

  spawnShell(shellDef = '/usr/bin/bash', args = [], options = {}) {
    // shellDef can be a path string or an object with shell/spawn
    let shellPath = null;
    let backend = null;
    if (typeof shellDef === 'object' && shellDef !== null) {
      backend = shellDef;
      shellPath = shellDef.shell || null;
    } else {
      shellPath = shellDef;
    }

    if (this.ptyProcess && this.ptyProcess.kill) {
      this.ptyProcess.kill();
    }

    if (!shellPath && backend && typeof backend.spawn === 'function') {
      // custom spawn implementation (e.g. browser)
      backend.spawn(this);
      return;
    }

    if (!pty) {
      this.term.write('Error: node-pty not available in this environment');
      return;
    }

    this.ptyProcess = pty.spawn(shellPath, args, Object.assign({
      name: 'xterm-color',
      cols: 80,
      rows: 30,
      cwd: process.env.HOME,
      env: process.env
    }, options));

    this.ptyProcess.on('data', data => {
      this.term.write(data);
    });

    this.term.onData(data => {
      this.ptyProcess.write(data);
    });
  }

  dispose() {
    if (this.ptyProcess && this.ptyProcess.kill) this.ptyProcess.kill();
    if (this.term) this.term.dispose();
  }
}

module.exports = ShellEmulator;
