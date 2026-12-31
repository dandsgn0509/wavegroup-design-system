import { useState } from 'react';
import { InputNumber } from 'antd';

export type NumberRange = [number | null, number | null];
export type InputRangeProps = {
  value?: NumberRange;
  defaultValue?: NumberRange;
  onChange?: (value: NumberRange) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  /** Từ lớn hơn Đến thì tự báo lỗi, không cần truyền */
  status?: 'error';
  labels?: [string, string];
  className?: string;
};
const format = (v: number | string | undefined) => String(v ?? '').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const parse = (s: string | undefined) => (s ?? '').replace(/\./g, '') as unknown as number;

/** Khoảng số từ, đến. Nhập số nguyên, tự thêm dấu chấm hàng nghìn. */
export function InputRange({ value, defaultValue = [null, null], onChange, min, max, disabled, status, labels = ['Từ', 'Đến'], className }: InputRangeProps) {
  const [inner, setInner] = useState(defaultValue);
  const range = value ?? inner;
  const wrong = range[0] !== null && range[1] !== null && range[0] > range[1];
  const field = (i: 0 | 1) => (
    <InputNumber<number>
      className="wg-input-range__field" prefix={labels[i]} aria-label={labels[i]} controls={false} precision={0} min={min} max={max} disabled={disabled}
      status={status ?? (wrong ? 'error' : undefined)} value={range[i]} formatter={format} parser={parse}
      onChange={(v) => { const next: NumberRange = i ? [range[0], v] : [v, range[1]]; setInner(next); onChange?.(next); }}
    />
  );
  return <div role="group" className={['wg-input-range', disabled && 'wg-input-range--disabled', className].filter(Boolean).join(' ')}>{field(0)}<i />{field(1)}</div>;
}
