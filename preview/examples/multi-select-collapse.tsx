import { MultiSelect } from '@wavegroup/design-system';

const genres = ['Eurodance', 'Deep House', 'Old Radio Swing', 'Cozy Night Radio', 'Neon Disco Club', 'Lofi', 'Nhạc phim', 'Đàn tranh']
  .map((name) => ({ value: name, label: name }));

export default function Example() {
  return (
    <MultiSelect
      searchable
      maxTagCount="responsive"
      options={genres}
      defaultValue={genres.slice(0, 5).map((g) => g.value)}
      aria-label="Thể loại"
    />
  );
}
