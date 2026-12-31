import { useState } from 'react';
import { icons } from 'lucide-react';
import { Button, Logo, plainText, SearchInput, useMessage } from '@wavegroup/design-system';

const favicons = import.meta.glob<string>('../assets/favicon/*.svg', { eager: true, query: '?url', import: 'default' });
const PRODUCTS = [
  ['workspace', 'Workspace'], ['automation', 'Automation'], ['channel', 'Channel'], ['hrm', 'HRM'], ['marketing', 'Marketing'],
  ['rnd', 'R&D'], ['reup', 'Reup'], ['ai-router', 'AI Router'], ['music-production', 'Music Production'], ['video-lyric', 'Video Lyric'],
];

export const Logos = () => (
  <>
    <h2 id="logo">Logo</h2>
    <p>Menu trái đang mở thì dùng bản đầy đủ, thu gọn thì dùng bản biểu tượng. Không kéo méo, không đổi màu.</p>
    <div className="marks">
      <div><i><Logo /></i><span>Đầy đủ</span><code>{'<Logo />'}</code></div>
      <div><i><Logo type="mark" /></i><span>Biểu tượng</span><code>{'<Logo type="mark" />'}</code></div>
      <div><i><Logo type="design-system" /></i><span>Design System</span><code>{'<Logo type="design-system" />'}</code></div>
    </div>
    <h2 id="favicon">Favicon</h2>
    <p>File SVG nằm trong thư mục assets/favicon.</p>
    <div className="marks">
      {PRODUCTS.map(([file, name]) => (
        <div key={file}><i><img src={favicons[`../assets/favicon/${file}.svg`]} alt="" width={48} height={48} /></i><span>{name}</span><code>{file}.svg</code></div>
      ))}
    </div>
  </>
);

const NAMES = Object.keys(icons) as (keyof typeof icons)[];
const PAGE = 120;

export function Icons() {
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE);
  const message = useMessage();
  const q = plainText(query).replace(/[\s-]/g, '');
  const found = NAMES.filter((n) => n.toLowerCase().includes(q));
  return (
    <>
      <SearchInput placeholder="Tìm icon, ví dụ music" aria-label="Tìm icon" value={query} onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }} />
      <div className="icons">
        {found.slice(0, shown).map((name) => {
          const Icon = icons[name];
          return (
            <button key={name} type="button" title={name} onClick={() => navigator.clipboard.writeText(name).then(() => message.success(`Đã sao chép ${name}`), () => message.error('Trình duyệt chặn sao chép'))}>
              <Icon size={16} strokeWidth={1.5} /><span>{name}</span>
            </button>
          );
        })}
      </div>
      {!found.length && <p>Không có icon nào tên “{query}”.</p>}
      {found.length > shown && <Button appearance="outline" intent="neutral" onClick={() => setShown(shown + PAGE)}>Xem thêm ({(found.length - shown).toLocaleString('vi-VN')})</Button>}
    </>
  );
}
