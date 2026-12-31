import { ChartCard, ColumnChart } from '@wavegroup/design-system';

const data = [['0-5', 2], ['5-10', 5], ['10-20', 14], ['20-30', 6], ['Trên 30', 1]].map(([label, n]) => ({ label: String(label), values: [Number(n)] }));

export default function Example() {
  return (
    <ChartCard title="Album theo số bản nhạc" description="Phần lớn album có 10 đến 20 bản">
      <ColumnChart showValues data={data} series={[{ label: 'Album' }]} yLabel="Album" />
    </ChartCard>
  );
}
