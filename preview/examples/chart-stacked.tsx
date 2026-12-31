import { ChartCard, chartColor, ColumnChart } from '@wavegroup/design-system';

const series = ['Cấp 1', 'Cấp 2', 'Cấp 3'].map((label, i) => ({ label, color: chartColor(i + 1) }));
const data = [
  { label: 'Livestream nhạc', values: [48, 30, 45] },
  { label: 'MV', values: [12, 28, 20] },
  { label: 'Video lời', values: [40, 36, 24] },
];

export default function Example() {
  return (
    <ChartCard title="Video hoàn thành theo cấp độ" legend={series}>
      <ColumnChart showValues data={data} series={series} yLabel="Video" />
    </ChartCard>
  );
}
