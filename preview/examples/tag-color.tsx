import { Flex } from 'antd';
import { Tag, TAG_COLORS } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex wrap gap="small" align="center">
      {TAG_COLORS.map((color) => <Tag key={color} color={color}>{color}</Tag>)}
    </Flex>
  );
}
