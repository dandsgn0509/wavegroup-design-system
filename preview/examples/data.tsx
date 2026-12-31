import { Tag, type TableColumn, type TagColor } from '@wavegroup/design-system';

export type Channel = { id: string; name: string; genre: string; videos: number; views: number; status: string };

const STATUS: Record<string, TagColor> = { 'Đang hoạt động': 'green', 'Tạm dừng': 'orange', 'Đã khóa': 'red' };

export const channels: Channel[] = [
  { id: 'KENH-001', name: 'Jazz Cafe', genre: 'Eurodance', videos: 24, views: 1284300, status: 'Đang hoạt động' },
  { id: 'KENH-002', name: 'Lofi Night', genre: 'Deep House', videos: 61, views: 1196880, status: 'Đang hoạt động' },
  { id: 'KENH-003', name: 'Piano Sleep', genre: 'Old Radio Swing', videos: 98, views: 1109460, status: 'Đang hoạt động' },
  { id: 'KENH-004', name: 'Rain Sounds', genre: 'Cozy Night Radio', videos: 45, views: 1022040, status: 'Tạm dừng' },
  { id: 'KENH-005', name: 'Deep Italiano', genre: 'Neon Disco Club', videos: 82, views: 934620, status: 'Đang hoạt động' },
  { id: 'KENH-006', name: 'Christmas Memory Lane', genre: 'Lofi', videos: 29, views: 847200, status: 'Đã khóa' },
  { id: 'KENH-007', name: 'Vintage Café Jazz', genre: 'Nhạc phim', videos: 66, views: 759780, status: 'Đang hoạt động' },
  { id: 'KENH-008', name: 'Neon Disco Club', genre: 'Đàn tranh', videos: 103, views: 672360, status: 'Đang hoạt động' },
  { id: 'KENH-009', name: 'Acoustic Sáng Chủ Nhật', genre: 'Eurodance', videos: 50, views: 584940, status: 'Tạm dừng' },
  { id: 'KENH-010', name: 'Bolero Đêm Khuya', genre: 'Deep House', videos: 87, views: 497520, status: 'Đang hoạt động' },
  { id: 'KENH-011', name: 'Synthwave Drive', genre: 'Old Radio Swing', videos: 34, views: 410100, status: 'Đang hoạt động' },
  { id: 'KENH-012', name: 'Guitar Bên Hồ', genre: 'Cozy Night Radio', videos: 71, views: 322680, status: 'Đang hoạt động' },
  { id: 'KENH-013', name: 'Violin Mùa Thu', genre: 'Neon Disco Club', videos: 108, views: 235260, status: 'Đã khóa' },
];

export const columns: TableColumn<Channel>[] = [
  { title: 'Tên kênh', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name, 'vi') },
  { title: 'Thể loại', dataIndex: 'genre', width: 160 },
  { title: 'Số video', dataIndex: 'videos', width: 160, kind: 'number', sorter: (a, b) => a.videos - b.videos },
  { title: 'Lượt xem', dataIndex: 'views', width: 160, kind: 'number', render: (n: number) => n.toLocaleString('vi-VN'), sorter: (a, b) => a.views - b.views },
  { title: 'Trạng thái', dataIndex: 'status', width: 160, render: (s: string) => <Tag color={STATUS[s]}>{s}</Tag> },
];
