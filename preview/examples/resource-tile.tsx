import { Trash2 } from 'lucide-react';
import { ResourceButton, ResourceTile } from '@wavegroup/design-system';
import lofi from '../media/lofi.jpg';
import piano from '../media/piano.jpg';

const act = () => {};

export default function Example() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 'var(--wg-spacing-large)', width: '100%' }}>
      <ResourceTile type="image" name="Bìa Piano ngủ ngon" thumbnail={piano} onPreview={act} onAdd={act} actions={<ResourceButton danger aria-label="Xoá Bìa Piano ngủ ngon" icon={<Trash2 size={16} strokeWidth={1.5} />} onClick={act} />} />
      <ResourceTile type="video" name="Loop Lofi mùa hè" thumbnail={lofi} onPreview={act} onAdd={act} />
    </div>
  );
}
