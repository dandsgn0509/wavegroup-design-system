import { UploadItem } from '@wavegroup/design-system';

const act = () => {};

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-large)' }}>
      <UploadItem name="mua-ben-hien.wav" size={24_640_000} onRemove={act} />
      <UploadItem name="dem-muon-lofi.mp3" size={8_300_000} status="uploading" percent={55} onRemove={act} />
      <UploadItem name="guitar-ben-ho.mp3" size={6_100_000} status="error" onRetry={act} onRemove={act} />
    </div>
  );
}
