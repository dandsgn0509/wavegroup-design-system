import { Table } from '@wavegroup/design-system';
import { channels, columns } from './data';

export default function Example() {
  return <Table type="dashboard" rowKey="id" pagination={false} scroll={{ x: 720 }} dataSource={channels.slice(0, 5)} columns={columns.slice(0, 4)} />;
}
