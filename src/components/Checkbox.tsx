import { Checkbox as AntCheckbox, type CheckboxProps } from 'antd';

export type { CheckboxProps };
export function Checkbox({ className, ...rest }: CheckboxProps) {
  return <AntCheckbox {...rest} className={['wg-checkbox', className].filter(Boolean).join(' ')} />;
}
