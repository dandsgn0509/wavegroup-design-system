import { ChartCard, DonutChart, SegmentBar } from '@wavegroup/design-system';

const songs = [{ label: 'Hoàn tất', value: 640 }, { label: 'Đang tạo', value: 260 }, { label: 'Đợi duyệt', value: 164 }, { label: 'Lỗi', value: 51 }];

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-extra-large)' }}>
      <ChartCard title="Trạng thái tạo nhạc" description="Tổng cộng 1.115 bản nhạc"><SegmentBar data={songs} /></ChartCard>
      <ChartCard title="Kết nối kênh"><DonutChart label="Tổng số kênh" data={[{ label: 'Đã kết nối', value: 118 }, { label: 'Chưa kết nối', value: 7 }]} /></ChartCard>
    </div>
  );
}
