import type { ReactNode } from 'react';
import { CircleCheck, CircleX, Info, TriangleAlert, X } from 'lucide-react';

export type Intent = 'information' | 'success' | 'warning' | 'danger';
export const INTENT_ICON = { information: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleX } as const;

export type AlertProps = {
  intent?: Intent;
  title: ReactNode;
  description?: ReactNode;
  /** Nút chữ dưới mô tả */
  action?: { label: ReactNode; onClick: () => void };
  /** Có truyền thì hiện nút × */
  onClose?: () => void;
  hideIcon?: boolean;
  className?: string;
};
/** Nằm cố định trong trang hoặc modal. Báo việc vừa bấm thì dùng useMessage. */
export function Alert({ intent = 'information', title, description, action, onClose, hideIcon, className }: AlertProps) {
  const Icon = INTENT_ICON[intent];
  return (
    <div role={intent === 'danger' ? 'alert' : 'status'} className={['wg-alert', `wg-alert--${intent}`, className].filter(Boolean).join(' ')}>
      {!hideIcon && <Icon className="wg-alert__icon" size={16} strokeWidth={1.5} aria-hidden />}
      <div>
        <strong>{title}</strong>
        {description && <p>{description}</p>}
        {action && <button type="button" className="wg-alert__action" onClick={action.onClick}>{action.label}</button>}
      </div>
      {onClose && <button type="button" className="wg-close" aria-label="Đóng" onClick={onClose}><X size={16} strokeWidth={1.5} /></button>}
    </div>
  );
}
