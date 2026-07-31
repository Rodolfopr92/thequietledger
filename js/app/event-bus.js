(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};

  class EventBus {
    constructor() { this.listeners = new Map(); }

    on(type, listener) {
      if (typeof listener !== 'function') throw new TypeError('Event listeners must be functions.');
      const bucket = this.listeners.get(type) || new Set();
      bucket.add(listener);
      this.listeners.set(type, bucket);
      return () => this.off(type, listener);
    }

    once(type, listener) {
      const unsubscribe = this.on(type, payload => {
        unsubscribe();
        listener(payload);
      });
      return unsubscribe;
    }

    off(type, listener) {
      const bucket = this.listeners.get(type);
      if (!bucket) return false;
      const removed = bucket.delete(listener);
      if (!bucket.size) this.listeners.delete(type);
      return removed;
    }

    emit(type, detail = null) {
      const event = Object.freeze({ type, detail, emittedAt: Date.now() });
      for (const listener of [...(this.listeners.get(type) || [])]) listener(event);
      window.dispatchEvent(new CustomEvent(`quietledger:${type}`, { detail }));
      return event;
    }

    clear(type = null) {
      if (type == null) this.listeners.clear();
      else this.listeners.delete(type);
    }
  }

  root.events = root.events || new EventBus();
  root.EventBus = EventBus;
})();
