import { forwardRef, type ReactNode } from 'react';
import { Button as AntButton, type ButtonProps as AntButtonProps } from 'antd';

export type ButtonAppearance = 'solid' | 'soft' | 'outline' | 'ghost' | 'link';
export type ButtonIntent = 'brand' | 'neutral' | 'danger';
export type ButtonSize = 'large' | 'medium' | 'small';

type Base = Omit<
  AntButtonProps,
  'type' | 'variant' | 'color' | 'danger' | 'ghost' | 'size' | 'shape' | 'icon' | 'iconPosition'
> & {
  intent?: ButtonIntent;
  size?: ButtonSize;
};

export type ButtonProps = Base & {
  appearance?: ButtonAppearance;
  /** Icon lucide 16px đứng trước chữ */
  icon?: ReactNode;
  /** Icon lucide 16px đứng sau chữ */
  trailingIcon?: ReactNode;
};

const VARIANT = { solid: 'solid', soft: 'filled', outline: 'outlined', ghost: 'text', link: 'link' } as const;
const COLOR = { brand: 'primary', neutral: 'default', danger: 'danger' } as const;
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { appearance = 'solid', intent = 'brand', size = 'medium', icon, trailingIcon, className, children, ...rest },
  ref,
) {
  return (
    <AntButton
      ref={ref}
      {...rest}
      variant={VARIANT[appearance]}
      color={COLOR[intent]}
      size={size === 'medium' ? 'middle' : size}
      icon={icon}
      className={cx('wg-btn', `wg-btn--${appearance}`, `wg-btn--${intent}`, `wg-btn--${size}`, className)}
    >
      {children}
      {trailingIcon && <span className="wg-btn__trailing">{trailingIcon}</span>}
    </AntButton>
  );
});

export type IconButtonProps = Omit<Base, 'children'> & {
  appearance?: Exclude<ButtonAppearance, 'link'>;
  icon: ReactNode;
  /** Bắt buộc: nút không có chữ nên trình đọc màn hình cần tên */
  'aria-label': string;
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { className, ...rest },
  ref,
) {
  return <Button ref={ref} {...rest} className={cx('wg-btn--icon-only', className)} />;
});
