import { Flex } from 'antd';
import { Music } from 'lucide-react';
import { Tag } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex wrap gap="small" align="center">
      <Tag color="blue" icon={<Music size={16} strokeWidth={1.5} />}>Lofi</Tag>
      <Tag color="violet" icon={<Music size={16} strokeWidth={1.5} />}>Synthwave</Tag>
    </Flex>
  );
}
