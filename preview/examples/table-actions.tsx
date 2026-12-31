import { useState, type Key } from 'react';
import { Trash2 } from 'lucide-react';
import { ConfirmModal, IconButton, Table } from '@wavegroup/design-system';
import { channels, columns, type Channel } from './data';

export default function Example() {
  const [rows, setRows] = useState(channels);
  const [selected, setSelected] = useState<Key[]>(['KENH-002']);
  const [target, setTarget] = useState<Channel>();
  const [open, setOpen] = useState(false);

  const remove = () => {
    setRows(rows.filter((row) => row !== target));
    setSelected(selected.filter((key) => key !== target?.id));
    setOpen(false);
  };

  return (
    <>
      <Table
        rowKey="id"
        scroll={{ x: 1000 }}
        rowSelection={{ selectedRowKeys: selected, onChange: setSelected }}
        dataSource={rows}
        columns={[
          ...columns,
          {
            kind: 'action',
            render: (_, row) => (
              <IconButton
                size="small"
                appearance="ghost"
                intent="danger"
                aria-label={`Xoá ${row.name}`}
                icon={<Trash2 size={16} strokeWidth={1.5} />}
                onClick={() => { setTarget(row); setOpen(true); }}
              />
            ),
          },
        ]}
      />
      <ConfirmModal
        open={open}
        intent="danger"
        title={`Xoá kênh ${target?.name}?`}
        description="Kênh và lịch sử đăng tải sẽ bị xoá, không lấy lại được."
        onClose={() => setOpen(false)}
        onConfirm={remove}
      />
    </>
  );
}
