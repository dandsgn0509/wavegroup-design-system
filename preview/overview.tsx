// Trang Giới thiệu, theo page "Welcome & Navigation" (163386:25) trong Figma
import type { ReactNode } from 'react';
import { ChartColumn, Disc3, Download, ListMusic, Mic, Pencil, Play, Plus, Radio as RadioIcon, Search, Trash2, X } from 'lucide-react';
import {
  Alert, Breadcrumb, BulkAction, Button, Checkbox, colors, ColumnChart, DatePicker, FilterField, FilterPanel, FilterTier, FormField, IconButton, Input, InputRange, KpiCard, Logo,
  Message, MultiSelect, Notification, Pagination, PasswordInput, Radio, ResourceCard, SearchInput, Segmented, Select, Sidebar, Stepper, Switch, Table, Tabs, Tag, TextArea,
  TimePicker, TooltipData, typography, UploadArea,
} from '@wavegroup/design-system';
import { channels, columns } from './examples/data';
import { menu } from './examples/menu';
import { PAGES } from './pages';
import { Link } from './router';

const I = { size: 16, strokeWidth: 1.5 };
const noop = () => {};

const THUMBS: Record<string, ReactNode> = {
  mau: ['surface-primary-bold-default', 'surface-success-bold-default', 'surface-warning-bold-default', 'surface-danger-bold-default', 'surface-base-inverse']
    .map((c) => <i key={c} className="thumb__color" style={{ background: `var(--wg-${c})` }} />),
  chu: <><b style={{ font: 'var(--wg-font-display-medium)' }}>Aa</b><b style={{ font: 'var(--wg-font-heading-medium)', color: 'var(--wg-text-neutral-secondary)' }}>Aa</b><span style={{ color: 'var(--wg-text-neutral-subtle)' }}>Aa</span></>,
  'khoang-cach': ['small', 'large', 'extra-large', '2x-large'].map((s) => <i key={s} className="thumb__space" style={{ width: `var(--wg-spacing-${s})`, height: `var(--wg-spacing-${s})` }} />),
  button: <><Button size="large">Button</Button><Button size="large" appearance="outline" intent="neutral">Button</Button></>,
  checkbox: <><Checkbox checked>Đã chọn</Checkbox><Checkbox>Chưa chọn</Checkbox></>,
  'icon-button': <><IconButton aria-label="Thêm" icon={<Plus {...I} />} /><IconButton aria-label="Sửa" appearance="soft" icon={<Pencil {...I} />} /><IconButton aria-label="Tải" appearance="outline" intent="neutral" icon={<Download {...I} />} /></>,
  input: <Input placeholder="Nhập tên kênh" />,
  'password-input': <PasswordInput defaultValue="nhacdemo" autoComplete="off" />,
  'search-input': <SearchInput placeholder="Tìm bản nhạc" />,
  tag: (['blue', 'green', 'red'] as const).map((c) => <Tag key={c} color={c} closable>Tag</Tag>),
  'text-area': <TextArea showCount maxLength={200} placeholder="Nhập mô tả bản nhạc" />,
  'multi-select': <MultiSelect options={['Lofi', 'Đàn tranh'].map((v) => ({ value: v, label: v }))} defaultValue={['Lofi', 'Đàn tranh']} />,
  pagination: <div className="thumb__zoom" style={{ zoom: 0.5 }}><Pagination current={1} pageSize={10} total={240} onChange={noop} /></div>,
  select: <Select options={[{ value: 'lofi', label: 'Lofi' }]} placeholder="Chọn thể loại" />,
  logo: <Logo />,
  icon: [Play, Mic, Disc3, ListMusic, Search].map((Icon, i) => <Icon key={i} {...I} />),
  radio: <><Radio checked>Đăng ngay</Radio><Radio checked={false}>Hẹn giờ</Radio></>,
  switch: <><Switch aria-label="Bật" checked /><Switch aria-label="Tắt" checked={false} /></>,
  tab: <Tabs items={[{ key: 'a', label: 'Album', count: 8 }, { key: 'b', label: 'Playlist', count: 24 }]} />,
  tooltip: <div className="wg-tooltip-static"><TooltipData title="19/11/2026" total={{ label: 'Tổng', value: '21' }} rows={[{ label: 'Lofi', value: '14', color: 'var(--wg-data-visualization-categorical-01)' }, { label: 'Jazz', value: '7', color: 'var(--wg-data-visualization-categorical-02)' }]} /></div>,
  'input-range': <div style={{ width: '100%' }}><InputRange defaultValue={[1000, 50000]} /></div>,
  'form-field': <FormField label="Tên album" required helper="Tối đa 60 ký tự."><Input placeholder="Nhập tên album" /></FormField>,
  alert: <Alert intent="warning" title="Bản nhạc chưa có bìa" description="Thêm bìa trước khi phát hành." />,
  breadcrumb: <Breadcrumb items={[{ label: 'Kho nhạc', onClick: noop }, { label: 'Album' }]} />,
  'date-picker': <DatePicker aria-label="Ngày" />,
  'time-picker': <TimePicker aria-label="Giờ" />,
  'dropdown-menu': (
    <div className="thumb__menu">
      <span><Pencil {...I} />Sửa bản nhạc</span><span><Download {...I} />Tải xuống</span><hr /><span className="is-danger"><Trash2 {...I} />Xoá</span>
    </div>
  ),
  message: <Message intent="success">Đã thêm vào playlist</Message>,
  notification: <div style={{ zoom: 0.65 }}><Notification intent="success" title="Đã render xong 12 video" description="Sẵn sàng để đăng." action={{ label: 'Xem video', onClick: noop }} /></div>,
  segmented: <Segmented options={['Ngày', 'Tuần', 'Tháng'].map((v) => ({ value: v, label: v }))} />,
  stepper: <div style={{ zoom: 0.65, width: 320, flex: 'none' }}><Stepper current={1} items={[{ title: 'Chọn nhạc' }, { title: 'Phát hành' }]} /></div>,
  upload: <div style={{ zoom: 0.6 }}><UploadArea onFiles={noop} hint="Nhận MP3, WAV, tối đa 50 MB mỗi tệp." /></div>,
  'bulk-action': <div style={{ zoom: 0.65 }}><BulkAction inline count={3} unit="kênh" onClear={noop}><Button appearance="soft">Chia sẻ</Button><Button appearance="soft" intent="danger">Xoá</Button></BulkAction></div>,
  drawer: <div className="thumb__screen"><div className="is-side"><b /><i /><i /></div></div>,
  filter: (
    <div className="thumb__top" style={{ zoom: 0.5, width: 416, background: 'var(--wg-surface-base-default)' }}>
      <FilterPanel open layout="modal" dirty onCollapse={noop} onApply={noop} onReset={noop}>
        <FilterTier title="Kênh" count={2}><FilterField label="Trạng thái"><Select options={[]} placeholder="Tất cả" /></FilterField><FilterField label="Lượt xem"><InputRange /></FilterField></FilterTier>
      </FilterPanel>
    </div>
  ),
  'modal-drill-down': <div className="thumb__screen"><div className="is-modal is-split"><p><b /><i /><i /><i /></p><p><b /><i /><i /><i /></p></div></div>,
  'modal-picker': <div className="thumb__screen"><div className="is-modal is-split"><p><Checkbox checked /><Checkbox checked /><Checkbox /></p><p><b /><i /><i /><i /></p></div></div>,
  resource: <div className="thumb__top" style={{ zoom: 0.65, width: 260 }}><ResourceCard type="music" name="mua-ben-hien" meta="WAV · 92 BPM · 24 MB" usage={12} duration={222} /></div>,
  sidebar: <div className="thumb__top" style={{ zoom: 0.6, height: 480 }}><Sidebar items={menu} selectedKey="channels" user={{ name: 'Minh Anh' }} /></div>,
  'kpi-card': <KpiCard label="Bản nhạc đã phát hành" value="1.073" meta="Tăng 26 so với tháng trước" />,
  chart: <div style={{ width: '100%' }}><ColumnChart height={110} data={[['T9', 5], ['T10', 9], ['T11', 7], ['T12', 14]].map(([label, n]) => ({ label: String(label), values: [Number(n)] }))} series={[{ label: 'Album' }]} /></div>,
  layout: (
    <div className="thumb__shell"><p><ChartColumn {...I} /><RadioIcon {...I} /><ListMusic {...I} /></p><div><b /><i /><i /><i /></div></div>
  ),
  modal: (
    <div className="thumb__modal">
      <strong>Xác nhận thao tác?</strong><X {...I} />
      <p>Nói rõ điều gì sẽ xảy ra.</p>
      <div><Button size="small" appearance="outline" intent="neutral">Huỷ</Button><Button size="small">Xác nhận</Button></div>
    </div>
  ),
  table: <div className="thumb__table" style={{ zoom: 0.7 }}><Table rowKey="id" pagination={false} rowSelection={{ selectedRowKeys: ['KENH-002'] }} dataSource={channels.slice(0, 5)} columns={columns} /></div>,
};

const BLOCKS = [
  { title: 'Nền tảng', note: 'Màu, chữ, khoảng cách dùng ở mọi nơi.', slugs: ['mau', 'chu', 'khoang-cach', 'icon', 'logo'] },
  { title: 'Atomic', note: 'Mảnh nhỏ nhất, dùng để ghép thành mọi thứ còn lại.', slugs: ['button', 'icon-button', 'checkbox', 'tag', 'input', 'search-input', 'password-input', 'text-area', 'input-range', 'form-field', 'radio', 'switch', 'tab', 'tooltip'] },
  { title: 'Molecule', note: 'Ghép từ vài mảnh nhỏ, làm trọn một việc.', slugs: ['select', 'multi-select', 'dropdown-menu', 'date-picker', 'time-picker', 'segmented', 'breadcrumb', 'pagination', 'stepper', 'upload', 'alert', 'message', 'notification'] },
  { title: 'Organism', note: 'Cụm lớn, chiếm một vùng của màn hình.', slugs: ['table', 'filter', 'bulk-action', 'modal', 'modal-drill-down', 'modal-picker', 'drawer', 'sidebar', 'resource', 'kpi-card', 'chart'] },
  { title: 'Template', note: 'Khung màn hình hoàn chỉnh.', slugs: ['layout'] },
];

export function Overview() {
  const facts = [
    ['Component', PAGES.filter((p) => p.demo).length],
    ['Màu theo vai trò', Object.keys(colors.light).length],
    ['Kiểu chữ', Object.keys(typography).length],
    ['Cập nhật', __BUILD_DATE__],
  ];
  return (
    <>
      <div className="cover">
        <div>
          <h1>Design System Wavegroup</h1>
          <p>Thư viện giao diện dùng chung cho mọi sản phẩm WG. Bấm tên component bên dưới để mở trang của nó.</p>
        </div>
        <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
      {BLOCKS.map((b, i) => (
        <section key={b.title} className="block">
          <h2><code>{String(i + 1).padStart(2, '0')}</code>{b.title}</h2>
          <p>{b.note}</p>
          <div className="cards">
            {b.slugs.map((slug) => {
              const page = PAGES.find((p) => p.slug === slug)!;
              return (
                <div key={slug} className="card">
                  {/* Hình minh hoạ, không bấm được và không đọc lên */}
                  <div className="thumb" aria-hidden ref={(el) => { if (el) el.inert = true; }}>{THUMBS[slug]}</div>
                  <div className="card__text">
                    <h3><Link to={slug}>{page.title}</Link></h3>
                    <p>{page.desc}</p>
                    <span aria-hidden>Mở trang →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
