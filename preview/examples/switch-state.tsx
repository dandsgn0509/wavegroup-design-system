import { Switch } from '@wavegroup/design-system';

export default function Example() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: 'var(--wg-spacing-large) var(--wg-spacing-2x-large)' }}>
      <Switch label="Đang tắt" />
      <Switch label="Đang bật" defaultChecked />
      <Switch label="Khóa, tắt" disabled />
      <Switch label="Khóa, bật" disabled defaultChecked />
    </div>
  );
}
