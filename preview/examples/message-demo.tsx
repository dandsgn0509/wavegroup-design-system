import { Button, useMessage } from '@wavegroup/design-system';

export default function Example() {
  const message = useMessage();
  return <Button onClick={() => message.success('Đã thêm vào playlist')}>Thêm vào playlist</Button>;
}
