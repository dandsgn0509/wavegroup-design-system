import { Tabs } from '@wavegroup/design-system';

const pane = (text: string) => <p style={{ margin: 0, paddingTop: 'var(--wg-spacing-large)' }}>{text}</p>;

export default function Example() {
  return (
    <Tabs
      items={[
        { key: 'info', label: 'Thông tin', children: pane('Tên kênh, thể loại, người phụ trách.') },
        { key: 'video', label: 'Video', count: 128, children: pane('128 video đã đăng.') },
        { key: 'playlist', label: 'Playlist', count: 12, children: pane('12 playlist.') },
        { key: 'copyright', label: 'Bản quyền', disabled: true },
      ]}
    />
  );
}
