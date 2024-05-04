export class MemoryStore {
  constructor(initial = {}) { this.map = { ...initial }; }
  get(k) { return this.map[k]; }
  set(k, v) { this.map[k] = v; }
}

export class LocalStorageStore {
  constructor(prefix = 'ff:') { this.prefix = prefix; }
  get(k) { try { return JSON.parse(localStorage.getItem(this.prefix + k)); } catch { return undefined; } }
  set(k, v) { try { localStorage.setItem(this.prefix + k, JSON.stringify(v)); } catch {} }
}
