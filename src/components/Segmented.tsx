import type { ReactNode } from 'react';
import { Segmented as AntSegmented } from 'antd';

export type SegmentedOption<T extends string | number = string> = { value: T; label: ReactNode; icon?: ReactNode; disabled?: boolean };
export type SegmentedProps<T extends string | number = string> = {
  /** 2 đến 5 mục */
  options: SegmentedOption<T>[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  /** default: đổi kiểu xem ở thanh công cụ, đầu card · outline: chọn một giá trị trong form */
  appearance?: 'default' | 'outline';
  /** small 28px cho đầu card dashboard · medium 32px cho thanh công cụ và form */
  size?: 'small' | 'medium';
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
};
export const Segmented = <T extends string | number = string>({ appearance = 'default', size = 'medium', className, ...rest }: SegmentedProps<T>) => (
  <AntSegmented<T> {...rest} className={['wg-segmented', `wg-segmented--${appearance}`, `wg-segmented--${size}`, className].filter(Boolean).join(' ')} />
);
