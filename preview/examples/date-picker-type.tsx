import { DatePicker } from '@wavegroup/design-system';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-large)' }}>
      <DatePicker picker="month" aria-label="Tháng" />
      <DatePicker picker="year" aria-label="Năm" />
      <DatePicker status="error" aria-label="Ngày, đang lỗi" />
      <DatePicker disabled aria-label="Ngày, đang khóa" />
    </div>
  );
}
