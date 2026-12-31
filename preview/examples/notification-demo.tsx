import { Button, useNotification } from '@wavegroup/design-system';

export default function Example() {
  const notification = useNotification();
  const show = () => notification.success({
    title: 'Đã render xong 12 video',
    description: 'Playlist Nhạc đêm khuya sẵn sàng để đăng.',
    action: { label: 'Xem video', onClick: () => {} },
  });
  return <Button onClick={show}>Render playlist</Button>;
}
