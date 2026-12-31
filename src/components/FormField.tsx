import { cloneElement, useId, type ReactElement, type ReactNode } from 'react';

export type FormFieldProps = {
  label: ReactNode;
  /** Hiện dấu * đỏ sau nhãn */
  required?: boolean;
  /** Dòng gợi ý dưới ô */
  helper?: ReactNode;
  /** Dòng lỗi dưới ô, có thể hiện cùng gợi ý. Ô bên trong tự chuyển viền đỏ */
  error?: ReactNode;
  /** Một ô nhập: Input, Select, DatePicker… */
  children: ReactElement<{ id?: string; status?: string }>;
  className?: string;
};
export function FormField({ label, required, helper, error, children, className }: FormFieldProps) {
  const auto = useId();
  const id = children.props.id ?? auto;
  return (
    <div className={['wg-field', className].filter(Boolean).join(' ')}>
      <label htmlFor={id}>{label}{required && <em aria-label="bắt buộc">*</em>}</label>
      {cloneElement(children, { id, ...(error ? { status: 'error' } : {}) })}
      {helper && <p className="wg-field__helper">{helper}</p>}
      {error && <p className="wg-field__error" role="alert">{error}</p>}
    </div>
  );
}
