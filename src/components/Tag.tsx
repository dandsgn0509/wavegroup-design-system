import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Tag as AntTag, type TagProps as AntTagProps } from 'antd';
import { Plus, X } from 'lucide-react';

export const TAG_COLORS = [
  'slate', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal',
  'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
] as const;
export type TagColor = (typeof TAG_COLORS)[number];

export type TagProps = Omit<AntTagProps, 'color' | 'bordered' | 'closeIcon' | 'closable'> & {
  color?: TagColor;
  /** input (24px): giá trị đã chọn trong ô chọn nhiều và bộ lọc, luôn màu slate */
  size?: 'default' | 'input';
  icon?: ReactNode;
  closable?: boolean;
};

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

/** Bề rộng luôn theo nội dung. */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { color = 'slate', size = 'default', closable, className, ...rest },
  ref,
) {
  return (
    <AntTag
      ref={ref}
      {...rest}
      closable={closable}
      closeIcon={closable ? <X size={16} strokeWidth={1.5} aria-label="Bỏ" /> : undefined}
      className={cx('wg-tag', `wg-tag--${size === 'input' ? 'slate' : color}`, size === 'input' && 'wg-tag--input', className)}
    />
  );
});

export const AddTag = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(function AddTag(
  { className, children = 'Thêm tag', ...rest },
  ref,
) {
  return (
    <button ref={ref} type="button" {...rest} className={cx('wg-add-tag', className)}>
      <Plus size={16} strokeWidth={1.5} aria-hidden />
      {children}
    </button>
  );
});
