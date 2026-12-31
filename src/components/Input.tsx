import { forwardRef, useState, type ChangeEvent } from 'react';
import { ConfigProvider, Form, Input as AntInput, type InputProps as AntInputProps, type InputRef } from 'antd';
import type { PasswordProps, TextAreaProps as AntTextAreaProps } from 'antd/es/input';
import type { TextAreaRef } from 'antd/es/input/TextArea';
import { Eye, EyeOff, Search, X } from 'lucide-react';

// DS chỉ có một cỡ 32px nên không mở prop size
type Fixed = 'size' | 'variant' | 'bordered' | 'addonBefore' | 'addonAfter';
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');
const ICON = { size: 16, strokeWidth: 1.5, 'aria-hidden': true } as const;

export type InputProps = Omit<AntInputProps, Fixed>;
export const Input = forwardRef<InputRef, InputProps>(function Input({ className, ...rest }, ref) {
  return <AntInput ref={ref} {...rest} className={cx('wg-input', className)} />;
});

export type SearchInputProps = Omit<InputProps, 'prefix' | 'suffix' | 'allowClear' | 'type'>;
/** Nút xoá chỉ hiện khi đã nhập */
export const SearchInput = forwardRef<InputRef, SearchInputProps>(function SearchInput(
  { className, placeholder = 'Tìm kiếm', ...rest },
  ref,
) {
  return (
    <AntInput
      ref={ref}
      {...rest}
      placeholder={placeholder}
      prefix={<Search {...ICON} />}
      allowClear={{ clearIcon: <X {...ICON} /> }}
      className={cx('wg-input wg-input--search', className)}
    />
  );
});

export type PasswordInputProps = Omit<PasswordProps, Fixed | 'iconRender'>;
export const PasswordInput = forwardRef<InputRef, PasswordInputProps>(function PasswordInput(
  { className, ...rest },
  ref,
) {
  return (
    <AntInput.Password
      ref={ref}
      {...rest}
      iconRender={(visible) => (visible ? <EyeOff {...ICON} /> : <Eye {...ICON} />)}
      className={cx('wg-input wg-input--password', className)}
    />
  );
});

export type TextAreaProps = Omit<AntTextAreaProps, Fixed | 'showCount'> & {
  /** Hiện bộ đếm ở góc dưới phải, vd "0 / 200" khi có maxLength */
  showCount?: boolean;
};
export const TextArea = forwardRef<TextAreaRef, TextAreaProps>(function TextArea(
  { className, style, showCount, status, disabled, onChange, value, defaultValue, maxLength, ...rest },
  ref,
) {
  const [inner, setInner] = useState(String(defaultValue ?? ''));
  const { status: formStatus } = Form.Item.useStatus();
  const { componentDisabled } = ConfigProvider.useConfig();
  const text = value === undefined ? inner : String(value ?? '');
  const off = disabled ?? componentDisabled;
  const error = (status ?? formStatus) === 'error';
  return (
    <div className={cx('wg-textarea', error && 'wg-textarea--error', off && 'wg-textarea--disabled', className)} style={style}>
      <AntInput.TextArea
        ref={ref}
        {...rest}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        disabled={off}
        aria-invalid={error || undefined}
        variant="borderless"
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
          setInner(e.target.value);
          onChange?.(e);
        }}
      />
      {showCount && (
        <span className="wg-textarea__count">{maxLength ? `${text.length} / ${maxLength}` : text.length}</span>
      )}
    </div>
  );
});
