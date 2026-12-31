import { ChartColumn, Table2 } from 'lucide-react';
import { Segmented } from '@wavegroup/design-system';

const I = { size: 16, strokeWidth: 1.5 };
const options = [{ value: 'chart', label: 'Biểu đồ', icon: <ChartColumn {...I} /> }, { value: 'table', label: 'Bảng', icon: <Table2 {...I} /> }];

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--wg-spacing-large)' }}>
      <Segmented size="small" options={options} aria-label="Cỡ nhỏ" />
      <Segmented options={options} aria-label="Cỡ vừa" />
    </div>
  );
}
