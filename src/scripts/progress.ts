const KEY = "tph-lessons-done";
export function getDone(): Set<number> {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { return new Set(); }
}
export function setDone(n: number, on: boolean) {
  const s = getDone(); on ? s.add(n) : s.delete(n);
  try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch {}
  return s;
}
