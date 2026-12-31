import { Flex } from 'antd';
import { Tag } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex wrap gap="small" align="center">
      <Tag>Default 28</Tag>
      <Tag size="input" closable>Input 24</Tag>
    </Flex>
  );
}
