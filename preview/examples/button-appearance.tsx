import { Flex } from 'antd';
import { Button } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex wrap gap="small" align="center">
      <Button>Solid</Button>
      <Button appearance="soft">Soft</Button>
      <Button appearance="outline">Outline</Button>
      <Button appearance="ghost">Ghost</Button>
      <Button appearance="link">Link</Button>
    </Flex>
  );
}
