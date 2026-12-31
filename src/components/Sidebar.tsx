import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronRight, EllipsisVertical } from 'lucide-react';
import { DropdownMenu, type MenuItem } from './DropdownMenu';
import { Logo } from './Logo';

const I = { size: 16, strokeWidth: 1.5, 'aria-hidden': true } as const;

export type SidebarSubItem = { key: string; label: ReactNode } | { group: ReactNode };
export type SidebarItem = { key: string; label: ReactNode; icon: ReactNode; /** Mục con, và nhãn chia nhóm { group } */ children?: SidebarSubItem[] };
export type SidebarUser = { name: string; detail?: string; avatar?: string; menu?: MenuItem[] };
export type SidebarProps = {
  items: SidebarItem[];
  /** Mỗi màn chỉ có một mục được chọn */
  selectedKey?: string;
  onSelect?: (key: string) => void;
  /** Bỏ trống khi nằm trong AppShell */
  user?: SidebarUser;
  footer?: ReactNode;
  className?: string;
};

/** Ảnh đại diện vuông bo góc, không có ảnh thì hiện chữ cái đầu của tên */
export const Avatar = ({ name, src, size = 32 }: { name: string; src?: string; size?: number }) =>
  src ? <img className="wg-avatar" src={src} alt="" width={size} height={size} /> : <span className="wg-avatar" aria-hidden style={{ width: size, height: size }}>{name.trim().split(/\s+/).at(-1)?.[0]?.toUpperCase()}</span>;

export function Sidebar({ items, selectedKey, onSelect, user, footer = <Logo />, className }: SidebarProps) {
  const holds = (it: SidebarItem) => !!it.children?.some((c) => 'key' in c && c.key === selectedKey);
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const button = (key: string, label: ReactNode, icon?: ReactNode) => (
    <button key={key} type="button" className="wg-sidebar__item" aria-current={key === selectedKey ? 'page' : undefined} onClick={() => onSelect?.(key)}>{icon}<span>{label}</span></button>
  );
  return (
    <aside className={['wg-sidebar', className].filter(Boolean).join(' ')}>
      {user && (
        <div className="wg-sidebar__user">
          <Avatar name={user.name} src={user.avatar} />
          <div><strong>{user.name}</strong>{user.detail && <small>{user.detail}</small>}</div>
          {user.menu && <DropdownMenu items={user.menu} placement="bottomRight"><button type="button" aria-label="Tài khoản"><EllipsisVertical {...I} /></button></DropdownMenu>}
        </div>
      )}
      <nav aria-label="Menu chính">
        {items.map((it) => {
          if (!it.children) return button(it.key, it.label, it.icon);
          const open = toggled[it.key] ?? holds(it);
          return (
            <div key={it.key}>
              <button type="button" className="wg-sidebar__item" aria-expanded={open} onClick={() => setToggled({ ...toggled, [it.key]: !open })}>
                {it.icon}<span>{it.label}</span>{open ? <ChevronDown {...I} /> : <ChevronRight {...I} />}
              </button>
              {open && <div className="wg-sidebar__sub">{it.children.map((c, i) => ('group' in c ? <small key={i}>{c.group}</small> : button(c.key, c.label)))}</div>}
            </div>
          );
        })}
      </nav>
      {footer && <div className="wg-sidebar__footer">{footer}</div>}
    </aside>
  );
}
