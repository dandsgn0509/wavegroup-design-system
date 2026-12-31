import { useState } from 'react';
import { Flex } from 'antd';
import { Button, Modal, type ModalSize } from '@wavegroup/design-system';

const sizes: ModalSize[] = [480, 640, 800, 960, 1200, 1440];

export default function Example() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<ModalSize>(640);
  const close = () => setOpen(false);

  return (
    <>
      <Flex wrap gap="small">
        {sizes.map((s) => (
          <Button key={s} appearance="outline" intent="neutral" onClick={() => { setSize(s); setOpen(true); }}>{s}</Button>
        ))}
      </Flex>
      <Modal open={open} onClose={close} onConfirm={close} size={size} title={`Modal ${size}`}>
        Chiều cao theo nội dung. Nội dung dài thì phần giữa cuộn, tiêu đề và nút đứng yên.
      </Modal>
    </>
  );
}
