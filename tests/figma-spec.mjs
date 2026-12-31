// Đo component thật trong Chrome rồi so với thông số đọc từ Figma.
import { readFileSync } from 'node:fs';
import { preview } from 'vite';
import { chromium } from 'playwright-core';

const spec = JSON.parse(readFileSync(new URL('figma-spec.json', import.meta.url), 'utf8'));
const server = await preview({ preview: { port: 4179, host: '127.0.0.1' }, logLevel: 'error' });
const browser = await chromium.launch({ channel: process.env.CHROME_PATH ? undefined : 'chrome', executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.addInitScript(() => addEventListener('DOMContentLoaded', () => {
  const s = document.createElement('style'); s.textContent = '*{transition:none!important;animation:none!important}'; document.head.append(s);
}));
const open = async (mode) => { await page.goto(`http://127.0.0.1:4179/?spec&mode=${mode}`); await page.waitForSelector('[data-k]'); await page.evaluate(() => document.fonts.ready); };

const read = (loc) => loc.evaluate((el) => {
  const hex = (c) => { const n = c.match(/[\d.]+/g).map(Number); return n[3] === 0 ? '-' : n.slice(0, 3).map((x) => Math.round(x).toString(16).padStart(2, '0')).join(''); };
  const s = getComputedStyle(el), r = el.getBoundingClientRect();
  return { bg: hex(s.backgroundColor), bd: hex(s.borderTopColor), tx: hex(s.color), w: r.width, h: r.height, r: s.borderTopLeftRadius, font: `${s.fontWeight} ${s.fontSize}/${s.lineHeight}` };
});
let ok = 0; const bad = [];
const eq = (what, got, want) => (String(got) === String(want) ? ok++ : bad.push(`${what}: có ${got}, Figma ${want}`));
const near = (what, got, want) => (Math.abs(got - want) <= 1 ? ok++ : bad.push(`${what}: có ${got}, Figma ${want}`));

await open('light');
for (const kind of ['button', 'icon'])
  for (const line of spec.button) {
    const [key, bg, bd, tx] = line.split(' '); const [a, i, st] = key.split('/');
    if (kind === 'icon' && a === 'link') continue;
    for (const size of ['large', 'medium', 'small']) {
      const loc = page.locator(`[data-k="${kind}|${a}|${i}|${size}|${st === 'disabled' ? 'disabled' : 'on'}"]`);
      if (st === 'hover' || st === 'active') await loc.hover(); else await page.mouse.move(0, 0);
      if (st === 'active') await page.mouse.down();
      const g = await read(loc);
      if (st === 'active') await page.mouse.up();
      const n = `${kind} ${key}/${size}`; const [h, r] = spec.buttonGeo[size];
      eq(n + ' màu', `${g.bg} ${g.bd} ${g.tx}`, `${bg} ${bd} ${tx}`);
      eq(n + ' cao', g.h, h); eq(n + ' bo góc', g.r, r + 'px');
      if (kind === 'button') { near(n + ' rộng', g.w, spec.buttonGeo.width); eq(n + ' chữ', g.font, '500 13px/18px'); } else eq(n + ' rộng', g.w, h);
    }
  }
await page.mouse.move(0, 0);

for (const f of ['input', 'search', 'password', 'textarea'])
  for (const st of ['on', 'hover', 'error', 'disabled'])
    for (const v of ['empty', 'filled']) {
      const n = `${f} ${st}/${v}`;
      let loc = page.locator(`[data-k="${f}|${st === 'hover' ? 'on' : st}|${v}"]`);
      const inner = loc;
      if (f !== 'input') loc = loc.locator(f === 'textarea' ? 'xpath=ancestor::div[contains(@class,"wg-textarea")]' : 'xpath=ancestor::span[contains(@class,"wg-input")]');
      if (st === 'hover') await loc.hover(); else await page.mouse.move(0, 0);
      const g = await read(loc);
      eq(n + ' màu', `${g.bg} ${g.bd}`, spec.field[st]);
      eq(n + ' cao', g.h, f === 'textarea' ? 80 : 32); eq(n + ' bo góc', g.r, '8px');
      const t = await inner.evaluate((el, empty) => { const s = getComputedStyle(el, empty ? '::placeholder' : null); const c = s.color.match(/[\d.]+/g).slice(0, 3).map((x) => (+x).toString(16).padStart(2, '0')).join(''); const b = getComputedStyle(el); return [c, `${b.fontWeight} ${b.fontSize}/${b.lineHeight}`]; }, v === 'empty');
      eq(n + ' chữ', t[0], st === 'disabled' ? spec.field.text.disabled : spec.field.text[v]); eq(n + ' cỡ chữ', t[1], '400 13px/20px');
    }

for (const mode of ['light', 'dark']) {
  await open(mode);
  for (const [c, want] of Object.entries(spec[mode === 'light' ? 'tagLight' : 'tagDark'])) {
    const g = await read(page.locator(`[data-k="tag|${c}"]`)); const n = `tag ${mode}/${c}`;
    eq(n + ' màu', `${g.bg} ${g.bd} ${g.tx}`, want); eq(n + ' cao', g.h, 28); near(n + ' rộng', g.w, 87); eq(n + ' bo góc', g.r, '4px'); eq(n + ' chữ', g.font, '400 13px/20px');
  }
}
await open('light');
const ti = await read(page.locator('[data-k="tag|input"]')); eq('tag input cao', ti.h, 24); near('tag input rộng', ti.w, 79);
const at = await read(page.locator('[data-k="addtag"]')); eq('add tag cao', at.h, 28); near('add tag rộng', at.w, 85); eq('add tag màu', `${at.bg} ${at.bd} ${at.tx}`, '- e2e8f0 45556c');

if (process.env.SHOTS) {
  await page.goto('http://127.0.0.1:4179/'); await page.waitForSelector('header');
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: process.env.SHOTS + '/light.png', fullPage: true });
  await page.getByText('Xem nền tối').click(); await page.mouse.move(0, 0); await page.waitForTimeout(300);
  await page.screenshot({ path: process.env.SHOTS + '/dark.png' });
}
await browser.close(); await server.close();
console.log(`${ok} khớp, ${bad.length} lệch`); if (bad.length) { console.log(bad.slice(0, 40).join('\n')); process.exitCode = 1; }
