import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CircleMinus, CirclePlus, EllipsisVertical, Eye, Film, Flame, Folder, Image, Layers, Maximize, Music, Pause, Play, Plus, Video, Volume2, VolumeX } from 'lucide-react';
import { Checkbox } from './Checkbox';
import { DropdownMenu, type MenuItem } from './DropdownMenu';

const I = { size: 16, strokeWidth: 1.5, 'aria-hidden': true } as const;
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');
const clock = (s: number) => {
  const t = Math.max(0, Math.floor(s || 0)), h = Math.floor(t / 3600), m = String(Math.floor(t / 60) % 60).padStart(2, '0'), x = String(t % 60).padStart(2, '0');
  return h ? `${h}:${m}:${x}` : `${m}:${x}`;
};
/** Chưa có dữ liệu sóng thì vẽ sóng cố định theo tên */
const fakePeaks = (seed: string, n: number) => {
  let h = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return Array.from({ length: n }, () => { h = (h * 1664525 + 1013904223) >>> 0; return 0.25 + (h / 2 ** 32) * 0.75; });
};
export type WaveformProps = { /** Độ cao từng cột, 0 đến 1 */ peaks: number[]; /** Phần đã phát, 0 đến 1 */ progress?: number };
export const Waveform = ({ peaks, progress = 0 }: WaveformProps) => (
  <span className="wg-wave" aria-hidden>{peaks.map((p, i) => <i key={i} className={i / peaks.length < progress ? 'is-played' : undefined} style={{ height: `${p * 100}%` }} />)}</span>
);

export type ResourceType = 'image' | 'video' | 'music';
const TYPE = { image: Image, video: Video, music: Music } as const;
export type ResourceCardProps = {
  type: ResourceType;
  name: string;
  /** Định dạng · Thông số · Dung lượng */
  meta: ReactNode;
  /** Ảnh đại diện, nhạc không cần */
  thumbnail?: string;
  /** Số lần đã dùng */
  usage?: number;
  /** Thời lượng tính bằng giây */
  duration?: number;
  peaks?: number[];
  /** Tên dự án gốc */
  project?: string;
  /** Số thư mục đang chứa, bấm để xem */
  folders?: number;
  onOpenFolders?: () => void;
  selected?: boolean;
  onSelect?: (selected: boolean) => void;
  menu?: MenuItem[];
  onOpen?: () => void;
};
export function ResourceCard({ type, name, meta, thumbnail, usage, duration, peaks, project, folders, onOpenFolders, selected, onSelect, menu, onOpen }: ResourceCardProps) {
  const Icon = TYPE[type];
  return (
    <article className={cx('wg-res', `wg-res--${type}`, selected && 'is-selected')}>
      <div className="wg-res__thumb">
        {type === 'music' ? <Music className="wg-res__note" size={32} strokeWidth={1.5} aria-hidden /> : thumbnail && <img src={thumbnail} alt="" loading="lazy" />}
        <button type="button" className="wg-res__open" aria-label={`Mở ${name}`} onClick={onOpen} />
        <div className="wg-res__top">
          {onSelect && <span className="wg-res__check"><Checkbox checked={selected} onChange={(e) => onSelect(e.target.checked)} aria-label={`Chọn ${name}`} /></span>}
          {type === 'music' && usage !== undefined && <small className="wg-res__badge"><Flame size={12} strokeWidth={1.5} aria-label="Đã dùng" />{usage}</small>}
          {menu && <DropdownMenu items={menu} placement="bottomRight"><button type="button" className="wg-res__btn" aria-label={`Thao tác với ${name}`}><EllipsisVertical {...I} /></button></DropdownMenu>}
        </div>
        {type === 'video' && <span className="wg-res__play"><Play {...I} /></span>}
        {type === 'music'
          ? <div className="wg-res__player"><Play {...I} /><Waveform peaks={peaks ?? fakePeaks(name, 32)} />{duration !== undefined && <small>{clock(duration)}</small>}</div>
          : <div className="wg-res__bottom">{usage !== undefined && <small className="wg-res__badge"><Flame size={12} strokeWidth={1.5} aria-label="Đã dùng" />{usage}</small>}{duration !== undefined && <small className="wg-res__badge">{clock(duration)}</small>}</div>}
      </div>
      <div className="wg-res__info">
        <strong title={name}>{name}</strong>
        <p><Icon {...I} /><span>{meta}</span></p>
        {project && <p><Folder {...I} /><span>Dự án gốc: {project}</span></p>}
        {folders !== undefined && <button type="button" onClick={onOpenFolders}><Layers {...I} />Có trong {folders} thư mục</button>}
      </div>
    </article>
  );
}

export type ResourceTileProps = { type: 'image' | 'video'; name: string; thumbnail?: string; onPreview?: () => void; onAdd?: () => void; /** Nút tròn nhỏ ở góc trên trái */ actions?: ReactNode };
/** Ô ảnh hoặc video trong lưới chọn tài nguyên, rê chuột để xem hoặc thêm */
export const ResourceTile = ({ type, name, thumbnail, onPreview, onAdd, actions }: ResourceTileProps) => (
  <div className="wg-tile">
    {thumbnail && <img src={thumbnail} alt="" loading="lazy" />}
    <div className="wg-tile__top"><span>{actions}</span><i>{type === 'image' ? <Image {...I} /> : <Film {...I} />}</i></div>
    <strong title={name}>{name}</strong>
    <div className="wg-tile__hover">
      {onPreview && <button type="button" className="wg-res__btn" aria-label={`Xem ${name}`} onClick={onPreview}>{type === 'image' ? <Eye {...I} /> : <Play {...I} />}</button>}
      {onAdd && <button type="button" className="wg-res__btn" aria-label={`Thêm ${name}`} onClick={onAdd}><Plus {...I} /></button>}
    </div>
  </div>
);
/** Nút nhỏ đặt trên ảnh, video */
export const ResourceButton = ({ icon, danger, ...rest }: { icon: ReactNode; danger?: boolean; 'aria-label': string; onClick?: () => void }) => (
  <button type="button" {...rest} className={cx('wg-res__btn', danger && 'wg-res__btn--danger')}>{icon}</button>
);

export type MusicRowProps = {
  name: string;
  /** Thời lượng tính bằng giây */
  duration: number;
  bpm?: number;
  size?: string;
  /** File nhạc. Bỏ trống thì nút phát bị ẩn */
  src?: string;
  peaks?: number[];
  /** Đã chọn: bỏ sóng nhạc, nút đổi thành bớt ra */
  selected?: boolean;
  onToggle: () => void;
};
/** Bấm nghe cái này thì cái đang phát dừng lại */
let playing: HTMLMediaElement | null = null;
const solo = (el: HTMLMediaElement) => { if (playing !== el) playing?.pause(); playing = el; };

export function MusicRow({ name, duration, bpm, size, src, peaks, selected, onToggle }: MusicRowProps) {
  const audio = useRef<HTMLAudioElement>(null);
  const [at, setAt] = useState(0);
  const [on, setOn] = useState(false);
  return (
    <div className="wg-music">
      <button type="button" className="wg-music__pick" aria-label={selected ? `Bỏ ${name}` : `Thêm ${name}`} onClick={onToggle}>{selected ? <CircleMinus {...I} /> : <CirclePlus {...I} />}</button>
      {!selected && src && <button type="button" className="wg-music__play" aria-label={on ? `Dừng ${name}` : `Nghe ${name}`} onClick={() => (on ? audio.current?.pause() : audio.current?.play().catch(() => {}))}>{on ? <Pause {...I} /> : <Play {...I} />}</button>}
      <div><strong title={name}>{name}</strong><small>{[clock(duration), bpm && `${bpm} BPM`, size].filter(Boolean).join(' | ')}</small></div>
      {!selected && <div className="wg-music__wave"><small>{clock(at)}</small><Waveform peaks={peaks ?? fakePeaks(name, 96)} progress={at / duration} /><small>{clock(duration)}</small></div>}
      {src && <audio ref={audio} src={src} preload="none" onPlay={(e) => { solo(e.currentTarget); setOn(true); }} onPause={() => setOn(false)} onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)} onEnded={() => { setOn(false); setAt(0); }} />}
    </div>
  );
}

export type VideoPlayerProps = { src: string; poster?: string; title: string };
export function VideoPlayer({ src, poster, title }: VideoPlayerProps) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [s, set] = useState({ on: false, at: 0, all: 0, muted: false });
  useEffect(() => { set({ on: false, at: 0, all: 0, muted: false }); }, [src]);
  const toggle = () => (video.current?.paused ? void video.current.play().catch(() => {}) : video.current?.pause());
  const sync = () => { const v = video.current; if (v) set({ on: !v.paused, at: v.currentTime, all: Number.isFinite(v.duration) ? v.duration : 0, muted: v.muted }); };
  return (
    <div ref={box} className="wg-video" role="group" aria-label={title}>
      <video ref={video} src={src} poster={poster} preload="metadata" playsInline onClick={toggle} onPlay={(e) => { solo(e.currentTarget); sync(); }} onPause={sync} onTimeUpdate={sync} onLoadedMetadata={sync} onDurationChange={sync} onVolumeChange={sync} />
      <div>
        <input type="range" min={0} max={s.all || 1} step={0.1} value={s.at} aria-label="Tua" aria-valuetext={clock(s.at)} style={{ backgroundSize: `${s.all ? (s.at / s.all) * 100 : 0}% 100%` }} onChange={(e) => { if (video.current) video.current.currentTime = Number(e.target.value); }} />
        <p>
          <button type="button" aria-label={s.on ? 'Dừng' : 'Phát'} onClick={toggle}>{s.on ? <Pause {...I} /> : <Play {...I} />}</button>
          <button type="button" aria-label={s.muted ? 'Bật tiếng' : 'Tắt tiếng'} onClick={() => { if (video.current) video.current.muted = !s.muted; }}>{s.muted ? <VolumeX {...I} /> : <Volume2 {...I} />}</button>
          <span>{clock(s.at)} / {clock(s.all)}</span>
          <button type="button" aria-label="Toàn màn hình" onClick={() => (document.fullscreenElement ? void document.exitFullscreen() : void box.current?.requestFullscreen())}><Maximize {...I} /></button>
        </p>
      </div>
    </div>
  );
}
