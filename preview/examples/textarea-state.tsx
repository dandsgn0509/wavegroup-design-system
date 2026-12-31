import { Flex } from 'antd';
import { TextArea } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex vertical gap="small" style={{ width: '100%' }}>
      <TextArea status="error" defaultValue="Nhạc piano nhẹ" aria-label="Đang lỗi" />
      <TextArea disabled defaultValue="Nhạc piano nhẹ" aria-label="Bị khóa" />
    </Flex>
  );
}
