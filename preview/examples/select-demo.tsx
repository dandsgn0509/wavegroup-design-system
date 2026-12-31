import { Select } from '@wavegroup/design-system';

const genres = ['Eurodance', 'Deep House', 'Old Radio Swing', 'Cozy Night Radio', 'Neon Disco Club', 'Lofi', 'Nhạc phim', 'Đàn tranh']
  .map((name) => ({ value: name, label: name }));

export default function Example() {
  return <Select options={genres} placeholder="Chọn thể loại" aria-label="Thể loại" />;
}
