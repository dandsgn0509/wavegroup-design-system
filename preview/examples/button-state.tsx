import { Flex } from 'antd';
import { Button } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex wrap gap="small" align="center">
      <Button disabled>Đã khóa</Button>
      <Button loading>Đang đăng</Button>
    </Flex>
  );
}
