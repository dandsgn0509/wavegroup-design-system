import { Form } from 'antd';
import { Button, Input } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Form layout="vertical" style={{ width: '100%' }}>
      <Form.Item label="Tên kênh" name="name" rules={[{ required: true, message: 'Nhập tên kênh' }]}>
        <Input placeholder="Jazz Cafe" />
      </Form.Item>
      <Button htmlType="submit">Tạo kênh</Button>
    </Form>
  );
}
