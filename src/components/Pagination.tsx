import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { Select } from './Select';

export type PaginationProps = {
  /** Trang hiện tại, bắt đầu từ 1 */
  current: number;
  pageSize: number;
  total: number;
  onChange: (page: number, pageSize: number) => void;
  pageSizeOptions?: number[];
  /** Có truyền thì hiện "N trên M dòng đã chọn." */
  selectedCount?: number;
  hidePageSize?: boolean;
};

const I = { size: 16, strokeWidth: 1.5, 'aria-hidden': true } as const;
const fmt = (n: number) => n.toLocaleString('vi-VN');

export function Pagination({ current, pageSize, total, onChange, pageSizeOptions = [10, 20, 50, 100], selectedCount, hidePageSize }: PaginationProps) {
  const last = Math.max(1, Math.ceil(total / pageSize));
  const nav = [
    { label: 'Trang đầu', to: 1, off: current <= 1, icon: <ChevronsLeft {...I} /> },
    { label: 'Trang trước', to: current - 1, off: current <= 1, icon: <ChevronLeft {...I} /> },
    { label: 'Trang sau', to: current + 1, off: current >= last, icon: <ChevronRight {...I} /> },
    { label: 'Trang cuối', to: last, off: current >= last, icon: <ChevronsRight {...I} /> },
  ];
  return (
    <div className="wg-pagination">
      {selectedCount !== undefined && <span className="wg-pagination__selection">{fmt(selectedCount)} trên {fmt(total)} dòng đã chọn.</span>}
      <div className="wg-pagination__controls">
        {!hidePageSize && (
          <div className="wg-pagination__rows">
            <span>Hiển thị dòng</span>
            <Select
              aria-label="Số dòng mỗi trang"
              style={{ width: pageSize > 99 ? 64 : 56 }}
              value={pageSize}
              options={pageSizeOptions.map((n) => ({ value: n, label: String(n) }))}
              // Giữ dòng đầu trang đang xem khi đổi số dòng
              onChange={(n) => onChange(Math.floor(((current - 1) * pageSize) / Number(n)) + 1, Number(n))}
            />
          </div>
        )}
        <span>Trang {fmt(current)} trên {fmt(last)}</span>
        <div className="wg-pagination__nav">
          {nav.map((b) => (
            <button key={b.label} type="button" aria-label={b.label} disabled={b.off} onClick={() => onChange(b.to, pageSize)}>{b.icon}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
