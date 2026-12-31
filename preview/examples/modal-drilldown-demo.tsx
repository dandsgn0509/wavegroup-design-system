import { useState } from 'react';
import {
  Button, DrilldownModal, FilterField, FilterPanel, FilterSummary, FilterTier, InputRange, MultiSelect, Table, useMessage,
  type NumberRange, type TableColumn,
} from '@wavegroup/design-system';
import { channels, type Channel } from './data';

const money = (n: number) => `$${n.toLocaleString('vi-VN')}`;
const has = (name: string, find: string) => name.toLowerCase().includes(find.trim().toLowerCase());
const total = (list: Channel[]) => list.reduce((sum, c) => sum + c.views, 0);
const projects = [
  { name: 'Nhạc cà phê', channels: channels.slice(0, 5) },
  { name: 'Nhạc ngủ', channels: channels.slice(5, 9) },
  { name: 'Nhạc cụ dân tộc', channels: channels.slice(9) },
];
const channelColumns: TableColumn<Channel>[] = [
  { title: 'Kênh', dataIndex: 'name' },
  { title: 'Lượt xem', dataIndex: 'views', width: 160, kind: 'number', render: (n: number) => n.toLocaleString('vi-VN'), sorter: (a, b) => a.views - b.views },
  { title: 'Doanh thu', key: 'revenue', width: 160, kind: 'number', render: (_, c) => money(Math.round(c.views / 300)), sorter: (a, b) => a.views - b.views },
];

type Filter = { status: string[]; views: NumberRange };
const EMPTY: Filter = { status: [], views: [null, null] };
const hasViews = (f: Filter) => f.views.some((n) => n !== null);

export default function Example() {
  const message = useMessage();
  const [open, setOpen] = useState(false);
  const [project, setProject] = useState(projects[0]);
  const [find, setFind] = useState({ project: '', channel: '' });
  const [filtering, setFiltering] = useState(false);
  const [applied, setApplied] = useState(EMPTY);
  const [draft, setDraft] = useState(EMPTY);
  const set = (part: Partial<Filter>) => setDraft((f) => ({ ...f, ...part }));
  const drop = (part: Partial<Filter>) => { set(part); setApplied((f) => ({ ...f, ...part })); };

  const shownProjects = projects.filter((p) => has(p.name, find.project));
  const [from, to] = applied.views;
  const shown = project.channels.filter((c) =>
    has(c.name, find.channel) && (!applied.status.length || applied.status.includes(c.status)) && c.views >= (from ?? 0) && c.views <= (to ?? Infinity));
  const chips = [
    ...(applied.status.length ? [{ key: 'status', label: `Trạng thái: ${applied.status.join(', ')}`, onRemove: () => drop({ status: [] }) }] : []),
    ...(hasViews(applied) ? [{ key: 'views', label: `Lượt xem: ${applied.views.map((n) => n?.toLocaleString('vi-VN') ?? '...').join(' - ')}`, onRemove: () => drop({ views: [null, null] }) }] : []),
  ];
  const copyAll = () => navigator.clipboard.writeText(shown.map((c) => c.name).join('\n'))
    .then(() => message.success(`Đã sao chép ${shown.length} kênh`), () => message.error('Trình duyệt chặn sao chép'));

  return (
    <>
      <Button appearance="outline" intent="neutral" onClick={() => setOpen(true)}>Xem kênh theo doanh thu</Button>
      <DrilldownModal
        open={open} onClose={() => setOpen(false)}
        title="Kênh theo doanh thu" description="Số liệu trong 28 ngày qua" updatedAt="Dữ liệu cập nhật lần cuối vào lúc 09:00 31/12/2026"
        list={{
          title: `Dự án (${shownProjects.length})`,
          search: { value: find.project, onChange: (v) => setFind({ ...find, project: v }), placeholder: 'Tìm dự án' },
          children: (
            <Table
              type="dashboard" rowKey="name" pagination={false} dataSource={shownProjects} activeRowKey={project.name} onRowClick={setProject}
              columns={[
                { title: 'Dự án', dataIndex: 'name' },
                { title: 'Doanh thu', key: 'revenue', width: 160, kind: 'number', render: (_, p) => money(Math.round(total(p.channels) / 300)), sorter: (a, b) => total(a.channels) - total(b.channels) },
              ]}
            />
          ),
        }}
        detail={{
          title: `Kênh (${shown.length})`,
          search: { value: find.channel, onChange: (v) => setFind({ ...find, channel: v }), placeholder: 'Tìm kênh' },
          onFilter: () => setFiltering(!filtering),
          filtering: filtering || chips.length > 0,
          onCopyAll: copyAll,
          filterPanel: (
            <>
              <FilterSummary chips={chips} onClearAll={() => { setApplied(EMPTY); setDraft(EMPTY); }} onOpen={filtering ? undefined : () => setFiltering(true)} />
              <FilterPanel layout="modal" open={filtering} onCollapse={() => setFiltering(false)} dirty={draft !== applied} canReset={draft !== EMPTY} onApply={() => setApplied(draft)} onReset={() => setDraft(EMPTY)}>
                <FilterTier title="Kênh" count={2} active={Number(draft.status.length > 0) + Number(hasViews(draft))}>
                  <FilterField label="Trạng thái" active={!!draft.status.length} onClear={() => set({ status: [] })}>
                    <MultiSelect aria-label="Trạng thái" maxTagCount="responsive" placeholder="Tất cả" options={['Đang hoạt động', 'Tạm dừng', 'Đã khóa'].map((v) => ({ value: v, label: v }))} value={draft.status} onChange={(v) => set({ status: v.map(String) })} />
                  </FilterField>
                  <FilterField label="Lượt xem" active={hasViews(draft)} onClear={() => set({ views: [null, null] })}>
                    <InputRange min={0} value={draft.views} onChange={(views) => set({ views })} />
                  </FilterField>
                </FilterTier>
              </FilterPanel>
            </>
          ),
          children: <Table type="dashboard" rowKey="id" dataSource={shown} columns={channelColumns} />,
        }}
      />
    </>
  );
}
