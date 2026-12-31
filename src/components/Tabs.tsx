import type { ReactNode } from 'react';
import { Tabs as AntTabs } from 'antd';

export type TabItem = {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
  /** Số lượng, hiện trong ngoặc sau tên tab, vd 12 hoặc "4/4" */
  count?: number | string;
  disabled?: boolean;
  children?: ReactNode;
};
export type TabsProps = {
  items: TabItem[];
  activeKey?: string;
  defaultActiveKey?: string;
  onChange?: (key: string) => void;
  /** Nút, ô tìm đặt ở cuối hàng tab */
  extra?: ReactNode;
  className?: string;
};
export const Tabs = ({ items, extra, className, ...rest }: TabsProps) => (
  <AntTabs
    {...rest}
    className={['wg-tabs', className].filter(Boolean).join(' ')}
    tabBarExtraContent={extra}
    items={items.map(({ label, count, ...t }) => ({ ...t, label: count === undefined ? label : <>{label} ({typeof count === 'number' ? count.toLocaleString('vi-VN') : count})</> }))}
  />
);
