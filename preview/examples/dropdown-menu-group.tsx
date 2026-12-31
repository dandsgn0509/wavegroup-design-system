import { ChevronDown } from 'lucide-react';
import { Button, DropdownMenu } from '@wavegroup/design-system';

export default function Example() {
  return (
    <DropdownMenu
      items={[
        { type: 'label', label: 'Thêm vào' },
        {
          key: 'playlist', label: 'Playlist',
          children: [{ key: 'night', label: 'Nhạc đêm khuya' }, { key: 'rain', label: 'Ngày mưa' }],
        },
        { key: 'album', label: 'Album', disabled: true },
        { type: 'separator' },
        { key: 'play', label: 'Nghe thử', shortcut: 'Space' },
        { key: 'download', label: 'Tải xuống', shortcut: 'Ctrl D' },
      ]}
    >
      <Button appearance="outline" intent="neutral" trailingIcon={<ChevronDown size={16} strokeWidth={1.5} />}>Bản nhạc</Button>
    </DropdownMenu>
  );
}
