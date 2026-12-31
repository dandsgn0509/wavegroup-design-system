import { useState } from 'react';
import { Button, PickerModal } from '@wavegroup/design-system';
import { channels, columns, type Channel } from './data';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(['KENH-001']);
  return (
    <>
      <Button appearance="outline" intent="neutral" onClick={() => setOpen(true)}>Chọn kênh ({picked.length})</Button>
      <PickerModal<Channel>
        open={open} onClose={() => setOpen(false)} title="Chọn kênh" unit="kênh"
        rows={channels} rowKey={(c) => c.id} labelOf={(c) => c.name} columns={columns.slice(0, 3)}
        defaultValue={picked} onConfirm={(keys) => { setPicked(keys); setOpen(false); }}
      />
    </>
  );
}
