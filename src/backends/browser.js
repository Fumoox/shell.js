// browser-only backend that simply echoes input
module.exports = {
  shell: null,
  name: 'browser',
  spawn(emulator) {
    emulator.term.write('Browser shell (no real backend)\r\n');
    emulator.term.write('$ ');
    emulator.term.onData(data => {
      emulator.term.write(data);
    });
  }
};
