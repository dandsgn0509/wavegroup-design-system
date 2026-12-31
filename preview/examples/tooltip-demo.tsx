import { Button, Tooltip } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Tooltip content="Chỉ tính bản nhạc đã công khai trong 28 ngày qua">
      <Button appearance="outline" intent="neutral">Rê chuột vào đây</Button>
    </Tooltip>
  );
}
