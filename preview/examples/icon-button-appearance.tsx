import { Flex } from 'antd';
import { Download, MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { IconButton } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex wrap gap="small" align="center">
      <IconButton aria-label="Tải bản nhạc" icon={<Download size={16} strokeWidth={1.5} />} />
      <IconButton aria-label="Sửa" appearance="soft" icon={<Pencil size={16} strokeWidth={1.5} />} />
      <IconButton aria-label="Thao tác khác" appearance="outline" intent="neutral" icon={<MoreVertical size={16} strokeWidth={1.5} />} />
      <IconButton aria-label="Xoá" appearance="ghost" intent="danger" icon={<Trash2 size={16} strokeWidth={1.5} />} />
    </Flex>
  );
}
