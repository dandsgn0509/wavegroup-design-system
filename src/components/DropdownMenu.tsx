import type { ReactElement, ReactNode } from 'react';
import { Dropdown, type DropdownProps, type MenuProps } from 'antd';
import { ChevronRight } from 'lucide-react';

export type MenuItem =
  | { type: 'separator' }
  | { type: 'label'; label: ReactNode }
  | {
      type?: 'item';
      key: string;
      label: ReactNode;
      icon?: ReactNode;
      /** Phím tắt, hiện bên phải */
      shortcut?: ReactNode;
      danger?: boolean;
      disabled?: boolean;
      onClick?: () => void;
      /** Menu con */
      children?: MenuItem[];
    };

export type DropdownMenuProps = Pick<DropdownProps, 'placement' | 'open' | 'onOpenChange' | 'disabled' | 'trigger' | 'getPopupContainer'> & {
  items: MenuItem[];
  /** Nút mở menu */
  children: ReactElement;
};

const toAnt = (items: MenuItem[], path = ''): MenuProps['items'] =>
  items.map((it, i) => {
    if (it.type === 'separator') return { type: 'divider', key: `${path}s${i}` };
    if (it.type === 'label') return { type: 'group', label: it.label, key: `${path}l${i}` };
    const { shortcut, children, type: _type, onClick, ...rest } = it;
    if (children) return { ...rest, children: toAnt(children, `${it.key}/`), popupClassName: 'wg-menu' };
    return { ...rest, onClick, extra: shortcut };
  });

export const DropdownMenu = ({ items, children, trigger = ['click'], placement = 'bottomLeft', ...rest }: DropdownMenuProps) => (
  <Dropdown {...rest} trigger={trigger} placement={placement} overlayClassName="wg-menu" menu={{ items: toAnt(items), selectable: false, expandIcon: <ChevronRight className="wg-menu__chevron" size={16} strokeWidth={1.5} aria-hidden /> }}>
    {children}
  </Dropdown>
);
