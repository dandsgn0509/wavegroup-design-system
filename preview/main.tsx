import { useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Download, Moon, MoreVertical, Music, Pencil, Plus, Sun, Trash2 } from 'lucide-react';
import {
  AddTag, Button, IconButton, Input, PasswordInput, SearchInput, Tag, TAG_COLORS, TextArea, WgProvider,
  colors, palette, scale, typography, type ButtonAppearance, type ButtonIntent, type ButtonSize, type WgMode,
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

function App() {
  const [mode, setMode] = useState<WgMode>('light');
  const [tags, setTags] = useState(['Lofi', 'Piano', 'Giáng sinh']);
  return (
    <WgProvider mode={mode}>
      <header>
        <strong>Design System Wavegroup</strong>
        <nav>{[['mau', 'Màu'], ['chu', 'Chữ'], ['khoang-cach', 'Khoảng cách'], ['button', 'Button'], ['input', 'Input'], ['tag', 'Tag']].map(([h, t]) => <a key={h} href={`#${h}`}>{t}</a>)}</nav>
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

        <Section id="input" title="Input" note="Bấm vào ô để xem trạng thái focus. Trạng thái này chưa có trong Figma, viền xanh là đề xuất tạm.">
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
          ];
        }))}
      </div>
    </WgProvider>
  );
}

createRoot(document.getElementById('root')!).render(new URLSearchParams(location.search).has('spec') ? <Spec /> : <App />);
