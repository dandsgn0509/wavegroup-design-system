import { Flex } from 'antd';
import { Button } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex wrap gap="small" align="center">
      <Button size="large">Large 36</Button>
      <Button>Medium 32</Button>
      <Button size="small">Small 28</Button>
    </Flex>
  );
}
