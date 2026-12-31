import { ChartCard, chartColor, DivergingBarChart, type ChartSeries } from '@wavegroup/design-system';

const series: [ChartSeries, ChartSeries] = [{ label: 'Dự kiến' }, { label: 'Thực tế' }];

export default function Example() {
  return (
    <ChartCard title="Thời gian làm một MV (phút)" legend={series.map((s, i) => ({ label: s.label, color: chartColor(i + 1) }))}>
      <DivergingBarChart series={series} data={[{ label: 'Cấp 4', values: [120, 130] }, { label: 'Cấp 3', values: [90, 95] }, { label: 'Cấp 2', values: [60, 40] }, { label: 'Cấp 1', values: [30, 15] }]} />
    </ChartCard>
  );
}
