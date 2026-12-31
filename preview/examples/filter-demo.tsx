import { useState } from 'react';
import { ListFilter } from 'lucide-react';
import {
  Button, FilterBulkSearch, FilterDateRange, FilterField, FilterPanel, FilterSummary, FilterTier, InputRange, MultiSelect,
  type DateRange, type FilterChip, type NumberRange,
} from '@wavegroup/design-system';

type Values = { status: string[]; genre: string[]; ids: string[]; created: DateRange; views: NumberRange };
const EMPTY: Values = { status: [], genre: [], ids: [], created: null, views: [null, null] };
const list = (names: string[]) => names.map((name) => ({ value: name, label: name }));
const hasRange = (v: Values) => v.views.some((n) => n !== null);

export default function Example() {
  const [open, setOpen] = useState(true);
  const [applied, setApplied] = useState(EMPTY);
  const [draft, setDraft] = useState(EMPTY);
  const set = (part: Partial<Values>) => setDraft((d) => ({ ...d, ...part }));
  const drop = (part: Partial<Values>) => { set(part); setApplied((d) => ({ ...d, ...part })); };

  const chips: FilterChip[] = [
    ...(applied.status.length ? [{ key: 'status', label: `Trạng thái: ${applied.status.join(', ')}`, onRemove: () => drop({ status: [] }) }] : []),
    ...(applied.genre.length ? [{ key: 'genre', label: `Thể loại: ${applied.genre.join(', ')}`, onRemove: () => drop({ genre: [] }) }] : []),
    ...(applied.ids.length ? [{ key: 'ids', label: `ID kênh: ${applied.ids.length}`, onRemove: () => drop({ ids: [] }) }] : []),
    ...(applied.created ? [{ key: 'created', label: `Ngày tạo: ${applied.created.map((d) => d?.format('DD/MM/YYYY')).join(' - ')}`, onRemove: () => drop({ created: null }) }] : []),
    ...(hasRange(applied) ? [{ key: 'views', label: `Lượt xem: ${applied.views.map((n) => n?.toLocaleString('vi-VN') ?? '...').join(' - ')}`, onRemove: () => drop({ views: [null, null] }) }] : []),
  ];

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: 'var(--wg-spacing-small) var(--wg-spacing-extra-large)' }}>
        <Button appearance="outline" intent="neutral" icon={<ListFilter size={16} strokeWidth={1.5} />} aria-expanded={open} onClick={() => setOpen(!open)}>Bộ lọc</Button>
      </div>
      <FilterSummary chips={chips} onClearAll={() => { setApplied(EMPTY); setDraft(EMPTY); }} onOpen={open ? undefined : () => setOpen(true)} />
      <FilterPanel open={open} onCollapse={() => setOpen(false)} dirty={draft !== applied} canReset={draft !== EMPTY} onApply={() => setApplied(draft)} onReset={() => setDraft(EMPTY)}>
        <FilterTier title="Kênh" count={3} active={[draft.status, draft.genre, draft.ids].filter((v) => v.length).length}>
          <FilterField label="Trạng thái" active={!!draft.status.length} onClear={() => set({ status: [] })}>
            <MultiSelect aria-label="Trạng thái" maxTagCount="responsive" placeholder="Tất cả" options={list(['Đang hoạt động', 'Tạm dừng', 'Đã khóa'])} value={draft.status} onChange={(v) => set({ status: v.map(String) })} />
          </FilterField>
          <FilterField label="Thể loại" active={!!draft.genre.length} onClear={() => set({ genre: [] })}>
            <MultiSelect aria-label="Thể loại" searchable maxTagCount="responsive" placeholder="Tất cả" options={list(['Lofi', 'Jazz', 'Nhạc phim', 'Đàn tranh'])} value={draft.genre} onChange={(v) => set({ genre: v.map(String) })} />
          </FilterField>
          <FilterField label="Tìm hàng loạt" active={!!draft.ids.length}>
            <FilterBulkSearch value={draft.ids.length ? { label: `ID kênh · ${draft.ids.length} ID`, missing: 1 } : undefined} onOpen={() => set({ ids: ['KENH-001', 'KENH-002', 'KENH-099'] })} onClear={() => set({ ids: [] })} />
          </FilterField>
        </FilterTier>
        <FilterTier title="Thời gian và số liệu" count={2} active={Number(!!draft.created) + Number(hasRange(draft))}>
          <FilterField label="Ngày tạo" active={!!draft.created} onClear={() => set({ created: null })}>
            <FilterDateRange value={draft.created} onChange={(created) => set({ created })} />
          </FilterField>
          <FilterField label="Lượt xem" active={hasRange(draft)} onClear={() => set({ views: [null, null] })}>
            <InputRange min={0} value={draft.views} onChange={(views) => set({ views })} />
          </FilterField>
        </FilterTier>
      </FilterPanel>
    </>
  );
}
