import { Fragment, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { DropdownMenu } from './DropdownMenu';

export type BreadcrumbItem = { label: ReactNode; href?: string; onClick?: () => void };

const Item = ({ label, href, onClick }: BreadcrumbItem) =>
  href ? <a href={href} onClick={onClick}>{label}</a> : onClick ? <button type="button" onClick={onClick}>{label}</button> : <span>{label}</span>;

/** Mục cuối là trang hiện tại, không bấm được. Từ 5 cấp, các cấp giữa gộp vào "..." và bấm để chọn. */
export function Breadcrumb({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  const last = items.length - 1;
  const hidden = items.length >= 5 ? items.slice(2, last) : [];
  const open = (it: BreadcrumbItem) => () => { it.onClick?.(); if (it.href) location.assign(it.href); };
  return (
    <nav aria-label="Đường dẫn" className={['wg-breadcrumb', className].filter(Boolean).join(' ')}>
      <ol>
        {items.map((it, i) => {
          if (hidden.includes(it) && it !== hidden[0]) return null;
          return (
            <Fragment key={i}>
              <li aria-current={i === last ? 'page' : undefined}>
                {it === hidden[0]
                  ? <DropdownMenu items={hidden.map((h, k) => ({ key: String(k), label: h.label, onClick: open(h) }))}><button type="button" aria-label="Các cấp ở giữa">...</button></DropdownMenu>
                  : i === last ? <span>{it.label}</span> : <Item {...it} />}
                {i < last && <ChevronRight size={16} strokeWidth={1} aria-hidden />}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
