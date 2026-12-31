import type { ReactNode } from 'react';
import { colors, palette, scale, typography } from '@wavegroup/design-system';
import { Code } from './code';
import { GROUPS } from './pages';
import { Link } from './router';

export const kebab = (s: string) => s.toLowerCase().replace(/[\s/]+/g, '-');
const H2 = ({ id, children }: { id: string; children: ReactNode }) => <h2 id={id}>{children}</h2>;

const list = (title: string, skip?: string) => (
  <div className="links">
    {GROUPS.find((g) => g.title === title)!.pages.filter((p) => p.slug !== skip).map((p) => <Link key={p.slug} to={p.slug}>{p.title}</Link>)}
  </div>
);
export const Components = () => (
  <>
    <H2 id="component">Component</H2>
    {list('Component')}
    <H2 id="nen-tang">Nền tảng</H2>
    {list('Nền tảng')}
  </>
);

export const Install = () => (
  <>
    <H2 id="cai-goi">Cài gói</H2>
    <p>Gói chưa phát hành lên npm, cài thẳng từ repo GitHub. Máy cài cần có quyền đọc repo.</p>
    <Code code="npm install github:dandsgn0509/wavegroup-design-system antd@5 react react-dom" />
    <p>Gói xuất thẳng mã TypeScript nên ứng dụng cần công cụ build đọc được TS, như Vite hoặc Next.js với <code>transpilePackages</code>.</p>
    <H2 id="boc-ung-dung">Bọc ứng dụng</H2>
    <p>Bọc <code>WgProvider</code> một lần ở ngoài cùng. Component Ant Design chưa có trong repo cũng nhận màu, chữ và chiều cao của WG.</p>
    <Code code={`import { WgProvider } from '@wavegroup/design-system';
import '@wavegroup/design-system/styles.css';

export function App() {
  return (
    <WgProvider mode="light">
      <Routes />
    </WgProvider>
  );
}`} />
    <H2 id="sua-token">Sửa token</H2>
    <p>Sửa file trong thư mục <code>tokens</code>, rồi chạy lệnh dưới để sinh lại biến CSS.</p>
    <Code code="npm run tokens" />
  </>
);

function Swatches({ prefix }: { prefix: string[] }) {
  const groups: Record<string, string[]> = {};
  for (const name of Object.keys(colors.light)) {
    const [a, b] = name.split('/');
    if (prefix.includes(a)) (groups[['Surface', 'Text', 'Border'].includes(a) ? b : a] ??= []).push(name);
  }
  return Object.entries(groups).map(([g, names]) => (
    <div key={g}>
      <h3>{g}</h3>
      <div className="swatches">
        {names.map((n) => (
          <div key={n} className="swatch">
            <i style={{ background: `var(--wg-${kebab(n)})` }} />
            <span>{n.slice(n.indexOf(g) + g.length + 1).replaceAll('/', ' / ')}<code>--wg-{kebab(n)}</code></span>
          </div>
        ))}
      </div>
    </div>
  ));
}
export const Colors = () => (
  <>
    <H2 id="surface">Surface</H2><Swatches prefix={['Surface']} />
    <H2 id="text">Text</H2><Swatches prefix={['Text']} />
    <H2 id="border">Border</H2><Swatches prefix={['Border']} />
    <H2 id="khac">Biểu đồ và lớp phủ</H2><Swatches prefix={Object.keys(colors.light).map((n) => n.split('/')[0]).filter((a) => !['Surface', 'Text', 'Border'].includes(a))} />
    <H2 id="dai-mau">Dải màu gốc</H2>
    <p>Chỉ để đối chiếu. Màn hình dùng màu theo vai trò ở trên.</p>
    <div className="palette">
      {Object.entries(palette).map(([p, steps]) => (
        <div key={p}><span>{p}</span>{Object.entries(steps).map(([s, v]) => <i key={s} title={`${p}/${s} ${v}`} style={{ background: v }} />)}</div>
      ))}
    </div>
  </>
);

export const Typography = () => (
  <div className="types">
    {Object.entries(typography).map(([n, [, w, s, l]]) => (
      <div key={n}><span>{n.replace('/', ' ')}<code>{w} · {s}/{l}</code></span><p style={{ font: `var(--wg-font-${kebab(n)})` }}>Giai điệu mùa đông</p></div>
    ))}
  </div>
);

export const Spacing = () => (
  <>
    <H2 id="spacing">Khoảng cách</H2>
    <div className="scale">{Object.entries(scale.Spacing).map(([k, v]) => <div key={k}><span>{k}</span><code>{v}</code><i style={{ width: v }} /></div>)}</div>
    <H2 id="radius">Bo góc</H2>
    <div className="boxes">{Object.entries(scale.Radius).map(([k, v]) => <div key={k}><i style={{ borderRadius: v }} /><span>{k}<code>{v}</code></span></div>)}</div>
    <H2 id="shadow">Bóng</H2>
    <div className="boxes">{['xs', 'sm', 'md', 'lg', 'xl', '2xl'].map((k) => <div key={k}><i className="is-shadow" style={{ boxShadow: `var(--wg-shadow-${k})` }} /><span>{k}<code>--wg-shadow-{k}</code></span></div>)}</div>
  </>
);
