import { useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button, IconButton } from '@wavegroup/design-system';

const TOKEN = /(\/\/.*|\/\*[\s\S]*?\*\/)|('[^'\n]*'|"[^"\n]*"|`[^`]*`)|\b(import|from|export|default|function|return|const|type|null|true|false)\b|(<\/?[A-Za-z][\w.]*|\/?>)/g;
const KIND = ['', 'c', 's', 'k', 't'];
function highlight(code: string) {
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of code.matchAll(TOKEN)) {
    if (m.index > at) out.push(code.slice(at, m.index));
    out.push(<span key={m.index} className={`tok-${KIND[[1, 2, 3, 4].find((i) => m[i])!]}`}>{m[0]}</span>);
    at = m.index + m[0].length;
  }
  return [...out, code.slice(at)];
}

export function Code({ code, collapsible }: { code: string; collapsible?: boolean }) {
  const [copied, setCopied] = useState(false);
  const long = collapsible && code.split('\n').length > 8;
  const [open, setOpen] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); } catch { return; }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className={`code${long && !open ? ' code--closed' : ''}`}>
      <pre tabIndex={long && !open ? -1 : 0}><code>{highlight(code)}</code></pre>
      <IconButton
        size="small" appearance="ghost" intent="neutral"
        aria-label={copied ? 'Đã chép' : 'Chép code'}
        icon={copied ? <Check size={16} strokeWidth={1.5} /> : <Copy size={16} strokeWidth={1.5} />}
        onClick={copy}
      />
      {long && <div className="code__more"><Button size="small" appearance="outline" intent="neutral" onClick={() => setOpen(!open)}>{open ? 'Thu gọn' : 'Xem code'}</Button></div>}
    </div>
  );
}
