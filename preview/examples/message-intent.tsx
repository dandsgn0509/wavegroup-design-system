import { Button, useMessage } from '@wavegroup/design-system';

export default function Example() {
  const message = useMessage();
  const upload = () => {
    const done = message.loading('Đang tải bản nhạc lên');
    setTimeout(() => { done(); message.success('Đã tải lên Mưa bên hiên'); }, 1500);
  };
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--wg-spacing-small)' }}>
      <Button appearance="outline" intent="neutral" onClick={() => message.info('Bản nhạc này đã có trong album')}>Thông tin</Button>
      <Button appearance="outline" intent="neutral" onClick={() => message.warning('Bìa album hơi mờ')}>Cảnh báo</Button>
      <Button appearance="outline" intent="neutral" onClick={() => message.error('Chưa lưu được, hãy thử lại')}>Lỗi</Button>
      <Button appearance="outline" intent="neutral" onClick={upload}>Đang chạy</Button>
    </div>
  );
}
