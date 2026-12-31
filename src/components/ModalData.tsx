import { useMemo, useState, type ReactNode } from 'react';
import { Copy, ListFilter, X } from 'lucide-react';
import { Button, IconButton } from './Button';
import { SearchInput } from './Input';
import { Modal, type ModalProps } from './Modal';
import { plainText } from './Select';
import { Table, type TableColumn } from './Table';

export type DrilldownColumn = {
  title: ReactNode;
  search?: { value: string; onChange: (value: string) => void; placeholder?: string };
  /** Có truyền thì hiện nút Bộ lọc cạnh ô tìm, bấm để mở hoặc đóng filterPanel */
  onFilter?: () => void;
  /** Đang có điều kiện lọc: nút Bộ lọc chuyển xanh */
  filtering?: boolean;
  /** <FilterSummary /> và <FilterPanel layout="modal" />, nằm trên bảng */
  filterPanel?: ReactNode;
  /** Có truyền thì hiện nút Sao chép tất cả */
  onCopyAll?: () => void;
  /** Thường là <Table type="dashboard" /> */
  children: ReactNode;
};
export type DrilldownModalProps = Pick<ModalProps, 'open' | 'onClose' | 'title' | 'description' | 'afterClose'> & {
  /** Dòng ghi thời điểm cập nhật số liệu */
  updatedAt?: ReactNode;
  /** Nút phụ ở góc phải, vd Bộ lọc. Không đặt ô chọn ngày, khoảng ngày theo dashboard */
  toolbar?: ReactNode;
  /** Cột trái: chọn một dòng thì bảng bên phải đổi theo. Bỏ trống thì chỉ có một bảng */
  list?: DrilldownColumn;
  detail: DrilldownColumn;
};
const Column = ({ title, search, onFilter, filtering, filterPanel, onCopyAll, children }: DrilldownColumn) => (
  <section>
    <header>
      <strong>{title}</strong>
      <div>
        {search && <SearchInput value={search.value} placeholder={search.placeholder} aria-label={search.placeholder ?? 'Tìm kiếm'} onChange={(e) => search.onChange(e.target.value)} />}
        {onFilter && <Button appearance={filtering ? 'soft' : 'outline'} intent={filtering ? 'brand' : 'neutral'} icon={<ListFilter size={16} strokeWidth={1.5} />} onClick={onFilter}>Bộ lọc</Button>}
        {onCopyAll && <Button appearance="outline" intent="neutral" icon={<Copy size={16} strokeWidth={1.5} />} onClick={onCopyAll}>Sao chép tất cả</Button>}
      </div>
    </header>
    {filterPanel}
    {children}
  </section>
);
/** Xem chi tiết từ dashboard, rộng 1440, không có phần chân */
export const DrilldownModal = ({ updatedAt, toolbar, list, detail, ...rest }: DrilldownModalProps) => (
  <Modal {...rest} size={1440} footer={null} className="wg-modal--drill">
    {(updatedAt || toolbar) && <div className="wg-drill__bar"><small>{updatedAt}</small>{toolbar}</div>}
    <div className={list ? 'wg-drill wg-drill--split' : 'wg-drill'}>{list && <Column {...list} />}<Column {...detail} /></div>
  </Modal>
);

export type PickerModalProps<T> = Pick<ModalProps, 'open' | 'onClose' | 'title' | 'confirmLoading' | 'afterClose'> & {
  /** 960 ít cột · 1200 nhiều cột hoặc có ảnh, sóng nhạc */
  size?: 960 | 1200;
  rows: T[];
  rowKey: (row: T) => string;
  columns: TableColumn<T>[];
  /** Tên hiện ở cột Đã chọn */
  labelOf: (row: T) => string;
  /** Chữ dùng để tìm, mặc định là labelOf */
  searchOf?: (row: T) => string;
  /** Tên thứ đang chọn, vd "kênh" */
  unit?: string;
  defaultValue?: string[];
  onConfirm: (keys: string[]) => void;
  confirmText?: ReactNode;
  /** Có truyền thì hiện nút phễu */
  onFilter?: () => void;
};
function PickerBody<T extends object>({ rows, rowKey, columns, labelOf, searchOf = labelOf, unit = 'mục', picked, setPicked, onFilter }: Omit<PickerModalProps<T>, 'open' | 'onClose' | 'title' | 'onConfirm'> & { picked: string[]; setPicked: (keys: string[]) => void }) {
  const [query, setQuery] = useState('');
  const byKey = useMemo(() => new Map(rows.map((r) => [rowKey(r), r])), [rows, rowKey]);
  const q = plainText(query.trim());
  const shown = q ? rows.filter((r) => plainText(searchOf(r)).includes(q)) : rows;
  return (
    <div className="wg-pick">
      <section>
        <strong>Đã chọn ({picked.length})</strong>
        {picked.length ? <ul>{picked.map((k) => { const row = byKey.get(k); const name = row ? labelOf(row) : k; return <li key={k}><span>{name}</span><button type="button" className="wg-close" aria-label={`Bỏ ${name}`} onClick={() => setPicked(picked.filter((x) => x !== k))}><X size={16} strokeWidth={1.5} /></button></li>; })}</ul> : <p>Tick chọn ở danh sách bên phải.</p>}
      </section>
      <section>
        <header>
          <strong>Tất cả {unit} ({rows.length.toLocaleString('vi-VN')})</strong>
          <SearchInput value={query} aria-label="Tìm kiếm" onChange={(e) => setQuery(e.target.value)} />
          {onFilter && <IconButton appearance="outline" intent="neutral" aria-label="Bộ lọc" icon={<ListFilter size={16} strokeWidth={1.5} />} onClick={onFilter} />}
        </header>
        <Table<T> rowKey={rowKey} columns={columns} dataSource={shown} scroll={{ x: 480 }} rowSelection={{ selectedRowKeys: picked, preserveSelectedRowKeys: true, onChange: (keys) => setPicked(keys.map(String)) }} />
      </section>
    </div>
  );
}
/** Chọn nhiều mục từ danh sách dài */
export function PickerModal<T extends object>({ open, onClose, title, size = 960, defaultValue = [], onConfirm, confirmText, confirmLoading, afterClose, ...body }: PickerModalProps<T>) {
  const [picked, setPicked] = useState(defaultValue);
  return (
    <Modal open={open} onClose={onClose} title={title} size={size} confirmText={confirmText} confirmLoading={confirmLoading} onConfirm={() => onConfirm(picked)} className={`wg-modal--pick wg-modal--pick-${size}`} afterClose={() => { setPicked(defaultValue); afterClose?.(); }}>
      <PickerBody {...body} picked={picked} setPicked={setPicked} />
    </Modal>
  );
}
