// Trang Giới thiệu, theo page "Welcome & Navigation" (163386:25) trong Figma
import type { ReactNode } from 'react';
import { Download, Pencil, Plus, X } from 'lucide-react';
import {
  Button, Checkbox, colors, IconButton, Input, MultiSelect, Pagination, PasswordInput, SearchInput, Select, Table, Tag, TextArea, typography,
} from '@wavegroup/design-system';
import { channels, columns } from './examples/data';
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
  { title: 'Nền tảng', note: 'Màu, chữ, khoảng cách dùng ở mọi nơi.', slugs: ['mau', 'chu', 'khoang-cach'] },
  { title: 'Atomic', note: 'Mảnh nhỏ nhất, dùng để ghép thành mọi thứ còn lại.', slugs: ['button', 'icon-button', 'checkbox', 'tag', 'input', 'search-input', 'password-input', 'text-area'] },
  { title: 'Molecule', note: 'Ghép từ vài mảnh nhỏ, làm trọn một việc.', slugs: ['select', 'multi-select', 'pagination'] },
  { title: 'Organism', note: 'Cụm lớn, chiếm một vùng của màn hình.', slugs: ['modal', 'table'] },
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
          <span className="cover__badge">Bắt đầu từ đây</span>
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
