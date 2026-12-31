import { useState } from 'react';
import { DatePicker, FormField, Input, Select, type Dayjs } from '@wavegroup/design-system';

const genres = ['Lofi', 'Jazz', 'Nhạc phim'].map((name) => ({ value: name, label: name }));

export default function Example() {
  const [name, setName] = useState('');
  const [date, setDate] = useState<Dayjs | null>(null);
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-large)' }}>
      <FormField label="Tên bản nhạc" required error={!name && 'Bạn chưa nhập tên bản nhạc.'}>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nhập tên bản nhạc" />
      </FormField>
      <FormField label="Thể loại"><Select options={genres} placeholder="Chọn thể loại" /></FormField>
      <FormField label="Ngày phát hành" required error={!date && 'Bạn chưa chọn ngày phát hành.'}>
        <DatePicker value={date} onChange={setDate} />
      </FormField>
    </div>
  );
}
