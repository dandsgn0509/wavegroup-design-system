import { useState } from 'react';
import { Segmented } from '@wavegroup/design-system';

const options = [{ value: 'mv', label: 'MV' }, { value: 'live', label: 'Livestream' }, { value: 'render', label: 'Chỉ render' }];

export default function Example() {
  const [type, setType] = useState('mv');
  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 'var(--wg-spacing-large)' }}>
      <Segmented options={options} value={type} onChange={setType} aria-label="Dạng video, ở thanh công cụ" />
      <Segmented appearance="outline" options={options} value={type} onChange={setType} aria-label="Dạng video, trong form" />
    </div>
  );
}
