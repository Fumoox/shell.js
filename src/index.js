const fs = require('fs');
const path = require('path');
const ShellEmulator = require('./emulator');

// load all backend definitions automatically
const backends = {};
const backendsDir = path.join(__dirname, 'backends');
if (fs.existsSync(backendsDir)) {
  fs.readdirSync(backendsDir).forEach(file => {
    if (file.endsWith('.js')) {
      const name = path.basename(file, '.js');
      backends[name] = require(`./backends/${file}`);
    }
  });
}

module.exports = {
  ShellEmulator,
  backends
};

// if run directly, start a basic shell on stdout (node environment only)
if (require.main === module) {
  const emulator = new ShellEmulator();
  const defaultBackend = backends.linux || Object.values(backends)[0];
  if (defaultBackend) {
    emulator.spawnShell(defaultBackend.shell);
  }
  emulator.term.onData(d => process.stdout.write(d));
  process.stdin.on('data', d => emulator.ptyProcess.write(d));
}
