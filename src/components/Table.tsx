import { useState } from 'react';
import { Table as AntTable, type TableProps as AntTableProps } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { ChevronDown, ChevronsUpDown, ChevronUp } from 'lucide-react';
import { Pagination } from './Pagination';

export type TableColumn<T> = ColumnType<T> & {
  /** number: căn phải. action: cột nút ⋮ ở cuối bảng */
  kind?: 'number' | 'action';
};
export type TablePagination = {
  current?: number;
  defaultPageSize?: number;
  pageSize?: number;
  /** Tổng số dòng khi dữ liệu phân trang ở server */
  total?: number;
  pageSizeOptions?: number[];
  onChange?: (page: number, pageSize: number) => void;
};
export type TableProps<T> = Omit<AntTableProps<T>, 'columns' | 'pagination' | 'size' | 'bordered'> & {
  columns: TableColumn<T>[];
  /** default: danh sách. dashboard: bảng trong dashboard và modal, đầu bảng không nền */
  type?: 'default' | 'dashboard';
  pagination?: false | TablePagination;
};

const I = { size: 16, strokeWidth: 1.5, 'aria-hidden': true } as const;
const sortIcon: ColumnType['sortIcon'] = ({ sortOrder }) =>
  sortOrder === 'ascend' ? <ChevronUp {...I} /> : sortOrder === 'descend' ? <ChevronDown {...I} /> : <ChevronsUpDown {...I} />;

export function Table<T extends object>({ columns, type = 'default', pagination = {}, rowSelection, className, onChange, dataSource, ...rest }: TableProps<T>) {
  const p = pagination || {};
  const [page, setPage] = useState(p.current ?? 1);
  const [size, setSize] = useState(p.pageSize ?? p.defaultPageSize ?? 10);
  const [picked, setPicked] = useState(rowSelection?.defaultSelectedRowKeys?.length ?? 0);
  const [filtered, setFiltered] = useState<number>();
  const pageSize = p.pageSize ?? size;
  const total = p.total ?? filtered ?? dataSource?.length ?? 0;
  const current = Math.min(p.current ?? page, Math.max(1, Math.ceil(total / pageSize)));

  return (
    <div className={['wg-table', `wg-table--${type}`, className].filter(Boolean).join(' ')}>
      <AntTable<T>
        showSorterTooltip={false}
        {...rest}
        dataSource={dataSource}
        columns={columns.map(({ kind, ...c }) => ({
          sortIcon,
          ...c,
          ...(kind === 'number' && { align: 'right' as const }),
          ...(kind === 'action' && { align: 'center' as const, width: c.width ?? (type === 'default' ? 64 : 48) }),
        }))}
        rowSelection={rowSelection && {
          columnWidth: 64,
          ...rowSelection,
          onChange: (keys, rows, info) => { setPicked(keys.length); rowSelection.onChange?.(keys, rows, info); },
        }}
        pagination={pagination === false ? false : { current, pageSize, total: p.total, position: ['none', 'none'] }}
        onChange={(pg, filters, sorter, extra) => {
          if (extra.action === 'filter') { setFiltered(extra.currentDataSource.length); setPage(1); }
          onChange?.(pg, filters, sorter, extra);
        }}
      />
      {pagination !== false && (
        <Pagination
          current={current}
          pageSize={pageSize}
          total={total}
          pageSizeOptions={p.pageSizeOptions}
          selectedCount={rowSelection ? rowSelection.selectedRowKeys?.length ?? picked : undefined}
          onChange={(n, s) => { setPage(n); setSize(s); p.onChange?.(n, s); }}
        />
      )}
    </div>
  );
}
