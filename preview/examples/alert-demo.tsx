import { Alert } from '@wavegroup/design-system';

export default function Example() {
  return <Alert intent="warning" title="3 kênh sắp hết hạn kết nối" description="Kết nối lại trước ngày 05/01 để không gián đoạn lịch đăng nhạc." action={{ label: 'Xem 3 kênh', onClick: () => {} }} />;
}
