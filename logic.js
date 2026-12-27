// Zen Aangan: a sandy courtyard. The rake pushes the sand into waves, and nothing here has a time limit.
export const W = 180, H = 120;
export const RAKES = { five: { name: 'Five teeth', w: 7 }, three: { name: 'Three teeth', w: 4 }, broom: { name: 'Broom', w: 9 } }, THINGS = { stone: 'Stone', tulsi: 'Tulsi', diya: 'Diya', cat: 'Cat' };
export const yard = (r = Math.random) => ({ z: Float32Array.from({ length: W * H }, () => (r() - 0.5) * 0.25), things: [], raked: 0 });
export function rake(g, x, y, X, Y, kind) { const v = RAKES[kind], d = Math.hypot(X - x, Y - y); if (d < 0.01) return 0; const ux = (X - x) / d, uy = (Y - y) / d; let n = 0; for (let s = 0; s <= d; s += 0.7) { const cx = x + ux * s, cy = y + uy * s; for (let a = -v.w; a <= v.w; a += 0.7) { const i = Math.round(cx - uy * a), j = Math.round(cy + ux * a); if (i < 0 || j < 0 || i >= W || j >= H || blocked(g, i, j)) continue; const want = kind === 'broom' ? 0 : Math.cos((a / v.w) * (kind === 'five' ? 5 : 3) * Math.PI) * 0.95; g.z[j * W + i] += (want - g.z[j * W + i]) * 0.6; n++; } } g.raked += d; return n; }
export const blocked = (g, x, y) => g.things.some((t) => Math.hypot(t.x - x, (t.y - y) * 1.25) < t.r);
export function put(g, kind, x, y) { const r = { stone: 8, tulsi: 7, diya: 4, cat: 8 }[kind]; if (x < r || y < r || x > W - r || y > H - r || g.things.length > 11 || g.things.some((t) => Math.hypot(t.x - x, t.y - y) < t.r + r - 2)) return false; g.things.push({ kind, x, y, r }); return true; }
export function take(g, x, y) { const i = g.things.findIndex((t) => Math.hypot(t.x - x, t.y - y) < t.r + 2); return i < 0 ? null : g.things.splice(i, 1)[0].kind; }
// Rings around a thing, like water around a stone.
export function rings(g, t, n = 3) { let k = 0; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const d = Math.hypot(i - t.x, (j - t.y) * 1.1) - t.r; if (d > 0.5 && d < n * 4.4 && !blocked(g, i, j)) { g.z[j * W + i] = Math.cos((d / 4.4) * Math.PI * 2) * 0.95; k++; } } return k; }
export function calm(g) { let s = 0; for (let i = 0; i < g.z.length; i++) s += Math.abs(g.z[i]) > 0.3 ? 1 : 0; return s / g.z.length; }
export const wind = (g, dt) => { for (let i = W; i < g.z.length - W; i++) g.z[i] += ((g.z[i - 1] + g.z[i + 1] + g.z[i - W] + g.z[i + W]) / 4 - g.z[i]) * dt; };
