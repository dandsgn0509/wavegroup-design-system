import { useState } from 'react';
import { BulkAction, Button, Table } from '@wavegroup/design-system';
import { channels, columns } from './data';

export default function Example() {
  const [keys, setKeys] = useState<string[]>(['KENH-002', 'KENH-003']);
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 'var(--wg-spacing-large)', paddingBottom: 'var(--wg-spacing-large)' }}>
      <Table rowKey="id" pagination={false} scroll={{ x: 900 }} style={{ width: '100%' }} dataSource={channels.slice(0, 5)} columns={columns} rowSelection={{ selectedRowKeys: keys, onChange: (k) => setKeys(k.map(String)) }} />
      <BulkAction inline count={keys.length} unit="kênh" onClear={() => setKeys([])}>
        <Button appearance="soft">Gắn thẻ</Button>
        <Button appearance="soft">Chia sẻ</Button>
        <Button appearance="soft" intent="danger">Xoá</Button>
      </BulkAction>
    </div>
  );
}
