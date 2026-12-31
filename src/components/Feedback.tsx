import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { message as antMessage, notification as antNotification } from 'antd';
import { LoaderCircle, X } from 'lucide-react';
import { INTENT_ICON, type Intent } from './Alert';
import { Button } from './Button';

export type MessageProps = { intent?: Intent | 'loading'; children: ReactNode };
/** Hình thông báo một dòng. Trong ứng dụng gọi useMessage(). */
export function Message({ intent = 'information', children }: MessageProps) {
  const Icon = intent === 'loading' ? LoaderCircle : INTENT_ICON[intent];
  return <div className="wg-message"><Icon className={`wg-icon--${intent}`} size={16} strokeWidth={1.5} aria-hidden /><span>{children}</span></div>;
}

export type NotificationProps = {
  intent?: Intent;
  title: ReactNode;
  description?: ReactNode;
  /** Bỏ trống khi nút chỉ để đóng */
  action?: { label: ReactNode; onClick: () => void };
  onClose?: () => void;
};
/** Hình thông báo nổi có tiêu đề. Trong ứng dụng gọi useNotification(). */
export function Notification({ intent = 'information', title, description, action, onClose }: NotificationProps) {
  const Icon = INTENT_ICON[intent];
  return (
    <div className="wg-notification">
      <Icon className={`wg-icon--${intent}`} size={16} strokeWidth={1.5} aria-hidden />
      <div><strong>{title}</strong>{description && <p>{description}</p>}</div>
      <button type="button" className="wg-close" aria-label="Đóng" onClick={onClose}><X size={16} strokeWidth={1.5} /></button>
      {action && <footer><Button onClick={action.onClick}>{action.label}</Button></footer>}
    </div>
  );
}

type Say = (text: ReactNode, seconds?: number) => () => void;
export type MessageApi = Record<'info' | 'success' | 'warning' | 'error' | 'loading', Say>;
type Tell = (props: Omit<NotificationProps, 'intent' | 'onClose'> & { /** Số giây tự ẩn, 0 để không tự ẩn */ duration?: number }) => () => void;
export type NotificationApi = Record<'info' | 'success' | 'warning' | 'error', Tell>;

const Ctx = createContext<{ message: MessageApi; notification: NotificationApi } | null>(null);
const INTENTS = { info: 'information', success: 'success', warning: 'warning', error: 'danger', loading: 'loading' } as const;
let seq = 0;

/** WgProvider đã gắn sẵn */
export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [msg, msgHolder] = antMessage.useMessage();
  const [note, noteHolder] = antNotification.useNotification({ placement: 'topRight' });
  const api = useMemo(() => {
    const say = (kind: keyof typeof INTENTS): Say => (text, seconds = kind === 'loading' ? 0 : 3) => {
      const key = `wg-${++seq}`;
      msg.open({ key, duration: seconds, icon: null, className: 'wg-message-notice', content: <Message intent={INTENTS[kind]}>{text}</Message> });
      return () => msg.destroy(key);
    };
    const tell = (kind: 'info' | 'success' | 'warning' | 'error'): Tell => ({ duration = 5, action, ...rest }) => {
      const key = `wg-${++seq}`;
      const close = () => note.destroy(key);
      note.open({
        key, duration, closeIcon: null, className: 'wg-notification-notice',
        message: <Notification {...rest} intent={INTENTS[kind]} onClose={close} action={action && { ...action, onClick: () => { close(); action.onClick(); } }} />,
      });
      return close;
    };
    return {
      message: { info: say('info'), success: say('success'), warning: say('warning'), error: say('error'), loading: say('loading') },
      notification: { info: tell('info'), success: tell('success'), warning: tell('warning'), error: tell('error') },
    };
  }, [msg, note]);
  return <Ctx.Provider value={api}>{msgHolder}{noteHolder}{children}</Ctx.Provider>;
}
const useApi = () => {
  const api = useContext(Ctx);
  if (!api) throw new Error('useMessage và useNotification phải nằm trong WgProvider');
  return api;
};
export const useMessage = () => useApi().message;
export const useNotification = () => useApi().notification;
