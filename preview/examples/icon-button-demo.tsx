import { Download } from 'lucide-react';
import { IconButton } from '@wavegroup/design-system';

export default function Example() {
  return <IconButton aria-label="Tải bản nhạc" icon={<Download size={16} strokeWidth={1.5} />} />;
}
