import { VideoPlayer } from '@wavegroup/design-system';
import jazz from '../media/jazz.jpg';
import clip from '../media/clip.mp4';

export default function Example() {
  return <div style={{ width: '100%', maxWidth: 560 }}><VideoPlayer src={clip} poster={jazz} title="Sóng nhạc Mưa bên hiên" /></div>;
}
