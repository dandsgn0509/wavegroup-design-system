import { RadioGroup } from '@wavegroup/design-system';

export default function Example() {
  return (
    <RadioGroup
      defaultValue="now"
      options={[
        { value: 'now', label: 'Đăng ngay' },
        { value: 'later', label: 'Hẹn giờ đăng' },
        { value: 'draft', label: 'Lưu nháp' },
      ]}
    />
  );
}
