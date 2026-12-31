import { useState } from 'react';
import { Flex } from 'antd';
import { Button, ConfirmModal } from '@wavegroup/design-system';

export default function Example() {
  const [open, setOpen] = useState<'post' | 'delete' | null>(null);
  const close = () => setOpen(null);

  return (
    <Flex wrap gap="small">
      <Button onClick={() => setOpen('post')}>Đăng 12 video</Button>
      <Button intent="danger" onClick={() => setOpen('delete')}>Xoá kênh</Button>
      <ConfirmModal open={open === 'post'} onClose={close} onConfirm={close} title="Đăng 12 video lên kênh?" description="Video sẽ công khai ngay sau khi xác nhận." />
      <ConfirmModal open={open === 'delete'} onClose={close} onConfirm={close} intent="danger" title="Xoá kênh Jazz Cafe?" description="Lịch sử đăng tải cũng bị xoá, không lấy lại được." />
    </Flex>
  );
}
