import { Segmented } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Segmented
      aria-label="Khoảng thời gian"
      options={[{ value: 'day', label: 'Ngày' }, { value: 'week', label: 'Tuần' }, { value: 'month', label: 'Tháng' }]}
    />
  );
}
