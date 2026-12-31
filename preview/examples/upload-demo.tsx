import { useState } from 'react';
import { UploadArea, UploadItem } from '@wavegroup/design-system';

export default function Example() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-large)' }}>
      <UploadArea accept=".mp3,.wav" maxSize={50} hint={'Tải được nhiều tệp cùng lúc.\nNhận MP3, WAV, tối đa 50 MB mỗi tệp.'} onFiles={(more) => setFiles([...files, ...more])} />
      {files.map((f, i) => <UploadItem key={i} name={f.name} size={f.size} onRemove={() => setFiles(files.filter((x) => x !== f))} />)}
    </div>
  );
}
