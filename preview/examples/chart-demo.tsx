import { ChartCard, chartColor, LineChart } from '@wavegroup/design-system';
import { listens } from './listens';

const series = [{ label: 'Lofi', color: chartColor(1) }, { label: 'Jazz', color: chartColor(2) }];

export default function Example() {
  return (
    <ChartCard title="Lượt nghe theo ngày" description="Lofi luôn nghe nhiều hơn Jazz trong tháng 12" legend={series}>
      <LineChart area data={listens} series={series} yLabel="Nghìn lượt" />
    </ChartCard>
  );
}
