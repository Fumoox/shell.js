// Browser-specific entry point. Avoid Node builtins and node-pty.
const ShellEmulator = require('./emulator');

// only include the browser backend by default, other backends may not work
const backends = {
  browser: require('./backends/browser')
};

module.exports = {
  ShellEmulator,
  backends
};
