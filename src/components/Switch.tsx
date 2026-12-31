import type { ReactNode } from 'react';
import { Switch as AntSwitch, type SwitchProps as AntSwitchProps } from 'antd';

export type SwitchProps = Omit<AntSwitchProps, 'size' | 'checkedChildren' | 'unCheckedChildren'> & {
  /** Nhãn đứng trước công tắc, bấm vào nhãn cũng gạt được */
  label?: ReactNode;
};
export function Switch({ label, className, ...rest }: SwitchProps) {
  const control = <AntSwitch {...rest} className="wg-switch__track" />;
  return label === undefined
    ? <span className={['wg-switch', className].filter(Boolean).join(' ')}>{control}</span>
    : <label className={['wg-switch', rest.disabled && 'wg-switch--disabled', className].filter(Boolean).join(' ')}><span>{label}</span>{control}</label>;
}
