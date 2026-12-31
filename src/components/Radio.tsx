import type { ReactNode } from 'react';
import { Radio as AntRadio, type RadioGroupProps as AntGroupProps, type RadioProps } from 'antd';

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

export type { RadioProps };
export const Radio = ({ className, ...rest }: RadioProps) => <AntRadio {...rest} className={cx('wg-radio', className)} />;

export type RadioGroupProps = Omit<AntGroupProps, 'optionType' | 'buttonStyle' | 'size' | 'options'> & {
  options?: { value: string | number; label: ReactNode; disabled?: boolean }[];
  /** Xếp dọc, dùng khi nhãn dài hoặc có từ 4 mục */
  vertical?: boolean;
};
/** Radio luôn đi theo nhóm từ 2 mục trở lên. */
export const RadioGroup = ({ options, vertical, className, children, ...rest }: RadioGroupProps) => (
  <AntRadio.Group {...rest} className={cx('wg-radio-group', vertical && 'wg-radio-group--vertical', className)}>
    {options?.map((o) => <Radio key={o.value} value={o.value} disabled={o.disabled}>{o.label}</Radio>)}
    {children}
  </AntRadio.Group>
);
