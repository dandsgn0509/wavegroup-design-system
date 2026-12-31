import { MultiSelect } from '@wavegroup/design-system';

const genres = ['Eurodance', 'Deep House', 'Old Radio Swing', 'Cozy Night Radio', 'Neon Disco Club', 'Lofi', 'Nhạc phim', 'Đàn tranh']
  .map((name) => ({ value: name, label: name }));

export default function Example() {
  return <MultiSelect searchable options={genres} defaultValue={['Lofi', 'Đàn tranh']} aria-label="Thể loại" />;
}
