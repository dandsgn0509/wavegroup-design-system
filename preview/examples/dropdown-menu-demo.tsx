import { Copy, EllipsisVertical, Pencil, Trash2 } from 'lucide-react';
import { DropdownMenu, IconButton } from '@wavegroup/design-system';

const I = { size: 16, strokeWidth: 1.5 };

export default function Example() {
  return (
    <DropdownMenu
      items={[
        { key: 'edit', label: 'Sửa bản nhạc', icon: <Pencil {...I} /> },
        { key: 'copy', label: 'Nhân bản', icon: <Copy {...I} /> },
        { type: 'separator' },
        { key: 'delete', label: 'Xoá', icon: <Trash2 {...I} />, danger: true },
      ]}
    >
      <IconButton appearance="outline" intent="neutral" aria-label="Thao tác" icon={<EllipsisVertical {...I} />} />
    </DropdownMenu>
  );
}
