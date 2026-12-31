import { Flex } from 'antd';
import { Button } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex wrap gap="small" align="center">
      <Button>Đăng video</Button>
      <Button appearance="outline" intent="neutral">Huỷ</Button>
      <Button intent="danger">Xoá kênh</Button>
      <Button appearance="outline" intent="danger">Gỡ bản nhạc</Button>
    </Flex>
  );
}
