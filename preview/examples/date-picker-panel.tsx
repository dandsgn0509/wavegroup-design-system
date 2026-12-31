import { useRef } from 'react';
import dayjs from 'dayjs';
import { DateRangePicker, lastDays } from '@wavegroup/design-system';

// pinned-panel: lớp của trang tài liệu, giữ lịch nằm ngay dưới ô
const august: [dayjs.Dayjs, dayjs.Dayjs] = [dayjs('2026-08-24'), dayjs('2026-09-09')];

export default function Example() {
  const range = useRef<HTMLDivElement>(null);
  const quick = useRef<HTMLDivElement>(null);
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-extra-large)', overflowX: 'auto' }}>
      <div ref={range} className="pinned-panel" style={{ position: 'relative', width: 643, height: 336 }}>
        <DateRangePicker open style={{ width: 320 }} defaultValue={august} getPopupContainer={() => range.current!} />
      </div>
      <div ref={quick} className="pinned-panel" style={{ position: 'relative', width: 643, height: 336 }}>
        <DateRangePicker open quickRanges style={{ width: 320 }} defaultValue={lastDays(7)} getPopupContainer={() => quick.current!} />
      </div>
    </div>
  );
}
