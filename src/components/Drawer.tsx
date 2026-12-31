import type { ReactNode } from 'react';
import { Drawer as AntDrawer } from 'antd';
import { X } from 'lucide-react';
import { Button } from './Button';
import type { ModalProps } from './Modal';

export type DrawerProps = Omit<ModalProps, 'size' | 'afterClose'> & { size?: 480 | 640 | 800 };
/** Trượt từ bên phải, cao bằng màn hình */
export const Drawer = ({ open, onClose, title, description, size = 480, children, confirmText = 'Lưu', cancelText = 'Huỷ', onConfirm, confirmLoading, confirmDisabled, footer, className }: DrawerProps) => (
  <AntDrawer
    open={open} onClose={onClose} width={size} destroyOnHidden
    className={['wg-drawer', className].filter(Boolean).join(' ')}
    closeIcon={<X size={16} strokeWidth={1.5} aria-label="Đóng" />}
    title={<><span className="wg-modal__title">{title}</span>{description && <span className="wg-modal__desc">{description}</span>}</>}
    footer={footer === undefined ? (
      <>
        <Button appearance="outline" intent="neutral" size="large" onClick={onClose}>{cancelText}</Button>
        <Button size="large" loading={confirmLoading} disabled={confirmDisabled} onClick={onConfirm}>{confirmText}</Button>
      </>
    ) : footer}
  >
    {children}
  </AntDrawer>
);
