import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';
import { DropdownMenu } from './DropdownMenu';
import { Avatar, Sidebar, type SidebarProps, type SidebarUser } from './Sidebar';

export type ToolbarProps = { breadcrumb: BreadcrumbItem[]; /** Ô tìm, nút Bộ lọc, nút chính */ children?: ReactNode };
export const Toolbar = ({ breadcrumb, children }: ToolbarProps) => (
  <div className="wg-toolbar"><Breadcrumb items={breadcrumb} />{children && <div>{children}</div>}</div>
);

export type AppShellProps = {
  user: SidebarUser;
  /** Nút icon góc trên bên phải, vd thông báo */
  actions?: ReactNode;
  menu: Omit<SidebarProps, 'user' | 'className'>;
  /** <Toolbar /> */
  toolbar?: ReactNode;
  /** Nội dung màn, tự cuộn */
  children: ReactNode;
  className?: string;
};
/** Khung chung cho mọi màn. Cao bằng phần tử bao ngoài, thường là 100vh. */
export function AppShell({ user, actions, menu, toolbar, children, className }: AppShellProps) {
  const who = <button type="button" className="wg-shell__user"><Avatar name={user.name} src={user.avatar} size={28} /><strong>{user.name}</strong>{user.menu && <ChevronDown size={16} strokeWidth={1.5} aria-hidden />}</button>;
  return (
    <div className={['wg-shell', className].filter(Boolean).join(' ')}>
      <div className="wg-shell__top">{user.menu ? <DropdownMenu items={user.menu}>{who}</DropdownMenu> : who}{actions && <div>{actions}</div>}</div>
      <div className="wg-shell__body">
        <Sidebar {...menu} />
        <main>{toolbar}<div className="wg-shell__content">{children}</div></main>
      </div>
    </div>
  );
}
