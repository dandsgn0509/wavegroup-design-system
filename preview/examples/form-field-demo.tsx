import { FormField, Input } from '@wavegroup/design-system';

export default function Example() {
  return (
    <FormField label="Tên album" required helper="Tối đa 60 ký tự, hiện trên trang phát hành.">
      <Input placeholder="Nhập tên album" />
    </FormField>
  );
}
