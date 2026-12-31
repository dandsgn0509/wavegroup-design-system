import { UploadArea } from '@wavegroup/design-system';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-large)' }}>
      <UploadArea error="Sai định dạng: bia-album.psd." onFiles={() => {}} />
      <UploadArea disabled hint="Bạn không có quyền thêm nhạc vào album này." onFiles={() => {}} />
    </div>
  );
}
