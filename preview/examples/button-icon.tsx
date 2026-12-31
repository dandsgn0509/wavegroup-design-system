import { Flex } from 'antd';
import { ArrowRight, Plus } from 'lucide-react';
import { Button } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex wrap gap="small" align="center">
      <Button icon={<Plus size={16} strokeWidth={1.5} />}>Thêm bản nhạc</Button>
      <Button appearance="outline" intent="neutral" trailingIcon={<ArrowRight size={16} strokeWidth={1.5} />}>Tiếp tục</Button>
    </Flex>
  );
}
