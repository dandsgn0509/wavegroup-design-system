import { Flex } from 'antd';
import { Input } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex vertical gap="small" style={{ width: '100%' }}>
      <Input status="error" defaultValue="Deep Italiano" aria-label="Đang lỗi" />
      <Input disabled defaultValue="Deep Italiano" aria-label="Bị khóa" />
    </Flex>
  );
}
