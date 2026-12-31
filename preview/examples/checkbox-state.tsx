import { Flex } from 'antd';
import { Checkbox } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Flex vertical gap="small">
      <Checkbox>Chưa chọn</Checkbox>
      <Checkbox defaultChecked>Đã chọn</Checkbox>
      <Checkbox indeterminate>Chọn một phần</Checkbox>
      <Checkbox disabled>Bị khóa</Checkbox>
      <Checkbox disabled checked>Đã chọn, bị khóa</Checkbox>
    </Flex>
  );
}
