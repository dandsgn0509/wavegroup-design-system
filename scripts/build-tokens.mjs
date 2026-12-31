// tokens/*  ->  src/tokens/tokens.css + src/tokens/tokens.ts
import { readFileSync as read, writeFileSync as write } from 'node:fs';
const root = new URL('..', import.meta.url);
const txt = (f) => read(new URL('tokens/' + f, root), 'utf8');
const lines = (f) => txt(f).split('\n').filter((l) => l.trim() && !l.startsWith('#'));
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const kebab = (s) => s.toLowerCase().replace(/[\s/]+/g, '-');

const palette = {};
for (const l of lines('palette.txt')) {
  const [name, ...hex] = l.split(/\s+/);
  if (hex.length !== STEPS.length) throw new Error(`palette ${name}: cần ${STEPS.length} màu`);
  palette[name] = Object.fromEntries(hex.map((h, i) => [STEPS[i], '#' + h]));
}
const resolve = (v) => {
  if (v.startsWith('#')) return v;
  if (v === 'White') return '#ffffff';
  const [p, s] = v.split('/');
  const hex = palette[p]?.[s];
  if (!hex) throw new Error('Không có màu gốc: ' + v);
  return hex;
};
const ref = (v) => (v.startsWith('#') ? v : v === 'White' ? '#ffffff' : `var(--wg-${kebab(v)})`);

const colors = lines('colors.txt').map((l) => {
  const [name, light, dark] = l.split('|').map((x) => x.trim());
  return { name, light, dark };
});
const scale = JSON.parse(txt('scale.json'));
const type = JSON.parse(txt('typography.json'));
const shadows = JSON.parse(txt('shadows.json'));

const head = 'Tự sinh từ tokens/ bằng `npm run tokens`. Không sửa tay.';
let css = `/* ${head} */\n:root {\n`;
for (const [p, s] of Object.entries(palette)) for (const [k, v] of Object.entries(s)) css += `  --wg-${kebab(p)}-${k}: ${v};\n`;
for (const [g, s] of Object.entries(scale)) for (const [k, v] of Object.entries(s)) css += `  --wg-${kebab(g)}-${kebab(k)}: ${v}px;\n`;
for (const [k, v] of Object.entries(shadows)) css += `  --wg-shadow-${k}: ${v};\n`;
for (const [k, [f, w, s, l]] of Object.entries(type))
  css += `  --wg-font-${kebab(k)}: ${w} ${s}px/${l}px ${f === 'Inter' ? 'var(--wg-font-sans)' : 'var(--wg-font-mono)'};\n`;
css += `  --wg-font-sans: Inter, system-ui, sans-serif;\n  --wg-font-mono: 'Roboto Mono', ui-monospace, monospace;\n}\n`;
// Tag lấy thẳng dải màu gốc, đúng như Figma: light 50/200/700, dark 800/700/300
const tagVars = (m) => Object.keys(palette).map((p) => {
  const [bg, bd, tx] = m === 'light' ? [50, 200, 700] : [800, 700, 300];
  const k = kebab(p);
  return `  --wg-tag-${k}-bg: var(--wg-${k}-${bg}); --wg-tag-${k}-border: var(--wg-${k}-${bd}); --wg-tag-${k}-text: var(--wg-${k}-${tx});`;
}).join('\n');
const mode = (sel, m) => `${sel} {\n  color-scheme: ${m};\n${colors.map((c) => `  --wg-${kebab(c.name)}: ${ref(c[m])};`).join('\n')}\n${tagVars(m)}\n}\n`;
css += mode(':root, [data-wg-theme="light"]', 'light') + mode('[data-wg-theme="dark"]', 'dark');
write(new URL('src/tokens/tokens.css', root), css);

const pick = (m) => Object.fromEntries(colors.map((c) => [c.name, resolve(c[m])]));
write(new URL('src/tokens/tokens.ts', root), `// ${head}
export const palette = ${JSON.stringify(palette, null, 2)} as const;
export const colors = ${JSON.stringify({ light: pick('light'), dark: pick('dark') }, null, 2)} as const;
export const scale = ${JSON.stringify(scale, null, 2)} as const;
export const typography = ${JSON.stringify(type, null, 2)} as const;
export const shadows = ${JSON.stringify(shadows, null, 2)} as const;
export type ColorToken = keyof typeof colors.light;
`);
// Dòng băm để đối chiếu với Figma (xem README, mục Đồng bộ token)
const flat = colors.map((c) => `${c.name}=${resolve(c.light)}=${resolve(c.dark)}`)
  .concat(Object.entries(palette).flatMap(([p, s]) => Object.entries(s).map(([k, v]) => `${p}/${k}=${v}`))).sort().join('\n');
let h = 5381; for (const ch of flat) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0;
console.log(`${colors.length} màu theo vai trò, ${Object.keys(palette).length} dải màu gốc, hash ${h}`);
