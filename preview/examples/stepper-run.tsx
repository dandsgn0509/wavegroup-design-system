import { RunSteps } from '@wavegroup/design-system';

const open = () => {};

export default function Example() {
  return (
    <RunSteps
      steps={[
        { label: 'Lời nhạc', state: 'done', onClick: open },
        { label: 'Duyệt ảnh', state: 'review', onClick: open },
        { label: 'Tạo nhạc', state: 'running', onClick: open, onCancel: open },
        { label: 'Phụ đề', state: 'error', onClick: open },
        { label: 'Render', state: 'waiting', onClick: open },
      ]}
    />
  );
}
