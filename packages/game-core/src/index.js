export class GameCommandError extends Error {
  constructor(message, code = 'GAME_COMMAND_ERROR', details = null) {
    super(message);
    this.name = 'GameCommandError';
    this.code = code;
    this.details = details;
  }
}

export class CommandRegistry {
  constructor() { this.handlers = new Map(); }

  register(commandType, handler) {
    if (typeof commandType !== 'string' || !commandType.trim()) throw new TypeError('Command type is required.');
    if (typeof handler !== 'function') throw new TypeError(`Handler for ${commandType} must be a function.`);
    if (this.handlers.has(commandType)) throw new GameCommandError(`Command already registered: ${commandType}`, 'DUPLICATE_COMMAND');
    this.handlers.set(commandType, handler);
    return () => this.handlers.delete(commandType);
  }

  async execute(command, context = {}) {
    if (!command || typeof command !== 'object' || Array.isArray(command)) throw new TypeError('Commands must be objects.');
    const commandType = String(command.type || '').trim();
    const handler = this.handlers.get(commandType);
    if (!handler) throw new GameCommandError(`No rule module handles ${commandType || '(empty command)'}.`, 'UNKNOWN_COMMAND');
    return handler(structuredClone(command), Object.freeze({ ...context }));
  }

  list() { return [...this.handlers.keys()]; }
}

export const createGameCore = () => Object.freeze({
  commands: new CommandRegistry(),
  version: '0.91.0',
  status: 'foundation-no-gameplay-rules'
});
