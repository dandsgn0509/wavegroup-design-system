import { useState } from 'react';
import { Form } from 'antd';
import { Button, Input, Modal, Select, TextArea } from '@wavegroup/design-system';

const genres = ['Deep House', 'Lofi', 'Nhạc phim', 'Đàn tranh'].map((name) => ({ value: name, label: name }));

export default function Example() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button appearance="outline" intent="neutral" onClick={() => setOpen(true)}>Tạo kênh</Button>
      <Modal open={open} onClose={close} onConfirm={close} title="Tạo kênh" description="Kênh mới sẽ ở trạng thái Tạm dừng" confirmText="Tạo kênh">
        <Form layout="vertical">
          <Form.Item label="Tên kênh" name="name"><Input placeholder="Nhập tên kênh" /></Form.Item>
          <Form.Item label="Thể loại" name="genre"><Select searchable options={genres} placeholder="Chọn thể loại" /></Form.Item>
          <Form.Item label="Mô tả" name="note"><TextArea showCount maxLength={200} placeholder="Nhập mô tả kênh" /></Form.Item>
        </Form>
      </Modal>
    </>
  );
}
