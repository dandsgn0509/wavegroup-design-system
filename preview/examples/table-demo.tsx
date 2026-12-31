import { Table } from '@wavegroup/design-system';
import { channels, columns } from './data';

export default function Example() {
  return <Table rowKey="id" scroll={{ x: 720 }} dataSource={channels} columns={columns.filter((c) => c.dataIndex !== 'videos')} pagination={{ defaultPageSize: 5, pageSizeOptions: [5, 10, 20] }} />;
}
