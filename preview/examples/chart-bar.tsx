import { BarChart, ChartCard, chartColor } from '@wavegroup/design-system';

const series = ['Chờ duyệt', 'Cần sửa', 'Đã duyệt'].map((label, i) => ({ label, color: chartColor(i + 1) }));

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-extra-large)' }}>
      <ChartCard title="Tỉ lệ hoàn tất từng bước">
        <BarChart max={100} format={(n) => `${n}%`} series={[{ label: 'Hoàn tất' }]} data={[['Lời nhạc', 90], ['Hoà âm', 64], ['Bìa', 40], ['Video', 22]].map(([label, n]) => ({ label: String(label), values: [Number(n)] }))} />
      </ChartCard>
      <ChartCard title="Trạng thái bản nhạc" legend={series}>
        <BarChart series={series} data={[{ label: 'Lofi', values: [30, 42, 58] }, { label: 'Jazz', values: [24, 18, 53] }, { label: 'Nhạc phim', values: [12, 20, 38] }]} />
      </ChartCard>
    </div>
  );
}
