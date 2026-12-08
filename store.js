// Simple on-device storage (localStorage). Data stays on the phone.
const Store = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } },
  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
};
