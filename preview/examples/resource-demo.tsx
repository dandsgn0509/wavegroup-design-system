import { useState } from 'react';
import { ResourceCard, type MenuItem } from '@wavegroup/design-system';
import jazz from '../media/jazz.jpg';
import rain from '../media/rain.jpg';

const menu: MenuItem[] = [{ key: 'rename', label: 'Đổi tên' }, { key: 'download', label: 'Tải xuống' }, { type: 'separator' }, { key: 'delete', label: 'Xoá', danger: true }];

export default function Example() {
  const [picked, setPicked] = useState<string[]>(['bia-mua-dem']);
  const select = (name: string) => ({ name, menu, selected: picked.includes(name), onSelect: (on: boolean) => setPicked(on ? [...picked, name] : picked.filter((n) => n !== name)) });
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--wg-spacing-extra-large)', width: '100%' }}>
      <ResourceCard type="image" {...select('bia-mua-dem')} thumbnail={rain} meta="JPG · 1920 × 1080 · 2,4 MB" usage={24} project="Jazz Cafe" folders={3} />
      <ResourceCard type="video" {...select('loop-quan-ca-phe')} thumbnail={jazz} meta="MP4 · 1080p · 84 MB" usage={8} duration={165} project="Jazz Cafe" folders={1} />
      <ResourceCard type="music" {...select('mua-ben-hien')} meta="WAV · 92 BPM · 24 MB" usage={12} duration={222} project="Lofi Night" folders={2} />
    </div>
  );
}
