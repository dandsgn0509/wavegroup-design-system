import { KpiCard } from '@wavegroup/design-system';

export default function Example() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--wg-spacing-large)', width: '100%' }}>
      <KpiCard label="Bản nhạc đã phát hành" value="1.073" meta="Tăng 26 so với tháng trước" onClick={() => {}} />
      <KpiCard label="Lượt nghe" value="4,2 triệu" meta="Trong 28 ngày qua" warning="Chưa có số liệu ngày 30/12" />
      <KpiCard label="Kênh cần kết nối lại" value="3" meta="Sớm nhất hết hạn 05/01" dot onClick={() => {}} />
    </div>
  );
}
