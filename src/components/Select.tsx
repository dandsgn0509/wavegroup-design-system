import { useMemo, useRef, useState, type ReactNode } from 'react';
import { Select as AntSelect, type InputRef, type SelectProps as AntSelectProps } from 'antd';
import { Check, ChevronDown } from 'lucide-react';
import { SearchInput } from './Input';
import { Tag } from './Tag';

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');
/** Bỏ dấu để gõ "nhac" vẫn ra "Nhạc" */
export const plainText = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

export type SelectValue = string | number;
export type SelectOption = {
  value: SelectValue;
  label: ReactNode;
  disabled?: boolean;
  /** Chữ dùng để tìm khi label không phải chuỗi */
  searchText?: string;
};

type Shared = Pick<
  AntSelectProps,
  'id' | 'className' | 'style' | 'disabled' | 'status' | 'loading' | 'onOpenChange' | 'open' | 'onBlur' | 'onFocus' | 'notFoundContent' | 'getPopupContainer' | 'aria-label'
> & {
  options: SelectOption[];
  placeholder?: string;
  /** Hiện ô tìm kiếm trong danh sách, dùng khi danh sách dài */
  searchable?: boolean;
  searchPlaceholder?: string;
};

function useSelectBase({ options, searchable, searchPlaceholder = 'Tìm kiếm', onOpenChange, notFoundContent, className, placeholder = 'Chọn', ...rest }: Shared) {
  const [query, setQuery] = useState('');
  const search = useRef<InputRef>(null);
  const shown = useMemo(() => {
    const q = plainText(query.trim());
    return q ? options.filter((o) => plainText(o.searchText ?? String(o.label)).includes(q)) : options;
  }, [options, query]);
  return {
    ...rest,
    placeholder,
    className: cx('wg-select', className),
    classNames: { popup: { root: 'wg-select-popup' } },
    options: shown,
    showSearch: false,
    listItemHeight: 34,
    listHeight: 272,
    suffixIcon: <ChevronDown size={16} strokeWidth={1.5} aria-hidden />,
    menuItemSelectedIcon: <Check size={16} strokeWidth={1.5} aria-hidden />,
    notFoundContent: notFoundContent ?? <span className="wg-select-popup__empty">Không có kết quả</span>,
    onOpenChange: (open: boolean) => {
      if (searchable && open) setTimeout(() => search.current?.focus(), 50);
      if (!open) setQuery('');
      onOpenChange?.(open);
    },
    popupRender: searchable
      ? (menu: ReactNode) => (
          <>
            <SearchInput
              ref={search}
              value={query}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              onChange={(e) => setQuery(e.target.value)}
              // Mũi tên, Enter, Esc để danh sách xử lý; phím còn lại chỉ dành cho ô tìm
              onKeyDown={(e) => { if (!['ArrowUp', 'ArrowDown', 'Enter', 'Escape', 'Tab'].includes(e.key)) e.stopPropagation(); }}
            />
            {menu}
          </>
        )
      : undefined,
  } as const;
}

export type SelectProps = Shared & {
  value?: SelectValue | null;
  defaultValue?: SelectValue;
  onChange?: (value: SelectValue) => void;
};
export function Select({ value, defaultValue, onChange, ...shared }: SelectProps) {
  return <AntSelect<SelectValue> {...useSelectBase(shared)} value={value} defaultValue={defaultValue} onChange={(v) => onChange?.(v)} />;
}

export type MultiSelectProps = Shared & {
  value?: SelectValue[];
  defaultValue?: SelectValue[];
  onChange?: (value: SelectValue[]) => void;
  /** 'responsive': chỉ hiện số tag vừa một dòng, phần còn lại gộp thành "+N" */
  maxTagCount?: number | 'responsive';
};
export function MultiSelect({ value, defaultValue, onChange, maxTagCount, ...shared }: MultiSelectProps) {
  const base = useSelectBase(shared);
  const labels = new Map(shared.options.map((o) => [o.value, o.label]));
  return (
    <AntSelect<SelectValue[]>
      {...base}
      mode="multiple"
      className={cx(base.className, 'wg-select--multi')}
      value={value}
      defaultValue={defaultValue}
      onChange={(v) => onChange?.(v)}
      maxTagCount={maxTagCount}
      maxTagPlaceholder={(rest) => `+${rest.length}`}
      tagRender={({ value: v, label, closable, onClose }) => (
        // Bấm nút × chỉ bỏ tag, không mở danh sách; bấm phần còn lại của tag vẫn mở như thường
        <span onMouseDown={(e) => { if ((e.target as Element).closest('.ant-tag-close-icon')) { e.preventDefault(); e.stopPropagation(); } }}>
          <Tag size="input" closable={closable} onClose={onClose}>{labels.get(v) ?? label}</Tag>
        </span>
      )}
    />
  );
}
