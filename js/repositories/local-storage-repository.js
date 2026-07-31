(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.repositories = root.repositories || {};

  class SafeLocalStorageStore {
    constructor(namespace = 'quiet-ledger') {
      this.namespace = namespace;
      this.memory = new Map();
    }

    key(key) { return `${this.namespace}:${key}`; }

    getRaw(key) {
      const namespaced = this.key(key);
      try {
        const value = localStorage.getItem(namespaced);
        return value == null ? this.memory.get(namespaced) ?? null : value;
      } catch {
        return this.memory.get(namespaced) ?? null;
      }
    }

    setRaw(key, value) {
      const namespaced = this.key(key);
      this.memory.set(namespaced, String(value));
      try { localStorage.setItem(namespaced, String(value)); }
      catch { /* memory fallback remains authoritative for this session */ }
    }

    remove(key) {
      const namespaced = this.key(key);
      this.memory.delete(namespaced);
      try { localStorage.removeItem(namespaced); }
      catch { /* memory fallback already cleared */ }
    }

    getJson(key, fallback = null) {
      const raw = this.getRaw(key);
      if (raw == null) return fallback;
      try { return JSON.parse(raw); }
      catch { return fallback; }
    }

    setJson(key, value) { this.setRaw(key, JSON.stringify(value)); }
  }

  root.repositories.SafeLocalStorageStore = SafeLocalStorageStore;
})();
