import { InputRange } from '@wavegroup/design-system';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-large)' }}>
      <InputRange />
      <InputRange defaultValue={[320, 120]} />
      <InputRange disabled defaultValue={[60, 180]} />
    </div>
  );
}
