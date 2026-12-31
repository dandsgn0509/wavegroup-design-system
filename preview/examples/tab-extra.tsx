import { Disc3, ListMusic, Plus } from 'lucide-react';
import { Button, Tabs } from '@wavegroup/design-system';

const I = { size: 16, strokeWidth: 1.5 };

export default function Example() {
  return (
    <Tabs
      extra={<Button icon={<Plus {...I} />}>Tạo album</Button>}
      items={[
        { key: 'album', label: 'Album', icon: <Disc3 {...I} />, count: 8 },
        { key: 'playlist', label: 'Playlist', icon: <ListMusic {...I} />, count: 24 },
      ]}
    />
  );
}
