import { useState } from 'react';
import { Alert } from '@wavegroup/design-system';

export default function Example() {
  const [shown, setShown] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-medium)' }}>
      {shown && <Alert title="Kho nhạc có thêm 24 bản Lofi" description="Bấm × để đóng." onClose={() => setShown(false)} />}
      <Alert intent="success" title="Kênh đã kết nối YouTube" description="Video mới sẽ tự đăng theo lịch." />
      <Alert intent="warning" title="Bản nhạc chưa có bìa" description="Thêm bìa trước khi phát hành." />
      <Alert intent="danger" title="Không tải được 2 bản nhạc" description="File hỏng hoặc sai định dạng, hãy tải lại." />
    </div>
  );
}
