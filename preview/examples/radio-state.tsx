import { RadioGroup } from '@wavegroup/design-system';

const options = [{ value: 'on', label: 'Công khai' }, { value: 'off', label: 'Riêng tư' }];

export default function Example() {
  return (
    <div style={{ display: 'flex', gap: 'var(--wg-spacing-2x-large)' }}>
      <RadioGroup vertical defaultValue="on" options={options} />
      <RadioGroup vertical disabled defaultValue="on" options={options} />
    </div>
  );
}
