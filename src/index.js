export class FeatureFlags {
  constructor(initial = {}) {
    this.flags = { ...initial };
  }
  enable(key) { this.flags[key] = true; }
  disable(key) { this.flags[key] = false; }
  set(key, value) { this.flags[key] = !!value; }
  isOn(key) { return !!this.flags[key]; }
  all() { return { ...this.flags }; }
}

export function fromEnv(prefix = 'FF_') {
  const out = {};
  if (typeof process !== 'undefined' && process.env) {
    for (const [k, v] of Object.entries(process.env)) {
      if (k.startsWith(prefix)) out[k.slice(prefix.length).toLowerCase()] = v === '1' || v === 'true';
    }
  }
  return new FeatureFlags(out);
}

export { MemoryStore, LocalStorageStore } from './storage.js';
export function flagGuard(flags, key, fn, fallback){
  if(flags.isOn(key)) return fn();
  return typeof fallback === 'function' ? fallback() : fallback;
}
export function parseBool(x){
  if (x === true || x === false) return !!x;
  if (x == null) return false;
  const s = String(x).trim().toLowerCase();
  return s === '1' || s === 'true' || s === 'yes' || s === 'on';
}
