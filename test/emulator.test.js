const ShellEmulator = require('../src/emulator');

jest.useFakeTimers();

describe('ShellEmulator', () => {
  let emulator;

  beforeEach(() => {
    emulator = new ShellEmulator();
    emulator.term.open = jest.fn();
  });

  it('should create terminal instance', () => {
    expect(emulator.term).toBeDefined();
  });

  it('should attach to DOM element', () => {
    const el = {};
    emulator.attachToElement(el);
    expect(emulator.term.open).toHaveBeenCalledWith(el);
  });
});
