// Select, Multi Select, Dropdown, Table, Pagination, Modal, Checkbox so với Figma (đọc 31/12/2026).
// Figma: Select 162688:1429, Multi Select 162694:102, Dropdown Menu 163328:199, Table 163355:766,
// Pagination Detail 162549:143, Modal 163356:507, Modal Confirm 163356:506
import { preview } from 'vite';
import { chromium } from 'playwright-core';

const PORT = 4180;
const server = await preview({ preview: { port: PORT, host: '127.0.0.1' }, logLevel: 'error' });
const browser = await chromium.launch({ channel: process.env.CHROME_PATH ? undefined : 'chrome', executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
page.setDefaultTimeout(8000);
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text()));
await page.addInitScript(() => addEventListener('DOMContentLoaded', () => {
  const s = document.createElement('style'); s.textContent = '*,*::before,*::after{transition:none!important;animation-duration:0.001s!important}'; document.head.append(s);
}));
const open = async (q) => { await page.goto(`http://127.0.0.1:${PORT}/${q}`); await page.waitForSelector('#root > *'); await page.evaluate(() => document.fonts.ready); };
const read = (loc, pseudo) => loc.first().evaluate((el, ps) => {
  const hex = (c) => { const n = c.match(/[\d.]+/g).map(Number); return n[3] === 0 ? '-' : n.slice(0, 3).map((x) => Math.round(x).toString(16).padStart(2, '0')).join(''); };
  const s = getComputedStyle(el, ps), r = el.getBoundingClientRect();
  return { bg: hex(s.backgroundColor), bd: hex(s.borderTopColor), bb: hex(s.borderBottomColor), tx: hex(s.color), x: r.x, y: r.y, w: r.width, h: r.height, right: r.right, bottom: r.bottom, r: s.borderTopLeftRadius, align: s.textAlign, font: `${s.fontWeight} ${s.fontSize}/${s.lineHeight}`, shadow: s.boxShadow };
}, pseudo);
let ok = 0; const bad = [];
const eq = (what, got, want) => (String(got) === String(want) ? ok++ : bad.push(`${what}: có ${got}, Figma ${want}`));
const near = (what, got, want) => (Math.abs(got - want) <= 1 ? ok++ : bad.push(`${what}: có ${got}, Figma ${want}`));

await open('?spec&mode=light');
const FIELD = { on: 'ffffff cad5e2', hover: 'ffffff 2b7fff', error: 'ffffff e7000b', disabled: 'e2e8f0 e2e8f0' };
for (const f of ['select', 'multi'])
  for (const st of ['on', 'hover', 'error', 'disabled'])
    for (const v of ['empty', 'filled']) {
      const n = `${f} ${st}/${v}`, box = page.locator(`[data-k="${f}|${st === 'hover' ? 'on' : st}|${v}"]`), sel = box.locator('.ant-select-selector');
      if (st === 'hover') await sel.hover(); else await page.mouse.move(0, 0);
      const g = await read(sel);
      eq(n + ' màu', `${g.bg} ${g.bd}`, FIELD[st]); eq(n + ' cao', g.h, 32); eq(n + ' bo góc', g.r, '8px');
      const a = await read(box.locator('.ant-select-arrow')); near(n + ' mũi tên phải', g.right - a.right, 8); near(n + ' mũi tên giữa', a.y - g.y, 8); eq(n + ' màu mũi tên', a.tx, st === 'disabled' ? '90a1b9' : '45556c');
      if (f === 'multi' && v === 'filled') {
        const t1 = await read(box.locator('.wg-tag').nth(0)), t2 = await read(box.locator('.wg-tag').nth(1));
        eq(n + ' tag cao', t1.h, 24); if (st !== 'disabled') near(n + ' tag rộng', t1.w, 79); near(n + ' tag trái', t1.x - g.x, 8); near(n + ' tag cách', t2.x - t1.right, 4); near(n + ' tag trên', t1.y - g.y, 4);
      } else {
        const t = await read(box.locator(v === 'empty' ? '.ant-select-selection-placeholder' : '.ant-select-selection-item'));
        eq(n + ' màu chữ', t.tx, st === 'disabled' ? '90a1b9' : v === 'empty' ? '90a1b9' : '0f172b'); near(n + ' chữ trái', t.x - g.x, 8); near(n + ' chữ giữa', t.y + t.h / 2 - g.y, 16);
        eq(n + ' cỡ chữ', t.font.split('/')[0], '400 13px');
      }
    }

const D = page.locator('[data-k="table|default"]'), B = page.locator('[data-k="table|dashboard"]');
for (const [n, T, head] of [['default', D, 'f1f5f9'], ['dashboard', B, 'ffffff']]) {
  const h = await read(T.locator('thead th').nth(2)), r = await read(T.locator('tbody tr.ant-table-row').first()), c = await read(T.locator('tbody tr.ant-table-row td').nth(2));
  eq(n + ' đầu bảng cao', h.h, 44); eq(n + ' đầu bảng màu', `${h.bg} ${h.bb} ${h.tx}`, `${head} cad5e2 0f172b`); eq(n + ' đầu bảng chữ', h.font, '500 11px/16px');
  eq(n + ' dòng cao', r.h, 48); eq(n + ' dòng màu', `${c.bg} ${c.bb} ${c.tx}`, 'ffffff cad5e2 0f172b'); eq(n + ' dòng chữ', c.font, '400 13px/20px');
  const num = T.locator('tbody tr.ant-table-row').first().locator('td').nth(n === 'default' ? 4 : 3); eq(n + ' số căn phải', (await read(num)).align, 'right');
  await num.hover(); eq(n + ' hover', (await read(num)).bg, 'f1f5f9'); await page.mouse.move(0, 0);
}
const selTd = D.locator('tr.ant-table-row-selected td').nth(1); eq('dòng đã chọn', (await read(selTd)).bg, 'dbeafe');
const c0 = await read(D.locator('tbody tr.ant-table-row td').first()), cb = await read(D.locator('tbody tr.ant-table-row .ant-checkbox-inner').first());
eq('cột chọn rộng', c0.w, 64); near('ô chọn trái', cb.x - c0.x, 24); eq('ô chọn cỡ', `${cb.w}x${cb.h} ${cb.r}`, '16x16 2px'); eq('ô chọn màu', `${cb.bg} ${cb.bd}`, 'ffffff cad5e2');
eq('ô đã chọn màu', (await read(D.locator('tr.ant-table-row-selected .ant-checkbox-inner'))).bg, '155dfc');
const dots = await read(D.locator('tbody tr.ant-table-row td:last-child svg')), row = await read(D.locator('tbody tr.ant-table-row')); near('nút ⋮ cách phải', row.right - dots.right, 32);
const th = D.locator('thead th').nth(2), sort = await read(th.locator('svg')), thr = await read(th); near('icon sắp xếp cách phải', thr.right - sort.right, 8); eq('icon sắp xếp cỡ', sort.w, 16);

for (const [n, off] of [[1, [1, 1, 0, 0]], [2, [0, 0, 0, 0]], [3, [0, 0, 1, 1]]]) {
  const P = page.locator(`[data-k="page|${n}"] .wg-pagination`), g = await read(P); eq(`trang ${n} cao`, g.h, 56);
  for (let i = 0; i < 4; i++) { const b = await read(P.locator('button').nth(i)); eq(`trang ${n} nút ${i}`, `${b.w}x${b.h} ${b.r} ${b.bg} ${b.bd} ${b.tx}`, off[i] ? '32x32 6px e2e8f0 e2e8f0 90a1b9' : '32x32 6px ffffff cad5e2 0f172b'); }
  const s = await read(P.locator('.wg-select')), last = await read(P.locator('button').nth(3)), sel = await read(P.locator('.wg-pagination__selection')), ctl = await read(P.locator('.wg-pagination__controls'));
  eq(`trang ${n} ô số dòng`, `${s.w}x${s.h}`, '56x32'); near(`trang ${n} lề phải`, g.right - last.right, 24); near(`trang ${n} lề trái`, sel.x - g.x, 24); eq(`trang ${n} màu chữ chọn`, sel.tx, '45556c'); near(`trang ${n} cụm số dòng rộng`, (await read(P.locator('.wg-pagination__rows'))).w, 147); near(`trang ${n} cụm nút rộng`, (await read(P.locator('.wg-pagination__nav'))).w, 152);
}

for (const q of ['480', '640', '800', '960', '1200', '1440', 'default', 'danger']) {
  await open(`?spec&mode=light&modal=${q}`);
  const m = page.locator('.ant-modal-content'); await m.waitFor(); await page.waitForTimeout(80);
  const g = await read(m), w = Number(q) || 480, conf = !Number(q), n = 'modal ' + q;
  eq(n + ' cỡ', `${g.w}x${g.h}`, `${w}x${conf ? 138 : 246}`); eq(n + ' khung', `${g.r} ${g.bg} ${g.bd}`, '12px ffffff cad5e2'); eq(n + ' bóng', /10px 15px -3px/.test(g.shadow), true);
  const t = await read(page.locator('.wg-modal__title')), d = await read(page.locator('.wg-modal__desc')), x = await read(page.locator('.ant-modal-close svg'));
  eq(n + ' tiêu đề', `${t.font} ${t.tx}`, '600 18px/24px 0f172b'); near(n + ' tiêu đề vị trí', t.x - g.x, 16); near(n + ' tiêu đề trên', t.y - g.y, 16); eq(n + ' mô tả', `${d.font} ${d.tx}`, '400 13px/20px 45556c'); near(n + ' mô tả trên', d.y - g.y, 42);
  near(n + ' × phải', g.right - x.right, 16); near(n + ' × trên', x.y - g.y, 20);
  const f = page.locator('.ant-modal-footer button'), a = await read(f.nth(0)), b = await read(f.nth(1));
  near(n + ' nút phải', g.right - b.right, 16); near(n + ' nút dưới', g.bottom - b.bottom, 16); near(n + ' nút cách', b.x - a.right, 8); eq(n + ' nút cao', `${a.h} ${b.h}`, '36 36'); eq(n + ' nút màu', `${a.bg} ${a.bd} ${b.bg}`, `- cad5e2 ${q === 'danger' ? 'e7000b' : '155dfc'}`);
}

// Tương tác trên trang xem mẫu
const ex = (f) => page.locator(`[data-example="${f}"] .preview__stage`);
await open('#/select/tim-kiem');
const S = ex('select-search').locator('.wg-select');
await S.click(); const pop = page.locator('.wg-select-popup:visible'); await pop.waitFor(); await page.waitForTimeout(150);
const pg = await read(pop), sg = await read(S), it = await read(pop.locator('.ant-select-item').first());
eq('danh sách khung', `${pg.r} ${pg.bg} ${pg.bd}`, '6px ffffff cad5e2'); near('danh sách cách ô', pg.y - sg.bottom, 4); eq('danh sách dòng', it.h, 34); near('danh sách lề', it.x - pg.x, 4);
eq('dòng đã chọn có dấu', await pop.locator('.ant-select-item-option-selected svg').count(), 1);
await page.keyboard.type('nhac'); eq('tìm không dấu', (await pop.locator('.ant-select-item-option-content').allTextContents()).join(), 'Nhạc phim');
await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); eq('chọn bằng Enter', await S.locator('.ant-select-selection-item').textContent(), 'Nhạc phim');
await open('#/multi-select');
const M = ex('multi-select-demo'); await M.locator('.ant-tag-close-icon').first().click(); eq('bỏ một tag', await M.locator('.wg-tag').count(), 1);
await open('#/table');
const T = ex('table-actions');
eq('trang 1 có 10 dòng', await T.locator('tr.ant-table-row').count(), 10);
await T.getByLabel('Trang sau').click(); eq('trang 2 có 3 dòng', await T.locator('tr.ant-table-row').count(), 3); eq('chữ trang', await T.getByText('Trang 2 trên 2').count(), 1);
await T.locator('thead th', { hasText: 'Lượt xem' }).click(); await T.getByLabel('Trang đầu').click();
eq('ít lượt xem nhất đứng đầu', (await T.locator('tr.ant-table-row').first().textContent()).includes('Violin Mùa Thu'), true);
await T.getByLabel('Xoá Violin Mùa Thu').click(); await page.getByRole('dialog').getByRole('button', { name: 'Xoá' }).click(); await page.waitForTimeout(200);
eq('xoá xong còn 12', await T.getByText('1 trên 12 dòng đã chọn.').count(), 1);
await open('#/text-area'); await page.locator('textarea').first().focus(); eq('viền focus ô nhiều dòng', (await read(page.locator('.wg-textarea'))).bd, '155dfc');

// Đổi hash xong một nhịp thì trang mới dựng lại
const title = async (t) => { await page.waitForFunction((x) => document.querySelector('h1')?.textContent === x, t, { timeout: 2000 }).catch(() => {}); return page.locator('h1').textContent(); };

// Khung trang: tìm, menu, và mọi trang không tràn ngang
await page.keyboard.press('Control+k'); await page.getByRole('dialog').waitFor(); await page.waitForTimeout(150); await page.keyboard.type('bang hien danh sach'); await page.keyboard.press('Enter');
eq('tìm ra trang Table', await title('Table'), 'Table');
const slugs = await page.locator('.side nav a').evaluateAll((a) => a.map((x) => x.getAttribute('href')));
const shots = process.env.SHOTS, shot = (n) => shots && page.screenshot({ path: `${shots}/${n}.png` });
for (const w of [1440, 390]) {
  await page.setViewportSize({ width: w, height: 900 });
  for (const h of slugs) {
    await page.evaluate((x) => { location.hash = x; }, h); await page.waitForFunction((x) => document.querySelector(`.side a[href="${x}"][aria-current]`), h);
    eq(`${h} ở ${w}px không tràn ngang`, await page.evaluate(() => document.documentElement.scrollWidth), w);
    if (['#/gioi-thieu', '#/button', '#/table', '#/mau', '#/input', '#/filter', '#/chart', '#/resource', '#/stepper', '#/kpi-card'].includes(h)) await shot(`${w}-${h.slice(2)}`);
  }
}
await page.getByLabel('Mở danh mục').click(); await page.waitForTimeout(400); await shot('390-menu'); await page.locator('.ant-drawer nav').getByRole('link', { name: 'Modal', exact: true }).click(); eq('menu hẹp mở trang', await title('Modal'), 'Modal');
await page.setViewportSize({ width: 1440, height: 900 }); await page.waitForTimeout(400); await page.getByLabel('Chuyển sang nền tối').click(); await page.waitForTimeout(200); await shot('dark-modal');
await page.locator('.toc a', { hasText: 'Thuộc tính' }).click(); await page.waitForTimeout(200); eq('mục lục cuộn tới nơi', await page.evaluate(() => scrollY > 300), true); await shot('dark-props');

await browser.close(); await server.close();
errors.forEach((e) => bad.push('Lỗi console: ' + e.slice(0, 300)));
console.log(`${ok} khớp, ${bad.length} lệch`); if (bad.length) { console.log(bad.slice(0, 60).join('\n')); process.exitCode = 1; }
