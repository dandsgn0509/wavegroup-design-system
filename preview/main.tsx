import { useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Download, Moon, MoreVertical, Music, Pencil, Plus, Sun, Trash2 } from 'lucide-react';
import {
  AddTag, Button, Checkbox, ConfirmModal, IconButton, Input, Modal, MultiSelect, Pagination, PasswordInput, SearchInput,
  Select, Table, Tag, TAG_COLORS, TextArea, WgProvider,
  colors, palette, scale, typography, type ButtonAppearance, type ButtonIntent, type ButtonSize, type ModalSize, type TableColumn, type TagColor, type WgMode,
} from '../src';
import '../src/styles.css';
import './preview.css';

const I = { size: 16, strokeWidth: 1.5 };
const APPEARANCES: ButtonAppearance[] = ['solid', 'soft', 'outline', 'ghost', 'link'];
const INTENTS: ButtonIntent[] = ['brand', 'neutral', 'danger'];
const SIZES: ButtonSize[] = ['large', 'medium', 'small'];
const kebab = (s: string) => s.toLowerCase().replace(/[\s/]+/g, '-');
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

function Section({ id, title, note, children }: { id: string; title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {note && <p className="note">{note}</p>}
      {children}
    </section>
  );
}
const Sub = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="sub"><h3>{title}</h3>{children}</div>
);
const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="field"><span>{label}</span>{children}</label>
);

function Colors({ mode }: { mode: WgMode }) {
  const groups: Record<string, string[]> = {};
  for (const name of Object.keys(colors.light)) {
    const [a, b] = name.split('/');
    (groups[a === 'Data Visualization' || a === 'Overlay' ? a : `${a} / ${b}`] ??= []).push(name);
  }
  return (
    <>
      {Object.entries(groups).map(([g, names]) => (
        <Sub key={g} title={g}>
          <div className="swatches">
            {names.map((n) => (
              <div key={n} className="swatch">
                <i style={{ background: `var(--wg-${kebab(n)})` }} />
                <span>{n.split('/').slice(g.includes(' / ') ? 2 : 1).join(' / ')}</span>
                <code>{colors[mode][n as keyof typeof colors.light]}</code>
              </div>
            ))}
          </div>
        </Sub>
      ))}
      <Sub title="Dải màu gốc">
        <div className="palette">
          {Object.entries(palette).map(([p, steps]) => (
            <div key={p}><span>{p}</span>{Object.entries(steps).map(([s, v]) => <i key={s} title={`${p}/${s} ${v}`} style={{ background: v }} />)}</div>
          ))}
        </div>
      </Sub>
    </>
  );
}

const GENRES = ['Eurodance', 'Deep House', 'Old Radio Swing', 'Cozy Night Radio', 'Neon Disco Club', 'Lofi', 'Nhạc phim', 'Đàn tranh'].map((x) => ({ value: x, label: x }));
type Channel = { id: string; name: string; genre: string; owner: string; videos: number; views: number; status: string };
const STATUS: Record<string, TagColor> = { 'Đang hoạt động': 'green', 'Tạm dừng': 'orange', 'Đã khóa': 'red' };
const CHANNELS: Channel[] = ['Jazz Cafe', 'Lofi Night', 'Piano Sleep', 'Rain Sounds', 'Deep Italiano', 'Christmas Memory Lane', 'Vintage Café Jazz', 'Neon Disco Club', 'Acoustic Sáng Chủ Nhật', 'Bolero Đêm Khuya', 'Synthwave Drive', 'Guitar Bên Hồ', 'Violin Mùa Thu']
  .map((name, i) => ({ id: `KENH-${String(i + 1).padStart(3, '0')}`, name, genre: GENRES[i % 8].label, owner: ['Nguyễn Văn An', 'Trần Thị Bình', 'Lê Minh Châu'][i % 3], videos: 24 + ((i * 37) % 90), views: 1284300 - i * 87420, status: Object.keys(STATUS)[i % 5 === 3 ? 1 : i % 7 === 5 ? 2 : 0] }));
const num = (n: number) => n.toLocaleString('vi-VN');
const COLS: TableColumn<Channel>[] = [
  { title: 'Mã kênh', dataIndex: 'id', width: 160 },
  { title: 'Tên kênh', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name, 'vi') },
  { title: 'Thể loại', dataIndex: 'genre', width: 160 },
  { title: 'Số video', dataIndex: 'videos', width: 160, kind: 'number', sorter: (a, b) => a.videos - b.videos },
  { title: 'Lượt xem', dataIndex: 'views', width: 160, kind: 'number', render: num, sorter: (a, b) => a.views - b.views },
  { title: 'Trạng thái', dataIndex: 'status', width: 160, render: (s: string) => <Tag color={STATUS[s]}>{s}</Tag> },
];

function TableDemo() {
  const [rows, setRows] = useState(CHANNELS);
  const [keys, setKeys] = useState<React.Key[]>(['KENH-002']);
  const [target, setTarget] = useState<Channel>();
  const [asking, setAsking] = useState(false);
  return (
    <>
      <Table<Channel>
        rowKey="id"
        scroll={{ x: 1000 }}
        rowSelection={{ selectedRowKeys: keys, onChange: setKeys }}
        dataSource={rows}
        columns={[...COLS, { kind: 'action', title: '', render: (_, r) => <IconButton size="small" appearance="ghost" intent="danger" aria-label={`Xoá ${r.name}`} icon={<Trash2 {...I} />} onClick={() => { setTarget(r); setAsking(true); }} /> }]}
      />
      <ConfirmModal
        open={asking}
        intent="danger"
        title={`Xoá kênh ${target?.name}?`}
        description="Kênh và lịch sử đăng tải sẽ bị xoá, không lấy lại được."
        onClose={() => setAsking(false)}
        onConfirm={() => { setRows(rows.filter((r) => r !== target)); setKeys(keys.filter((k) => k !== target?.id)); setAsking(false); }}
      />
    </>
  );
}

function ModalDemo() {
  const [size, setSize] = useState<ModalSize>(640);
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="row wrap">
      {([480, 640, 800, 960, 1200, 1440] as const).map((s) => <Button key={s} appearance="outline" intent="neutral" onClick={() => { setSize(s); setOpen(true); }}>{s}</Button>)}
      <Button appearance="soft" onClick={() => setConfirm(true)}>Modal xác nhận</Button>
      <Modal open={open} onClose={() => setOpen(false)} onConfirm={() => setOpen(false)} size={size} title="Tạo kênh" description="Kênh mới sẽ ở trạng thái Tạm dừng" confirmText="Tạo kênh">
        <div className="form">
          <Field label="Tên kênh"><Input placeholder="Nhập tên kênh" /></Field>
          <Field label="Thể loại"><Select searchable options={GENRES} placeholder="Chọn thể loại" /></Field>
          <Field label="Mô tả"><TextArea placeholder="Nhập mô tả kênh" showCount maxLength={200} /></Field>
        </div>
      </Modal>
      <ConfirmModal open={confirm} onClose={() => setConfirm(false)} onConfirm={() => setConfirm(false)} title="Đăng 12 video lên kênh?" description="Video sẽ công khai ngay sau khi xác nhận." />
    </div>
  );
}

function App() {
  const [mode, setMode] = useState<WgMode>('light');
  const [tags, setTags] = useState(['Lofi', 'Piano', 'Giáng sinh']);
  return (
    <WgProvider mode={mode}>
      <header>
        <strong>Design System Wavegroup</strong>
        <nav>{[['mau', 'Màu'], ['chu', 'Chữ'], ['khoang-cach', 'Khoảng cách'], ['button', 'Button'], ['input', 'Input'], ['tag', 'Tag'], ['select', 'Select'], ['table', 'Table'], ['modal', 'Modal']].map(([h, t]) => <a key={h} href={`#${h}`}>{t}</a>)}</nav>
        <Button appearance="outline" intent="neutral" icon={mode === 'light' ? <Moon {...I} /> : <Sun {...I} />} onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}>
          {mode === 'light' ? 'Xem nền tối' : 'Xem nền sáng'}
        </Button>
      </header>
      <main>
        <Section id="button" title="Button" note="Rê chuột hoặc bấm để xem trạng thái hover và active.">
          {INTENTS.map((intent) => (
            <Sub key={intent} title={cap(intent)}>
              <div className="grid-btn">
                {APPEARANCES.map((a) => (
                  <div key={a} className="row">
                    <span className="name">{cap(a)}</span>
                    {SIZES.map((s) => <Button key={s} appearance={a} intent={intent} size={s}>Tạo kênh</Button>)}
                    <Button appearance={a} intent={intent} icon={<Plus {...I} />}>Thêm bản nhạc</Button>
                    <Button appearance={a} intent={intent} disabled>Đã khóa</Button>
                  </div>
                ))}
              </div>
            </Sub>
          ))}
          <Sub title="Icon Button">
            <div className="row">
              <IconButton aria-label="Tải xuống" icon={<Download {...I} />} />
              <IconButton aria-label="Sửa" appearance="soft" icon={<Pencil {...I} />} />
              <IconButton aria-label="Thêm thao tác" appearance="outline" intent="neutral" icon={<MoreVertical {...I} />} />
              <IconButton aria-label="Xóa" appearance="ghost" intent="danger" icon={<Trash2 {...I} />} />
              <IconButton aria-label="Xóa" appearance="outline" intent="danger" disabled icon={<Trash2 {...I} />} />
            </div>
          </Sub>
        </Section>

        <Section id="input" title="Input" note="Bấm vào ô để xem viền khi đang nhập.">
          <div className="fields">
            <Field label="Tên kênh"><Input placeholder="Nhập tên kênh" /></Field>
            <Field label="Đã nhập"><Input defaultValue="Deep Italiano" /></Field>
            <Field label="Lỗi"><Input status="error" defaultValue="Deep Italiano" /></Field>
            <Field label="Bị khóa"><Input disabled defaultValue="Deep Italiano" /></Field>
            <Field label="Tìm kiếm"><SearchInput placeholder="Tìm bản nhạc" /></Field>
            <Field label="Tìm kiếm, đã nhập"><SearchInput defaultValue="Lofi đêm mưa" /></Field>
            <Field label="Mật khẩu"><PasswordInput defaultValue="nhacdemo" autoComplete="off" /></Field>
            <Field label="Mô tả"><TextArea placeholder="Nhập mô tả bản nhạc" showCount maxLength={200} /></Field>
            <Field label="Mô tả, lỗi"><TextArea status="error" defaultValue="Nhạc piano nhẹ" showCount maxLength={200} /></Field>
          </div>
        </Section>

        <Section id="tag" title="Tag">
          <Sub title="18 màu">
            <div className="row wrap">{TAG_COLORS.map((c) => <Tag key={c} color={c} icon={<Music {...I} />}>{cap(c)}</Tag>)}</div>
          </Sub>
          <Sub title="Có nút bỏ và thêm tag">
            <div className="row wrap">
              {tags.map((t) => <Tag key={t} color="blue" closable onClose={() => setTags(tags.filter((x) => x !== t))}>{t}</Tag>)}
              <AddTag onClick={() => setTags([...tags, `Tag ${Date.now() % 1000}`])} />
            </div>
          </Sub>
          <Sub title="Cỡ Input 24px, dùng trong ô chọn nhiều và bộ lọc">
            <div className="row"><Tag size="input" closable>Christmas Memory Lane</Tag><Tag size="input">Lofi</Tag></div>
          </Sub>
        </Section>

        <Section id="select" title="Select" note="Gõ không dấu vẫn tìm được, ví dụ “nhac” ra “Nhạc phim”.">
          <div className="fields">
            <Field label="Chọn một"><Select options={GENRES} placeholder="Chọn thể loại" /></Field>
            <Field label="Chọn một, có tìm kiếm"><Select searchable options={GENRES} defaultValue="Deep House" /></Field>
            <Field label="Lỗi"><Select status="error" options={GENRES} placeholder="Chọn thể loại" /></Field>
            <Field label="Chọn nhiều"><MultiSelect searchable options={GENRES} defaultValue={['Lofi', 'Đàn tranh']} /></Field>
            <Field label="Chọn nhiều, gộp phần thừa"><MultiSelect searchable maxTagCount="responsive" options={GENRES} defaultValue={GENRES.slice(0, 5).map((g) => g.value)} /></Field>
            <Field label="Bị khóa"><Select disabled options={GENRES} defaultValue="Lofi" /></Field>
          </div>
        </Section>

        <Section id="table" title="Table">
          <Sub title="Default, dùng cho danh sách"><TableDemo /></Sub>
          <Sub title="Dashboard, dùng trong dashboard và modal">
            <Table<Channel> type="dashboard" rowKey="id" pagination={false} scroll={{ x: 800 }} dataSource={CHANNELS.slice(0, 5)} columns={COLS.slice(1, 5)} />
          </Sub>
          <Sub title="Checkbox">
            <div className="row wrap"><Checkbox>Chưa chọn</Checkbox><Checkbox defaultChecked>Đã chọn</Checkbox><Checkbox indeterminate>Chọn một phần</Checkbox><Checkbox disabled>Bị khóa</Checkbox><Checkbox disabled checked>Đã chọn, bị khóa</Checkbox></div>
          </Sub>
        </Section>

        <Section id="modal" title="Modal" note="Bấm một cỡ để mở."><ModalDemo /></Section>

        <Section id="mau" title="Màu"><Colors mode={mode} /></Section>

        <Section id="chu" title="Chữ">
          {Object.entries(typography).map(([n, [f, w, s, l]]) => (
            <div key={n} className="type"><code>{n}<br />{f} {w} · {s}/{l}</code><span style={{ font: `var(--wg-font-${kebab(n)})` }}>Giai điệu mùa đông</span></div>
          ))}
        </Section>

        <Section id="khoang-cach" title="Khoảng cách, bo góc">
          <Sub title="Spacing">{Object.entries(scale.Spacing).map(([k, v]) => <div key={k} className="space"><code>{k} · {v}</code><i style={{ width: v }} /></div>)}</Sub>
          <Sub title="Radius"><div className="row wrap">{Object.entries(scale.Radius).map(([k, v]) => <div key={k} className="radius"><i style={{ borderRadius: v }} /><code>{k} · {v}</code></div>)}</div></Sub>
        </Section>
      </main>
    </WgProvider>
  );
}

// ?spec: chỉ dựng các biến thể cần đo, dùng cho tests/figma-spec.mjs
function Spec() {
  const mode = (new URLSearchParams(location.search).get('mode') as WgMode) ?? 'light';
  return (
    <WgProvider mode={mode}>
      <div style={{ padding: 24, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {APPEARANCES.flatMap((a) => INTENTS.flatMap((i) => SIZES.flatMap((s) => [false, true].map((d) => (
          <Button key={a + i + s + d} data-k={`button|${a}|${i}|${s}|${d ? 'disabled' : 'on'}`} appearance={a} intent={i} size={s} disabled={d}>Button</Button>
        )))))}
        {(['solid', 'soft', 'outline', 'ghost'] as const).flatMap((a) => INTENTS.flatMap((i) => SIZES.flatMap((s) => [false, true].map((d) => (
          <IconButton key={a + i + s + d} aria-label="x" data-k={`icon|${a}|${i}|${s}|${d ? 'disabled' : 'on'}`} appearance={a} intent={i} size={s} disabled={d} icon={<Plus {...I} />} />
        )))))}
        {TAG_COLORS.map((c) => <Tag key={c} data-k={`tag|${c}`} color={c} icon={<Music {...I} />} closable>Tag</Tag>)}
        <Tag data-k="tag|input" size="input" icon={<Music {...I} />} closable>Tag</Tag>
        <AddTag data-k="addtag">Add tag</AddTag>
      </div>
      <div style={{ padding: 24, width: 300, display: 'grid', gap: 16 }}>
        {(['on', 'error', 'disabled'] as const).flatMap((st) => ['', 'Input text'].map((v) => {
          const p = { placeholder: 'Input text', defaultValue: v, disabled: st === 'disabled', status: st === 'error' ? ('error' as const) : undefined };
          const k = `${st}|${v ? 'filled' : 'empty'}`;
          return [
            <Input key={'i' + k} data-k={`input|${k}`} {...p} />,
            <SearchInput key={'s' + k} data-k={`search|${k}`} {...p} />,
            <PasswordInput key={'p' + k} data-k={`password|${k}`} {...p} />,
            <TextArea key={'t' + k} data-k={`textarea|${k}`} {...p} showCount maxLength={200} />,
            <div key={'se' + k} data-k={`select|${k}`}><Select options={[{ value: 'a', label: 'Select option' }]} placeholder="Select option" defaultValue={v ? 'a' : undefined} disabled={p.disabled} status={p.status} /></div>,
            <div key={'ms' + k} data-k={`multi|${k}`}><MultiSelect options={[{ value: 'a', label: 'Design' }, { value: 'b', label: 'Product' }]} placeholder="Select options" defaultValue={v ? ['a', 'b'] : []} disabled={p.disabled} status={p.status} /></div>,
          ];
        }))}
      </div>
      <div style={{ width: 1200 }}>
        {(['default', 'dashboard'] as const).map((t) => (
          <div key={t} data-k={`table|${t}`}>
            <Table<Channel> type={t} rowKey="id" rowSelection={t === 'default' ? { defaultSelectedRowKeys: ['KENH-002'] } : undefined} dataSource={CHANNELS} columns={[...COLS, { kind: 'action', title: '', render: () => <MoreVertical {...I} /> }]} pagination={t === 'default' ? {} : false} />
          </div>
        ))}
        {[1, 2, 3].map((n) => <div key={n} data-k={`page|${n}`}><Pagination current={n} pageSize={10} total={30} selectedCount={0} onChange={() => {}} /></div>)}
        <Checkbox>x</Checkbox>
      </div>
      <SpecModal />
    </WgProvider>
  );
}
function SpecModal() {
  const q = new URLSearchParams(location.search).get('modal');
  if (!q) return null;
  const p = { open: true, onClose: () => {}, title: 'Tiêu đề', description: 'Mô tả ngắn' };
  return q === 'default' || q === 'danger' ? <ConfirmModal {...p} intent={q} /> : <Modal {...p} size={Number(q) as ModalSize}><div style={{ height: 100 }} /></Modal>;
}

createRoot(document.getElementById('root')!).render(new URLSearchParams(location.search).has('spec') ? <Spec /> : <App />);
