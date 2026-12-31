// ?spec: dựng các biến thể cần đo, dùng cho tests/
import { MoreVertical, Music, Plus } from 'lucide-react';
import {
  AddTag, Button, Checkbox, ConfirmModal, IconButton, Input, Modal, MultiSelect, Pagination, PasswordInput, SearchInput,
  Select, Table, Tag, TAG_COLORS, TextArea, WgProvider,
  type ButtonAppearance, type ButtonIntent, type ButtonSize, type ModalSize, type TableColumn, type WgMode,
} from '@wavegroup/design-system';
import { channels as CHANNELS, columns, type Channel } from './examples/data';

const I = { size: 16, strokeWidth: 1.5 };
const APPEARANCES: ButtonAppearance[] = ['solid', 'soft', 'outline', 'ghost', 'link'];
const INTENTS: ButtonIntent[] = ['brand', 'neutral', 'danger'];
const SIZES: ButtonSize[] = ['large', 'medium', 'small'];
const COLS: TableColumn<Channel>[] = [{ title: 'Mã kênh', dataIndex: 'id', width: 160 }, ...columns];

export function Spec() {
  const mode = (new URLSearchParams(location.search).get('mode') as WgMode) ?? 'light';
  return (
    <WgProvider mode={mode}>
      <div style={{ padding: 24, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {APPEARANCES.flatMap((a) => INTENTS.flatMap((i) => SIZES.flatMap((s) => [false, true].map((d) => (
          <Button key={a + i + s + d} data-k={`button|${a}|${i}|${s}|${d ? 'disabled' : 'on'}`} appearance={a} intent={i} size={s} disabled={d}>Button</Button>
        )))))}
        {(['solid', 'soft', 'outline', 'ghost'] as const).flatMap((a) => INTENTS.flatMap((i) => SIZES.flatMap((s) => [false, true].map((d) => (
          <IconButton key={a + i + s + d} aria-label="x" data-k={`icon|${a}|${i}|${s}|${d ? 'disabled' : 'on'}`} appearance={a} intent={i} size={s} disabled={d} icon={<Plus {...I} />} />
        )))))}
        {TAG_COLORS.map((c) => <Tag key={c} data-k={`tag|${c}`} color={c} icon={<Music {...I} />} closable>Tag</Tag>)}
        <Tag data-k="tag|input" size="input" icon={<Music {...I} />} closable>Tag</Tag>
        <AddTag data-k="addtag">Add tag</AddTag>
      </div>
      <div style={{ padding: 24, width: 300, display: 'grid', gap: 16 }}>
        {(['on', 'error', 'disabled'] as const).flatMap((st) => ['', 'Input text'].map((v) => {
          const p = { placeholder: 'Input text', defaultValue: v, disabled: st === 'disabled', status: st === 'error' ? ('error' as const) : undefined };
          const k = `${st}|${v ? 'filled' : 'empty'}`;
          return [
            <Input key={'i' + k} data-k={`input|${k}`} {...p} />,
            <SearchInput key={'s' + k} data-k={`search|${k}`} {...p} />,
            <PasswordInput key={'p' + k} data-k={`password|${k}`} {...p} />,
            <TextArea key={'t' + k} data-k={`textarea|${k}`} {...p} showCount maxLength={200} />,
            <div key={'se' + k} data-k={`select|${k}`}><Select options={[{ value: 'a', label: 'Select option' }]} placeholder="Select option" defaultValue={v ? 'a' : undefined} disabled={p.disabled} status={p.status} /></div>,
            <div key={'ms' + k} data-k={`multi|${k}`}><MultiSelect options={[{ value: 'a', label: 'Design' }, { value: 'b', label: 'Product' }]} placeholder="Select options" defaultValue={v ? ['a', 'b'] : []} disabled={p.disabled} status={p.status} /></div>,
          ];
        }))}
      </div>
      <div style={{ width: 1200 }}>
        {(['default', 'dashboard'] as const).map((t) => (
          <div key={t} data-k={`table|${t}`}>
            <Table<Channel> type={t} rowKey="id" rowSelection={t === 'default' ? { defaultSelectedRowKeys: ['KENH-002'] } : undefined} dataSource={CHANNELS} columns={[...COLS, { kind: 'action', title: '', render: () => <MoreVertical {...I} /> }]} pagination={t === 'default' ? {} : false} />
          </div>
        ))}
        {[1, 2, 3].map((n) => <div key={n} data-k={`page|${n}`}><Pagination current={n} pageSize={10} total={30} selectedCount={0} onChange={() => {}} /></div>)}
        <Checkbox>x</Checkbox>
      </div>
      <SpecModal />
    </WgProvider>
  );
}
function SpecModal() {
  const q = new URLSearchParams(location.search).get('modal');
  if (!q) return null;
  const p = { open: true, onClose: () => {}, title: 'Tiêu đề', description: 'Mô tả ngắn' };
  return q === 'default' || q === 'danger' ? <ConfirmModal {...p} intent={q} /> : <Modal {...p} size={Number(q) as ModalSize}><div style={{ height: 100 }} /></Modal>;
}
