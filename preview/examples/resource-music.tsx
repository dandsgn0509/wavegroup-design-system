import { useState } from 'react';
import { MusicRow } from '@wavegroup/design-system';
import song from '../media/song.mp3';

const songs = [{ name: 'Mưa bên hiên', bpm: 92, size: '48 KB' }, { name: 'Đêm muộn', bpm: 78, size: '48 KB' }, { name: 'Guitar bên hồ', bpm: 104, size: '48 KB' }];

export default function Example() {
  const [picked, setPicked] = useState(['Đêm muộn']);
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-large)', width: '100%' }}>
      {songs.map((s) => (
        <MusicRow key={s.name} {...s} src={song} duration={12} selected={picked.includes(s.name)} onToggle={() => setPicked(picked.includes(s.name) ? picked.filter((n) => n !== s.name) : [...picked, s.name])} />
      ))}
    </div>
  );
}
