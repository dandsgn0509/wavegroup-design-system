import { Breadcrumb } from '@wavegroup/design-system';

const back = () => {};

export default function Example() {
  return (
    <Breadcrumb
      items={[
        { label: 'Kho nhạc', onClick: back },
        { label: 'Lofi', onClick: back },
        { label: 'Mùa mưa 2026', onClick: back },
        { label: 'Album Đêm muộn', onClick: back },
        { label: 'Mưa bên hiên' },
      ]}
    />
  );
}
