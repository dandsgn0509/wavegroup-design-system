import { useState } from 'react';
import { Button, Drawer, FormField, Input, TextArea } from '@wavegroup/design-system';

export default function Example() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button appearance="outline" intent="neutral" onClick={() => setOpen(true)}>Sửa bản nhạc</Button>
      <Drawer open={open} onClose={close} onConfirm={close} title="Sửa bản nhạc" description="Mưa bên hiên">
        <div style={{ display: 'grid', gap: 'var(--wg-spacing-large)' }}>
          <FormField label="Tên bản nhạc" required><Input defaultValue="Mưa bên hiên" /></FormField>
          <FormField label="Mô tả"><TextArea showCount maxLength={200} placeholder="Nhập mô tả" /></FormField>
        </div>
      </Drawer>
    </>
  );
}
