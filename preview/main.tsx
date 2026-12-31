import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Drawer, type InputRef } from 'antd';
import { ChevronLeft, ChevronRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Button, IconButton, Logo, Modal, plainText, SearchInput, Table, WgProvider, type WgMode } from '@wavegroup/design-system';
import '../src/styles.css';
import './preview.css';
import { Code } from './code';
import { GROUPS, PAGES, type Align, type Page, type Prop } from './pages';
import { go, Link, Router, useRoute } from './router';
import { Spec } from './spec';

const I = { size: 16, strokeWidth: 1.5 };
const demos = import.meta.glob<{ default: ComponentType }>('./examples/*-*.tsx', { eager: true });
const sources = import.meta.glob<string>('./examples/*.tsx', { eager: true, query: '?raw', import: 'default' });

/** Ghép thêm các file mẫu mà ví dụ dùng chung, vd data.tsx */
const withParts = (src: string) => [src, ...[...src.matchAll(/from '\.\/([\w-]+)'/g)].map(([, name]) => `// ${name}.tsx\n${sources[`./examples/${name}.tsx`].trim()}`)].join('\n\n');

/** Màn hình rộng tối thiểu 1200, khung hẹp hơn thì thu nhỏ để luôn thấy trọn */
function Screen({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  useLayoutEffect(() => {
    const fit = () => setZoom(Math.min(1, box.current!.clientWidth / 1200));
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(box.current!);
    return () => watch.disconnect();
  }, []);
  return <div ref={box}><div style={{ zoom }}>{children}</div></div>;
}

function Preview({ file, align = 'center' }: { file: string; align?: Align }) {
  const Demo = demos[`./examples/${file}.tsx`].default;
  const src = sources[`./examples/${file}.tsx`].trim();
  return (
    <div className="preview" data-example={file}>
      <div className={`preview__stage preview__stage--${align}`}>{align === 'screen' ? <Screen><Demo /></Screen> : <Demo />}</div>
      <Code collapsible code={withParts(src)} />
    </div>
  );
}

const PROP_COLUMNS = [
  { title: 'Tên', dataIndex: 0, width: 140, render: (s: string) => <code className="chip">{s}</code> },
  { title: 'Kiểu', dataIndex: 1, width: 220, render: (s: string) => <code>{s}</code> },
  { title: 'Mặc định', dataIndex: 2, width: 130, render: (s: string) => <code>{s}</code> },
  { title: 'Mô tả', dataIndex: 3 },
];

const sectionsOf = (p: Page) => p.sections ?? [
  ...(p.usage ? [{ id: 'cach-dung', title: 'Cách dùng' }] : []),
  ...(p.examples ? [{ id: 'vi-du', title: 'Ví dụ' }, ...p.examples.map((e) => ({ id: e.id, title: e.title, sub: true }))] : []),
  ...(p.props ? [{ id: 'thuoc-tinh', title: 'Thuộc tính' }] : []),
];

function PageView({ page }: { page: Page }) {
  const at = PAGES.indexOf(page);
  const prev = PAGES[at - 1];
  const next = PAGES[at + 1];
  return (
    <article className={page.align === 'full' || page.align === 'screen' ? 'doc doc--roomy' : 'doc'}>
      {!page.wide && <div className="title">
        <h1>{page.title}</h1>
        <div>
          {prev && <IconButton size="small" appearance="soft" intent="neutral" aria-label={`Trang trước: ${prev.title}`} icon={<ChevronLeft {...I} />} onClick={() => go(prev.slug)} />}
          {next && <IconButton size="small" appearance="soft" intent="neutral" aria-label={`Trang sau: ${next.title}`} icon={<ChevronRight {...I} />} onClick={() => go(next.slug)} />}
        </div>
        <p>{page.desc}</p>
      </div>}
      {page.demo && <Preview file={page.demo} align={page.align} />}
      {page.usage && <><h2 id="cach-dung">Cách dùng</h2><Code code={page.usage} /></>}
      {page.examples && <h2 id="vi-du">Ví dụ</h2>}
      {page.examples?.map((e) => (
        <section key={e.id}>
          <h3 id={e.id}>{e.title}</h3>
          {e.note && <p>{e.note}</p>}
          <Preview file={e.file} align={e.align} />
        </section>
      ))}
      {page.props && <h2 id="thuoc-tinh">Thuộc tính</h2>}
      {page.props?.map((g) => (
        <section key={g.name ?? 'props'} className="props">
          {g.name && <h3>{g.name}</h3>}
          {g.extends && <p>Nhận thêm mọi thuộc tính của {g.extends}.</p>}
          <Table<Prop> type="dashboard" rowKey={(r) => r[0]} pagination={false} scroll={{ x: 680 }} dataSource={g.rows} columns={PROP_COLUMNS} />
        </section>
      ))}
      {page.body}
      <footer>
        {prev && <Button appearance="soft" intent="neutral" icon={<ChevronLeft {...I} />} onClick={() => go(prev.slug)}>{prev.title}</Button>}
        {next && <Button appearance="soft" intent="neutral" trailingIcon={<ChevronRight {...I} />} onClick={() => go(next.slug)}>{next.title}</Button>}
      </footer>
    </article>
  );
}

const Nav = ({ slug, onPick }: { slug: string; onPick?: () => void }) => (
  <nav className="menu" aria-label="Danh mục">
    {GROUPS.map((g) => (
      <div key={g.title}>
        <span>{g.title}</span>
        {g.pages.map((p) => <Link key={p.slug} to={p.slug} onClick={onPick} aria-current={p.slug === slug ? 'page' : undefined}>{p.title}</Link>)}
      </div>
    ))}
  </nav>
);

function Toc({ page }: { page: Page }) {
  const items = useMemo(() => sectionsOf(page), [page]);
  const [active, setActive] = useState('');
  useEffect(() => {
    const on = () => {
      const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const passed = items.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) < 120);
      setActive((bottom && scrollY > 0 ? items.at(-1) : passed.at(-1) ?? items[0])?.id ?? '');
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, [items]);
  return (
    <aside className="toc">
      {items.length > 0 && <span>Trên trang này</span>}
      {items.map((s) => (
        <Link
          key={s.id} to={`${page.slug}/${s.id}`} className={'sub' in s ? 'is-sub' : undefined} aria-current={s.id === active ? 'location' : undefined}
          onClick={() => document.getElementById(s.id)?.scrollIntoView()}
        >{s.title}</Link>
      ))}
    </aside>
  );
}

function Finder({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [at, setAt] = useState(0);
  const input = useRef<InputRef>(null);
  const q = plainText(query.trim());
  const groups = GROUPS.map((g) => ({ ...g, pages: g.pages.filter((p) => plainText(`${p.title} ${p.desc}`).includes(q)) })).filter((g) => g.pages.length);
  const flat = groups.flatMap((g) => g.pages);
  useEffect(() => { if (open) { setQuery(''); setAt(0); setTimeout(() => input.current?.focus(), 50); } }, [open]);
  const pick = (p?: Page) => { if (p) { go(p.slug); onClose(); } };
  return (
    <Modal open={open} onClose={onClose} title="Tìm trong tài liệu" size={480} footer={null}>
      <SearchInput
        ref={input} value={query} placeholder="Tìm component, token" aria-label="Tìm component, token"
        onChange={(e) => { setQuery(e.target.value); setAt(0); }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') pick(flat[at]);
          const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
          if (step && flat.length) { e.preventDefault(); setAt((at + step + flat.length) % flat.length); }
        }}
      />
      <div className="finder">
        {groups.map((g) => (
          <div key={g.title}>
            <span>{g.title}</span>
            {g.pages.map((p) => (
              <button
                key={p.slug} type="button" className={flat[at] === p ? 'is-active' : undefined}
                ref={(el) => { if (flat[at] === p) el?.scrollIntoView({ block: 'nearest' }); }}
                onMouseMove={() => setAt(flat.indexOf(p))} onClick={() => pick(p)}
              >{p.title}</button>
            ))}
          </div>
        ))}
        {!flat.length && <p>Không có kết quả cho “{query}”.</p>}
      </div>
    </Modal>
  );
}

function Docs() {
  const { slug } = useRoute();
  const page = PAGES.find((p) => p.slug === slug) ?? PAGES[0];
  const [mode, setMode] = useState<WgMode>('light');
  const [menu, setMenu] = useState(false);
  const [finding, setFinding] = useState(false);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setFinding(true); } };
    addEventListener('keydown', on);
    return () => removeEventListener('keydown', on);
  }, []);
  const group = GROUPS.find((g) => g.pages.includes(page))!.title;
  return (
    <WgProvider mode={mode}>
      <header className="top">
        <IconButton className="only-narrow" appearance="ghost" intent="neutral" aria-label="Mở danh mục" icon={<Menu {...I} />} onClick={() => setMenu(true)} />
        <Link to="gioi-thieu" className="brand"><Logo type="design-system" /></Link>
        <div className="tabs">
          {GROUPS.map((g) => <Link key={g.title} to={g.pages[0].slug} aria-current={g.title === group ? 'true' : undefined}>{g.title}</Link>)}
        </div>
        <button type="button" className="find" onClick={() => setFinding(true)}><Search {...I} /><span>Tìm trong tài liệu</span><kbd>Ctrl K</kbd></button>
        <IconButton appearance="ghost" intent="neutral" aria-label={mode === 'light' ? 'Chuyển sang nền tối' : 'Chuyển sang nền sáng'} icon={mode === 'light' ? <Moon {...I} /> : <Sun {...I} />} onClick={() => setMode(mode === 'light' ? 'dark' : 'light')} />
      </header>
      <div className={page.wide ? 'layout layout--wide' : 'layout'}>
        <aside className="side"><Nav slug={page.slug} /></aside>
        <main><PageView key={page.slug} page={page} /></main>
        {!page.wide && <Toc key={page.slug} page={page} />}
      </div>
      <Drawer open={menu} onClose={() => setMenu(false)} placement="left" width={280} title="Danh mục" closeIcon={<X {...I} />}><Nav slug={page.slug} onPick={() => setMenu(false)} /></Drawer>
      <Finder open={finding} onClose={() => setFinding(false)} />
    </WgProvider>
  );
}

createRoot(document.getElementById('root')!).render(new URLSearchParams(location.search).has('spec') ? <Spec /> : <Router><Docs /></Router>);
