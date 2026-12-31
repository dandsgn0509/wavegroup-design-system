import type { ReactNode } from 'react';
import { Modal as AntModal } from 'antd';
import { X } from 'lucide-react';
import { Button } from './Button';

/** 480 xác nhận · 640 form ngắn · 800 form vừa · 960 form dài, chia sẻ · 1200 có bảng · 1440 drill-down */
export type ModalSize = 480 | 640 | 800 | 960 | 1200 | 1440;

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  size?: ModalSize;
  children?: ReactNode;
  confirmText?: ReactNode;
  cancelText?: ReactNode;
  onConfirm?: () => void;
  confirmLoading?: boolean;
  confirmDisabled?: boolean;
  /** Mặc định là nút Huỷ và nút chính. null để bỏ phần chân */
  footer?: ReactNode | null;
  className?: string;
  afterClose?: () => void;
};

type Internal = ModalProps & { danger?: boolean };

function Shell({ open, onClose, title, description, size = 640, children, confirmText = 'Lưu', cancelText = 'Huỷ', onConfirm, confirmLoading, confirmDisabled, footer, className, afterClose, danger }: Internal) {
  return (
    <AntModal
      open={open}
      onCancel={onClose}
      afterClose={afterClose}
      width={size}
      centered
      destroyOnHidden
      className={['wg-modal', className].filter(Boolean).join(' ')}
      closeIcon={<X size={16} strokeWidth={1.5} aria-label="Đóng" />}
      title={<><span className="wg-modal__title">{title}</span>{description && <span className="wg-modal__desc">{description}</span>}</>}
      footer={footer === undefined ? (
        <>
          <Button appearance="outline" intent="neutral" size="large" onClick={onClose}>{cancelText}</Button>
          <Button intent={danger ? 'danger' : 'brand'} size="large" loading={confirmLoading} disabled={confirmDisabled} onClick={onConfirm}>{confirmText}</Button>
        </>
      ) : footer}
    >
      {children}
    </AntModal>
  );
}

export const Modal = (props: ModalProps) => <Shell {...props} />;

export type ConfirmModalProps = Omit<ModalProps, 'size' | 'children' | 'footer'> & {
  /** danger: xoá hoặc không lấy lại được */
  intent?: 'default' | 'danger';
};
export const ConfirmModal = ({ intent = 'default', confirmText, className, ...rest }: ConfirmModalProps) => (
  <Shell {...rest} size={480} danger={intent === 'danger'} confirmText={confirmText ?? (intent === 'danger' ? 'Xoá' : 'Xác nhận')} className={['wg-modal--confirm', className].filter(Boolean).join(' ')} />
);
