import { useState } from 'react';
import { Button, DateRangePicker, DrilldownModal, lastDays, Table, type TableColumn } from '@wavegroup/design-system';
import { channels, type Channel } from './data';

const money = (n: number) => `$${n.toLocaleString('vi-VN')}`;
const projects = [
  { name: 'Nhạc cà phê', channels: channels.slice(0, 5) },
  { name: 'Nhạc ngủ', channels: channels.slice(5, 9) },
  { name: 'Nhạc cụ dân tộc', channels: channels.slice(9) },
];
const total = (list: Channel[]) => list.reduce((sum, c) => sum + c.views, 0);
const channelColumns: TableColumn<Channel>[] = [
  { title: 'Kênh', dataIndex: 'name' },
  { title: 'Lượt xem', dataIndex: 'views', width: 160, kind: 'number', render: (n: number) => n.toLocaleString('vi-VN'), sorter: (a, b) => a.views - b.views },
  { title: 'Doanh thu', key: 'revenue', width: 160, kind: 'number', render: (_, c) => money(Math.round(c.views / 300)) },
];

export default function Example() {
  const [open, setOpen] = useState(false);
  const [project, setProject] = useState(projects[0]);
  const [find, setFind] = useState('');
  const shown = project.channels.filter((c) => c.name.toLowerCase().includes(find.toLowerCase()));
  return (
    <>
      <Button appearance="outline" intent="neutral" onClick={() => setOpen(true)}>Xem kênh theo doanh thu</Button>
      <DrilldownModal
        open={open} onClose={() => setOpen(false)}
        title="Kênh theo doanh thu" description="Số liệu trong 28 ngày qua" updatedAt="Dữ liệu cập nhật lần cuối vào lúc 09:00 31/12/2026"
        toolbar={<DateRangePicker defaultValue={lastDays(28)} quickRanges />}
        list={{
          title: `Dự án (${projects.length})`,
          children: (
            <Table
              type="dashboard" rowKey="name" pagination={false} dataSource={projects} activeRowKey={project.name} onRowClick={setProject}
              columns={[{ title: 'Dự án', dataIndex: 'name' }, { title: 'Doanh thu', key: 'revenue', width: 160, kind: 'number', render: (_, p) => money(Math.round(total(p.channels) / 300)) }]}
            />
          ),
        }}
        detail={{
          title: `Kênh (${shown.length})`,
          search: { value: find, onChange: setFind, placeholder: 'Tìm kênh' },
          children: <Table type="dashboard" rowKey="id" dataSource={shown} columns={channelColumns} />,
        }}
      />
    </>
  );
}
