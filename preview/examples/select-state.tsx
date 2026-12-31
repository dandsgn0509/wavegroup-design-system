import { Flex } from 'antd';
import { Select } from '@wavegroup/design-system';

const genres = ['Eurodance', 'Deep House', 'Old Radio Swing', 'Cozy Night Radio', 'Neon Disco Club', 'Lofi', 'Nhạc phim', 'Đàn tranh']
  .map((name) => ({ value: name, label: name }));

export default function Example() {
  return (
    <Flex vertical gap="small" style={{ width: '100%' }}>
      <Select status="error" options={genres} placeholder="Chọn thể loại" aria-label="Đang lỗi" />
      <Select disabled options={genres} defaultValue="Lofi" aria-label="Bị khóa" />
    </Flex>
  );
}
