import { Notification } from '@wavegroup/design-system';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-large)', maxWidth: '100%' }}>
      <Notification title="Đang chờ duyệt 5 bản nhạc" description="Bạn được giao duyệt nhạc hôm nay." />
      <Notification intent="warning" title="Kênh Rain Sounds sắp hết hạn kết nối" description="Còn 2 ngày." />
      <Notification intent="danger" title="Render lỗi 1 video" description="Thiếu file âm thanh." action={{ label: 'Render lại', onClick: () => {} }} />
    </div>
  );
}
