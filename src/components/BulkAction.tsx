import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { IconButton } from './Button';

export type BulkActionProps = {
  /** Số dòng đang chọn, bằng 0 thì thanh tự ẩn */
  count: number;
  /** Tên thứ đang chọn, vd "kênh" */
  unit?: string;
  onClear: () => void;
  /** Các nút, dùng appearance="soft" */
  children: ReactNode;
  /** Đặt ngay trong luồng trang thay vì nổi ở cạnh dưới màn hình */
  inline?: boolean;
};
export const BulkAction = ({ count, unit = 'dòng', onClear, children, inline }: BulkActionProps) =>
  count > 0 ? (
    <div role="toolbar" aria-label="Thao tác hàng loạt" className={inline ? 'wg-bulk' : 'wg-bulk wg-bulk--floating'}>
      <span aria-live="polite">{count.toLocaleString('vi-VN')} {unit} đã chọn</span>
      <div>{children}</div>
      <IconButton appearance="ghost" intent="neutral" aria-label="Bỏ chọn tất cả" icon={<X size={16} strokeWidth={1.5} />} onClick={onClear} />
    </div>
  ) : null;
