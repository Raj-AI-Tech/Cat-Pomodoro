export function load(key, fb) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fb; } catch { return fb; }
}
export function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }
