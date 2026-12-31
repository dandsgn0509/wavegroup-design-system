import { useEffect, useMemo, type ReactNode } from 'react';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import { FeedbackProvider } from '../components/Feedback';
import { createWgTheme, type WgMode } from './theme';

/** Bọc ngoài cùng ứng dụng, một lần duy nhất. */
export function WgProvider({ mode = 'light', children }: { mode?: WgMode; children: ReactNode }) {
  const theme = useMemo(() => createWgTheme(mode), [mode]);
  // Đặt ở <html> để modal, dropdown (gắn vào body) cũng nhận đúng màu
  useEffect(() => {
    document.documentElement.dataset.wgTheme = mode;
  }, [mode]);
  return (
    <ConfigProvider theme={theme} locale={viVN} wave={{ disabled: true }}>
      <FeedbackProvider>{children}</FeedbackProvider>
    </ConfigProvider>
  );
}
