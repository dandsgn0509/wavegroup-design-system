// Các component còn lại so với Figma (đọc 31/12/2026), đo ngay trên trang ví dụ, và thử thao tác thật.
import { preview } from 'vite';
import { chromium } from 'playwright-core';

const PORT = 4181;
const server = await preview({ preview: { port: PORT, host: '127.0.0.1' }, logLevel: 'error' });
const browser = await chromium.launch({ channel: process.env.CHROME_PATH ? undefined : 'chrome', executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
page.setDefaultTimeout(4000);
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text()));
await page.addInitScript(() => addEventListener('DOMContentLoaded', () => {
  const s = document.createElement('style'); s.textContent = '*,*::before,*::after{transition:none!important;animation-duration:0.001s!important}'; document.head.append(s);
}));
const read = (loc) => loc.first().evaluate((el) => {
  const hex = (c) => { const n = c.match(/[\d.]+/g).map(Number); return n[3] === 0 ? '-' : n.slice(0, 3).map((x) => Math.round(x).toString(16).padStart(2, '0')).join(''); };
  const s = getComputedStyle(el), r = el.getBoundingClientRect();
  return { bg: hex(s.backgroundColor), bd: hex(s.borderTopColor), tx: hex(s.color), x: r.x, y: r.y, w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, right: r.right, bottom: r.bottom, r: s.borderTopLeftRadius, font: `${s.fontWeight} ${s.fontSize}/${s.lineHeight}`, style: s.borderTopStyle };
});
let ok = 0; const bad = [];
const eq = (what, got, want) => (String(got) === String(want) ? ok++ : bad.push(`${what}: có ${got}, cần ${want}`));
const near = (what, got, want) => (Math.abs(got - want) <= 1 ? ok++ : bad.push(`${what}: có ${got}, cần ${want}`));
const ex = (f) => page.locator(`[data-example="${f}"] .preview__stage`);
const shots = process.env.SHOTS, shot = (n) => shots && page.screenshot({ path: `${shots}/${n}.png` });
const wait = (ms = 120) => page.waitForTimeout(ms);
/** Mỗi trang một khối, khối này hỏng thì các khối sau vẫn chạy */
const on = async (slug, run) => {
  await page.goto('about:blank'); await page.goto(`http://127.0.0.1:${PORT}/#/${slug}`); await page.waitForSelector('.doc'); await page.evaluate(() => document.fonts.ready);
  await run().catch((e) => bad.push(`${slug}: ${e.message.split('\n').slice(0, 3).join(' ')}`));
};
const size = (g) => `${g.w}x${g.h}`;

await on('radio', async () => {
  const c = ex('radio-demo'), i = await read(c.locator('.ant-radio-inner')); eq('radio cỡ', size(i), '16x16'); eq('radio viền chọn', i.bd, '155dfc');
  await c.getByText('Lưu nháp').click(); eq('radio chọn một', await c.locator('.ant-radio-checked').count(), 1); eq('radio đúng mục', await c.locator('.ant-radio-wrapper-checked').textContent(), 'Lưu nháp');
});
await on('switch', async () => {
  const s = ex('switch-state').locator('.ant-switch'), want = ['cad5e2', '155dfc', null, 'bedbff'];
  for (let n = 0; n < 4; n++) { const g = await read(s.nth(n)); eq(`switch ${n} cỡ`, size(g), '44x22'); if (want[n]) eq(`switch ${n} màu`, g.bg, want[n]); }
  eq('switch núm', size(await read(s.nth(0).locator('.ant-switch-handle'))), '18x18');
  await ex('switch-demo').getByText('Tự tạo').click(); eq('bấm nhãn thì gạt', await ex('switch-demo').getByRole('switch').getAttribute('aria-checked'), 'false');
});
await on('tab', async () => {
  const t = ex('tab-demo'), a = await read(t.getByRole('tab').nth(0)), nav = await read(t.locator('.ant-tabs-nav')), ink = await read(t.locator('.ant-tabs-ink-bar')), t1 = await read(t.locator('.ant-tabs-tab').nth(0)), t2 = await read(t.locator('.ant-tabs-tab').nth(1));
  near('tab cao', nav.h, 56); near('tab cách', t2.x - t1.right, 24); eq('tab gạch chân', `${ink.h} ${ink.bg}`, '3 155dfc'); eq('tab chữ', `${a.font} ${a.tx}`, '500 13px/18px 155dfc');
  await t.getByText('Playlist (12)').click(); eq('đổi tab', await t.getByText('12 playlist.').isVisible(), true);
  const b = ex('tab-extra').getByRole('tab').first(), ic = await read(b.locator('svg')), bx = await read(b); near('icon tab giữa dòng', ic.y + 8, bx.y + bx.h / 2);
});
await on('tooltip', async () => {
  await ex('tooltip-demo').getByRole('button').hover(); let t = page.locator('.wg-tooltip:visible .ant-tooltip-inner'); await t.waitFor(); await wait(200);
  let g = await read(t); eq('tooltip', `${g.r} ${g.bg} ${g.bd}`, '8px ffffff cad5e2'); eq('tooltip rộng tối đa 300', g.w <= 300, true);
  await page.mouse.move(0, 0); await wait(300); await ex('tooltip-data').getByRole('button').hover(); t = page.locator('.wg-tooltip:visible .ant-tooltip-inner', { hasText: 'Theo thể loại' }); await t.waitFor(); await wait(200);
  near('tooltip số liệu rộng', (await read(t)).w, 280); await shot('tooltip');
});
await on('segmented', async () => {
  for (const [f, n, h, it, r] of [['segmented-size', 0, 28, 24, '6px'], ['segmented-size', 1, 32, 28, '6px'], ['segmented-appearance', 1, 32, 30, null]]) {
    const s = ex(f).locator('.wg-segmented').nth(n), g = await read(s), i = await read(s.locator('.ant-segmented-item')); eq(`segmented ${f} ${n}`, `${g.h} ${g.r} ${i.h}`, `${h} 8px ${it}`); if (r) eq('segmented bo mục', i.r, r);
  }
  const s = ex('segmented-appearance').locator('.wg-segmented'); await s.nth(1).getByText('Livestream').click(); await wait();
  eq('hai cụm đổi theo nhau', await s.nth(0).locator('.ant-segmented-item:has(input:checked)').textContent(), 'Livestream'); const sel = await read(s.nth(1).locator('.ant-segmented-item:has(input:checked)')); eq('segmented outline màu', `${sel.bg} ${sel.tx}`, 'eff6ff 155dfc');
});
await on('breadcrumb', async () => {
  near('breadcrumb cao', (await read(ex('breadcrumb-demo').locator('.wg-breadcrumb'))).h, 24);
  await ex('breadcrumb-long').getByRole('button', { name: /cấp|\.\.\./ }).last().click(); await page.locator('.wg-menu:visible').getByText('Mùa mưa 2026').waitFor(); ok++; await shot('breadcrumb');
});
await on('dropdown-menu', async () => {
  await ex('dropdown-menu-demo').getByLabel('Thao tác').click(); const m = page.locator('.wg-menu:visible .ant-dropdown-menu'); await m.waitFor(); await wait();
  const g = await read(m), i = await read(m.getByRole('menuitem')); near('menu rộng', g.w, 224); eq('menu khung', `${g.r} ${i.h}`, '6px 32'); eq('menu xoá đỏ', (await read(m.getByRole('menuitem').last())).tx, 'e7000b');
  await page.keyboard.press('Escape'); await wait(); await ex('dropdown-menu-group').getByRole('button').click(); await page.getByRole('menuitem', { name: 'Playlist' }).hover(); await page.getByText('Nhạc đêm khuya').waitFor(); ok++; await wait(); await shot('dropdown');
});
// Bỏ qua hai lịch mở sẵn trong ví dụ
const pop = () => page.locator('body > div > .wg-picker-popup:visible, body > .wg-picker-popup:visible');
await on('date-picker', async () => {
  const f = await read(ex('date-picker-demo').locator('.wg-picker')); eq('ô ngày', `${f.h} ${f.r} ${f.bd}`, '32 8px cad5e2');
  await ex('date-picker-demo').locator('input').click(); await pop().waitFor(); await wait();
  let g = await read(pop().locator('.ant-picker-panel-container')); near('bảng ngày rộng', g.w, 250); near('bảng ngày cao', g.h, 280); eq('bảng ngày khung', `${g.r} ${g.bg}`, '12px ffffff'); await shot('date');
  const d = await read(pop().locator('.ant-picker-cell-in-view .ant-picker-cell-inner')); eq('ô ngày cỡ', `${size(d)} ${d.r}`, '32x32 6px'); eq('tuần bắt đầu thứ hai', await pop().locator('thead th').first().textContent(), 'T2');
  await pop().locator('.ant-picker-cell-in-view').nth(14).click(); await wait(300); eq('chọn ngày', (await ex('date-picker-demo').locator('input').inputValue()).slice(0, 3), '15/');
  const r = ex('date-picker-quick').locator('input'); await r.first().click(); await pop().waitFor(); await wait(); g = await read(pop().locator('.ant-picker-panel-container')); near('bảng khoảng rộng', g.w, 643); near('bảng khoảng cao', g.h, 280); near('bảng khoảng cách ô', g.y - (await read(ex('date-picker-quick').locator('.wg-picker'))).bottom, 4); await shot('range');
  const q = pop().locator('.ant-picker-presets li'); eq('mục chọn nhanh được tô', await q.filter({ has: page.locator('.is-picked') }).textContent(), '7 ngày trước'); eq('màu mục chọn nhanh', `${(await read(q.nth(1))).bg} ${(await read(q.nth(1))).tx}`, 'eff6ff 155dfc');
  await q.nth(2).click(); await wait(300); await r.first().click(); await wait(300); eq('đổi mục chọn nhanh', await q.filter({ has: page.locator('.is-picked') }).textContent(), '30 ngày trước'); await page.keyboard.press('Escape'); await wait();
  await ex('date-picker-type').getByLabel('Tháng').click(); await pop().waitFor(); await wait(); g = await read(pop().locator('.ant-picker-panel-container')); near('bảng tháng rộng', g.w, 250); near('bảng tháng cao', g.h, 258); eq('chữ ô tháng', (await pop().locator('.ant-picker-cell-inner').allTextContents()).join(), 'T1,T2,T3,T4,T5,T6,T7,T8,T9,T10,T11,T12'); await shot('month');
});
await on('date-picker', async () => { await wait(400); for (const n of [0, 1]) { const b = ex('date-picker-panel').locator('.pinned-panel').nth(n), i = await read(b.locator('.wg-picker')), c = await read(b.locator('.ant-picker-panel-container')); near(`lịch mở sẵn ${n} nằm dưới ô`, c.y - i.bottom, 4); } });
await on('time-picker', async () => {
  await ex('time-picker-demo').locator('input').click(); await pop().waitFor(); await wait(); const g = await read(pop().locator('.ant-picker-panel-container')); near('bảng giờ rộng', g.w, 179); near('bảng giờ cao', g.h, 256);
  eq('ô giờ', size(await read(pop().locator('.ant-picker-time-panel-cell-inner'))), '64x32'); await shot('time');
  await pop().locator('.ant-picker-time-panel-column').nth(0).getByText('08', { exact: true }).click(); await wait(300); const m30 = pop().locator('.ant-picker-time-panel-column').nth(1).getByText('30', { exact: true }); await m30.scrollIntoViewIfNeeded(); await wait(400); await m30.click(); await wait(300); await page.keyboard.press('Enter'); await wait(); eq('chọn giờ', await ex('time-picker-demo').locator('input').inputValue(), '08:30');
});
await on('input-range', async () => {
  const f = ex('input-range-demo').locator('.wg-input-range__field'), a = await read(f.nth(0)), b = await read(f.nth(1)); eq('khoảng số cao', a.h, 32); near('khoảng số cách', b.x - a.right, 20);
  await ex('input-range-demo').locator('input').first().fill('90000'); await page.keyboard.press('Tab'); await wait(); eq('từ lớn hơn đến thì đỏ', (await read(f.nth(0))).bd, 'e7000b');
});
await on('form-field', async () => {
  const c = ex('form-field-demo'), l = await read(c.locator('label')), i = await read(c.locator('.wg-input')), h = await read(c.locator('.wg-field__helper')); near('nhãn cách ô', i.y - l.bottom, 6); near('gợi ý cách ô', h.y - i.bottom, 4);
  await c.locator('label').click(); eq('bấm nhãn vào ô', await page.evaluate(() => document.activeElement.tagName), 'INPUT');
  const e = ex('form-field-error'); eq('có hai lỗi', await e.getByRole('alert').count(), 2); await e.locator('input').first().fill('Mưa'); eq('nhập xong hết lỗi', await e.getByRole('alert').count(), 1);
});
await on('alert', async () => {
  const a = ex('alert-intent').locator('.wg-alert'); const g = await read(a.nth(1)); near('alert cao', g.h, 68); eq('alert bo góc', g.r, '8px'); await ex('alert-intent').getByLabel('Đóng').click(); eq('đóng alert', await a.count(), 3);
});
await on('message', async () => {
  await ex('message-demo').getByRole('button').click(); const m = page.locator('.wg-message'); await m.first().waitFor(); await wait(); near('message cao', (await read(m)).h, 40); await shot('message');
  await ex('message-intent').getByRole('button', { name: 'Đang chạy' }).click(); await page.locator('.wg-message', { hasText: 'Đã tải lên' }).waitFor(); await wait(400); eq('tải xong thì đóng loading', await page.locator('.wg-message', { hasText: 'Đang tải' }).count(), 0);
});
await on('notification', async () => {
  await ex('notification-demo').getByRole('button').click(); const n = page.locator('.ant-notification .wg-notification'); await n.waitFor(); await wait(); const g = await read(n); near('notification rộng', g.w, 384); near('notification cao', g.h, 126); eq('bóng notification bật lên', await page.locator('.ant-notification-notice-wrapper').first().evaluate((el) => `${getComputedStyle(el).boxShadow} ${getComputedStyle(el).overflow}`), 'rgba(0, 0, 0, 0.1) 0px 2px 4px -2px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px visible'); eq('ở góc phải', 1600 - g.right <= 24 && g.y <= 80, true); await shot('notification');
  await n.getByLabel('Đóng').click(); await n.waitFor({ state: 'detached' }); ok++;
});
await on('stepper', async () => {
  near('stepper vòng tròn', (await read(ex('stepper-demo').locator('li, .wg-stepper > *').first().locator('i, span').first())).w, 36); const s = ex('stepper-demo'); await s.getByText('Tiếp tục').click(); await s.getByText('Tiếp tục').click(); eq('hết bước thì khóa nút', await s.getByRole('button', { name: 'Tiếp tục' }).isDisabled(), true);
  const r = await read(ex('stepper-run').locator('.wg-run > *').first()); near('bước lệnh cao', r.h, 32);
});
await on('upload', async () => {
  const u = ex('upload-demo'), g = await read(u.locator('.wg-upload')); near('vùng tải cao', g.h, 220); eq('vùng tải viền', `${g.r} ${g.style} ${g.bd}`, '12px dashed 155dfc');
  await u.locator('input[type=file]').setInputFiles([{ name: 'mua.mp3', mimeType: 'audio/mpeg', buffer: Buffer.alloc(2048) }, { name: 'bia.psd', mimeType: 'image/x-psd', buffer: Buffer.alloc(10) }]);
  await u.locator('.wg-upload-item').waitFor(); eq('chỉ nhận file đúng loại', await u.locator('.wg-upload-item').count(), 1); eq('báo file sai', await u.getByText('bia.psd').count(), 1); near('dòng file cao', (await read(u.locator('.wg-upload-item'))).h, 38); await shot('upload');
});
await on('bulk-action', async () => {
  const c = ex('bulk-action-demo'), b = c.locator('.wg-bulk'), g = await read(b); near('bulk cao', g.h, 66); eq('bulk bo góc', g.r, '12px'); await c.locator('tr.ant-table-row .ant-checkbox').first().click(); eq('đếm lại', await b.getByText('3 kênh').count(), 1);
  await b.getByLabel('Bỏ chọn tất cả').click(); eq('bỏ chọn thì ẩn', await b.count(), 0);
});
await on('drawer', async () => {
  await ex('drawer-demo').getByRole('button').click(); const d = page.locator('.ant-drawer-content-wrapper:visible'); await d.waitFor(); await wait(400); const g = await read(d); eq('drawer', `${g.w} ${g.right} ${g.h}`, '480 1600 1000'); await shot('drawer');
  await page.getByRole('dialog').getByRole('button', { name: 'Lưu' }).click(); await d.waitFor({ state: 'hidden' }); ok++;
});
await on('filter', async () => {
  const c = ex('filter-demo'), apply = c.getByRole('button', { name: 'Áp dụng' }); eq('chưa đổi thì khóa Áp dụng', await apply.isDisabled(), true); near('ô lọc cao', (await read(c.locator('.wg-filter__field'))).h, 58);
  await c.getByRole('combobox', { name: 'Trạng thái' }).click({ force: true }); await page.locator('.wg-select-popup:visible').locator('.ant-select-item', { hasText: 'Tạm dừng' }).click(); await page.keyboard.press('Escape');
  await c.locator('.wg-input-range input').first().fill('1000'); await page.keyboard.press('Tab'); await c.getByText('Dán danh sách').click();
  eq('chưa áp dụng thì chưa có chip', await c.locator('.wg-filter-summary').count(), 0); await wait(300); await shot('filter'); await apply.click(); const s = c.locator('.wg-filter-summary'); await s.waitFor(); near('dòng tóm tắt cao', (await read(s)).h, 49); eq('chip lượt xem', await s.getByText('Lượt xem: 1.000 - ...').count(), 1);
  await s.getByLabel(/Bỏ lọc Trạng thái/).click(); eq('bỏ một chip', await s.getByText('Trạng thái:').count(), 0); await shot('filter-applied');
  await s.getByText('Xóa tất cả').click(); eq('xóa hết', await s.count(), 0);
});
await on('modal-drill-down', async () => {
  await ex('modal-drilldown-demo').getByRole('button').click(); const m = page.locator('.ant-modal-content'); await m.waitFor(); await wait(300); const g = await read(m); eq('drill-down rộng', g.w, 1440); eq('drill-down khung bảng cao', (await read(m.locator('.wg-drill'))).h, 722); eq('drill-down không có lọc ngày', await m.locator('.wg-picker').count(), 0); await shot('drill');
  await m.getByText('Nhạc ngủ').click(); await m.getByText('Kênh (4)').waitFor(); ok++; const f = m.getByPlaceholder('Tìm kênh'); await f.fill('xyz'); await m.getByText('Kênh (0)').waitFor(); ok++; await f.fill('');
  const sb = await read(m.locator('.wg-input').nth(1)), fb = await read(m.getByRole('button', { name: 'Bộ lọc' })), cb = await read(m.getByRole('button', { name: 'Sao chép tất cả' })); near('Bộ lọc cạnh ô tìm', fb.x - sb.right, 8); near('Sao chép cạnh Bộ lọc', cb.x - fb.right, 8); near('Sao chép rộng', cb.w, 133);
  await m.getByRole('button', { name: 'Bộ lọc' }).click(); await m.locator('.wg-input-range input').first().fill('700000'); await page.keyboard.press('Tab'); await wait(); await shot('drill-filter'); eq('chưa Áp dụng thì chưa lọc', await m.getByText('Kênh (4)').count(), 1);
  await m.getByRole('button', { name: 'Áp dụng' }).click(); await m.getByText('Kênh (2)').waitFor(); ok++; await shot('drill-applied');
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']); await m.getByRole('button', { name: 'Sao chép tất cả' }).click(); await page.locator('.wg-message', { hasText: 'Đã sao chép 2 kênh' }).waitFor(); eq('nội dung sao chép', (await page.evaluate(() => navigator.clipboard.readText())).split('\n').length, 2);
  await page.keyboard.press('Escape'); await wait(300); eq('Esc đóng', await m.isVisible(), false);
});
await on('modal-picker', async () => {
  await ex('modal-picker-demo').getByRole('button').click(); const m = page.locator('.ant-modal-content'); await m.waitFor(); await wait(300); near('picker rộng', (await read(m)).w, 960);
  await m.locator('tr.ant-table-row .ant-checkbox').nth(1).click(); await m.locator('tr.ant-table-row .ant-checkbox').nth(2).click(); await wait(); await shot('picker'); await m.locator('.wg-close, [aria-label^="Bỏ "]').first().click(); await wait();
  await m.getByRole('button').filter({ hasText: /Xác nhận|Chọn|Lưu/ }).last().click(); await wait(400); eq('giữ hai mục', await ex('modal-picker-demo').getByRole('button').textContent(), 'Chọn kênh (2)');
});
await on('resource', async () => {
  near('ảnh tài nguyên cao', (await read(ex('resource-demo').locator('.wg-res__thumb'))).h, 150); const m = ex('resource-music'); near('dòng nhạc cao', (await read(m.locator('.wg-music'))).h, 38);
  await m.getByLabel(/^Phát|^Nghe/).first().click(); await wait(400); eq('phát nhạc', await m.getByLabel(/^Dừng/).count(), 1); await m.getByLabel(/^Phát|^Nghe/).first().click(); await wait(300); eq('chỉ phát một bài', await m.getByLabel(/^Dừng/).count(), 1);
  const v = ex('resource-video'); await v.getByLabel('Phát', { exact: true }).click(); await wait(700); eq('video chạy', await v.locator('video').evaluate((x) => x.currentTime > 0.2 && x.videoWidth > 0), true); await shot('video');
  await ex('resource-tile').locator('.wg-tile').first().hover(); await wait(); await ex('resource-tile').scrollIntoViewIfNeeded(); await shot('tile');
});
await on('sidebar', async () => {
  const s = ex('sidebar-demo'), i = await read(s.locator('.wg-sidebar__item')); near('sidebar rộng', (await read(s.locator('.wg-sidebar'))).w, 240); eq('mục menu', `${i.h} ${i.r}`, '32 8px'); await s.getByText('Kho nhạc').click(); await s.getByText('Playlist').click(); eq('chỉ một mục được chọn', await s.locator('[aria-current=page]').allTextContents(), 'Playlist');
});
await on('kpi-card', async () => { const g = await read(ex('kpi-card-demo').locator('.wg-kpi')); near('kpi cao', g.h, 120); eq('kpi khung', `${g.r} ${g.bg}`, '12px ffffff'); });
await on('chart', async () => {
  const c = ex('chart-demo'), g = await read(c.locator('.wg-chart-card')); eq('card biểu đồ bo góc', g.r, '12px'); await c.locator('.wg-plot__area').hover({ position: { x: 300, y: 100 } }); await c.locator('.wg-plot__tip').waitFor(); ok++; await shot('chart-tip');
  await page.mouse.move(0, 0); await c.locator('.wg-plot__area').focus(); await page.keyboard.press('ArrowRight'); eq('xem số bằng bàn phím', await c.locator('.wg-plot__tip').isVisible(), true);
  eq('cột hai phía có bề rộng', (await read(ex('chart-diverging').locator('.is-left i'))).w > 100, true);
});
await on('icon', async () => { await page.getByLabel('Tìm icon').fill('list music'); eq('tìm icon', await page.locator('.icons button').first().getAttribute('title'), 'ListMusic'); });
await on('layout', async () => {
  const c = ex('layout-demo');
  for (const w of [1920, 1440, 390]) {
    await page.setViewportSize({ width: w, height: 1000 }); await wait(200); const box = await read(c), row = await read(c.locator('.wg-toolbar').getByRole('button', { name: 'Tạo kênh' })), tag = await read(c.locator('tr.ant-table-row .wg-tag'));
    eq(`màn mẫu thấy trọn ở ${w}`, row.right <= box.right && tag.right <= box.right, true); if (w === 1920) near('thanh công cụ cao', (await read(c.locator('.wg-toolbar'))).h, 48); await shot(`layout-${w}`);
  }
});

// Mọi trang tài liệu cùng lề trái và cùng bề rộng (Giới thiệu là trang bìa, chỉ cùng lề trái)
await page.setViewportSize({ width: 1534, height: 800 }); const frames = {};
for (const href of await page.locator('.side nav a').evaluateAll((a) => a.map((x) => x.getAttribute('href')))) {
  await page.evaluate((h) => { location.hash = h; }, href); await wait(60); const d = await read(page.locator('.doc')); (frames[href === '#/gioi-thieu' ? d.x : `${d.x} ${d.w}`] ??= []).push(href);
}
eq('khung các trang', Object.keys(frames).join(' | '), '272 | 272 1006');

await browser.close(); await server.close();
errors.forEach((e) => bad.push('Lỗi console: ' + e.slice(0, 300)));
console.log(`${ok} khớp, ${bad.length} lệch`); if (bad.length) { console.log(bad.slice(0, 60).join('\n')); process.exitCode = 1; }
