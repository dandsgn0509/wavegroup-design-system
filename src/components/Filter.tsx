import type { ReactNode } from 'react';
import { ChevronUp, LoaderCircle, Plus, X } from 'lucide-react';
import { Button } from './Button';
import { DateRangePicker, lastDays, type DateRange } from './DatePicker';
import { Tag } from './Tag';

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

export type FilterPanelProps = {
  open: boolean;
  onCollapse: () => void;
  /** page: 4 cột ở trang danh sách · modal: 2 cột trong modal drill-down */
  layout?: 'page' | 'modal';
  /** Có thay đổi chưa áp dụng */
  dirty: boolean;
  /** Số kết quả xem trước, vd "2.379 kênh". Bỏ trống thì nút chỉ ghi Áp dụng */
  result?: string;
  /** Đang đếm kết quả, nút vẫn bấm được */
  counting?: boolean;
  onApply: () => void;
  /** Có truyền và canReset thì bấm được nút Đặt lại */
  onReset: () => void;
  canReset?: boolean;
  /** Các <FilterTier /> */
  children: ReactNode;
};
/** Mở ngay dưới thanh tiêu đề và đẩy bảng xuống. Thay đổi là bản nháp tới khi bấm Áp dụng. */
export const FilterPanel = ({ open, onCollapse, layout = 'page', dirty, result, counting, onApply, onReset, canReset = dirty, children }: FilterPanelProps) =>
  open ? (
    <section aria-label="Bộ lọc" className={`wg-filter wg-filter--${layout}`}>
      <div>
        {children}
        <footer>
          <Button appearance="ghost" intent="neutral" size="small" icon={<ChevronUp size={16} strokeWidth={1.5} />} onClick={onCollapse}>Thu gọn</Button>
          <Button appearance="outline" intent="neutral" disabled={!canReset} onClick={onReset}>Đặt lại</Button>
          <Button disabled={!dirty} onClick={() => { onApply(); onCollapse(); }} trailingIcon={counting && <LoaderCircle className="wg-filter__spin" size={16} strokeWidth={1.5} aria-label="Đang đếm" />}>
            {counting ? 'Áp dụng ·' : result ? `Áp dụng · ${result}` : 'Áp dụng'}
          </Button>
        </footer>
      </div>
    </section>
  ) : null;

export type FilterTierProps = { title: ReactNode; /** Số bộ lọc trong cụm */ count: number; /** Số bộ lọc đang có giá trị */ active?: number; children: ReactNode };
export const FilterTier = ({ title, count, active = 0, children }: FilterTierProps) => (
  <div className="wg-filter__tier">
    <h4>{title}<small>{active ? `${active} đang chọn` : `${count} bộ lọc`}</small></h4>
    <div>{children}</div>
  </div>
);

export type FilterFieldProps = { label: ReactNode; /** Đang có giá trị: hiện chấm xanh và nút Xóa */ active?: boolean; onClear?: () => void; children: ReactNode };
export const FilterField = ({ label, active, onClear, children }: FilterFieldProps) => (
  <div className={cx('wg-filter__field', active && 'is-active')}>
    <div><span>{label}</span>{active && onClear && <button type="button" onClick={onClear}>Xóa</button>}</div>
    {children}
  </div>
);

/** Khoảng ngày kèm nút chọn nhanh 7, 28, 90 ngày */
export function FilterDateRange({ value, onChange, days = [7, 28, 90] }: { value: DateRange; onChange: (value: DateRange) => void; days?: number[] }) {
  const is = (n: number) => { const [a, b] = lastDays(n); return !!value?.[0]?.isSame(a, 'day') && !!value[1]?.isSame(b, 'day'); };
  return (
    <div className="wg-filter__range">
      <DateRangePicker value={value} onChange={onChange} />
      <div>{days.map((n) => <Button key={n} size="small" appearance={is(n) ? 'soft' : 'outline'} intent={is(n) ? 'brand' : 'neutral'} aria-pressed={is(n)} onClick={() => onChange(lastDays(n))}>{n} ngày</Button>)}</div>
    </div>
  );
}

export type FilterBulkSearchProps = {
  /** Danh sách đã dán, bỏ trống thì hiện nút dán */
  value?: { label: string; missing?: number };
  /** Mở modal tìm hàng loạt */
  onOpen: () => void;
  onClear: () => void;
};
export const FilterBulkSearch = ({ value, onOpen, onClear }: FilterBulkSearchProps) => value ? (
  <div className="wg-filter__bulk"><span>{value.label}</span>{!!value.missing && <small>· {value.missing} không thấy</small>}<button type="button" onClick={onOpen}>Sửa</button><button type="button" className="is-danger" onClick={onClear}>Bỏ</button></div>
) : <button type="button" className="wg-filter__paste" onClick={onOpen}><Plus size={16} strokeWidth={1.5} aria-hidden />Dán danh sách cần tìm</button>;

export type FilterChip = { key: string; label: string; /** Chip cam, vd "Không tìm thấy: 1 ID" */ warning?: boolean; onClick?: () => void; onRemove: () => void };
export type FilterSummaryProps = { chips: FilterChip[]; onClearAll: () => void; /** Bỏ trống khi bảng lọc đang mở */ onOpen?: () => void };
/** Hàng tóm tắt bộ lọc đang áp dụng. Không có bộ lọc nào thì tự ẩn. */
export const FilterSummary = ({ chips, onClearAll, onOpen }: FilterSummaryProps) =>
  chips.length ? (
    <div className="wg-filter-summary">
      <span>Bộ lọc:</span>
      {chips.map((c) => (
        <Tag key={c.key} color={c.warning ? 'orange' : 'blue'}>
          {c.onClick ? <button type="button" onClick={c.onClick}>{c.label}</button> : c.label}
          <button type="button" aria-label={`Bỏ lọc ${c.label}`} onClick={c.onRemove}><X size={16} strokeWidth={1.5} /></button>
        </Tag>
      ))}
      <Button size="small" appearance="ghost" intent="danger" onClick={onClearAll}>Xóa tất cả</Button>
      {onOpen && <Button size="small" appearance="ghost" onClick={onOpen}>Mở bộ lọc</Button>}
    </div>
  ) : null;
