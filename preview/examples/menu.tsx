import { ChartColumn, Disc3, ListMusic, Radio, Settings } from 'lucide-react';
import type { SidebarItem } from '@wavegroup/design-system';

const I = { size: 16, strokeWidth: 1.5 };

export const menu: SidebarItem[] = [
  { key: 'dashboard', label: 'Tổng quan', icon: <ChartColumn {...I} /> },
  {
    key: 'channel', label: 'Quản lý kênh', icon: <Radio {...I} />,
    children: [{ key: 'channels', label: 'Danh sách kênh' }, { key: 'schedule', label: 'Lịch đăng' }, { group: 'Thiết lập' }, { key: 'tags', label: 'Tag của kênh' }],
  },
  { key: 'music', label: 'Kho nhạc', icon: <ListMusic {...I} />, children: [{ key: 'songs', label: 'Bản nhạc' }, { key: 'playlists', label: 'Playlist' }] },
  { key: 'release', label: 'Phát hành', icon: <Disc3 {...I} /> },
  { key: 'settings', label: 'Cài đặt', icon: <Settings {...I} /> },
];
