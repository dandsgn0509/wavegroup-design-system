import { Stepper } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Stepper
      direction="vertical"
      current={1}
      items={[
        { title: 'Thông tin kênh', description: 'Tên kênh, thể loại, người phụ trách' },
        { title: 'Kho nhạc', description: 'Chọn album và playlist dùng cho kênh' },
        { title: 'Lịch đăng', description: 'Khung giờ và số video mỗi ngày' },
        { title: 'Kết nối YouTube', description: 'Đăng nhập và cấp quyền' },
      ]}
    />
  );
}
