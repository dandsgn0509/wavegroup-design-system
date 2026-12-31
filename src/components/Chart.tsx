import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { ArrowUpRight, TriangleAlert } from 'lucide-react';
import { Tooltip, TooltipData, type TooltipRow } from './Tooltip';

/** Màu biểu đồ số 1 đến 13. Dùng lần lượt 1, 2, 3… để hai màu cạnh nhau luôn phân biệt được, kể cả với người mù màu. */
export const chartColor = (n: number) => `var(--wg-data-visualization-categorical-${String(n).padStart(2, '0')})`;
const num = (n: number) => n.toLocaleString('vi-VN');
const pct = (part: number, all: number) => `${(all ? (part / all) * 100 : 0).toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%`;
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

/** Mốc trục đẹp: 0, 25, 50, 75, 100 */
function scaleOf(max: number, steps = 5) {
  const raw = Math.max(max, 1) / steps;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = Math.max([1, 2, 2.5, 5, 10].find((k) => k * mag >= raw)! * mag, max > 1 ? 1 : 0.1);
  const n = Math.ceil(max / step) || 1;
  return { top: n * step, ticks: Array.from({ length: n + 1 }, (_, i) => i * step) };
}
/** Bảng số liệu cho trình đọc màn hình */
const Data = ({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) => (
  <table className="wg-chart__data"><thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody></table>
);

export type LegendItemProps = { label: ReactNode; color: string; value?: ReactNode };
export const LegendItem = ({ label, color, value }: LegendItemProps) => (
  <span className="wg-legend"><i style={{ background: color }} />{label}{value !== undefined && <small>{value}</small>}</span>
);

export type ChartCardProps = {
  title: ReactNode;
  /** Câu tóm tắt điều biểu đồ cho thấy */
  description?: ReactNode;
  /** Link hoặc ô chọn ở góc phải */
  action?: ReactNode;
  /** card có viền · flat không viền, dùng khi đã nằm trong khung khác */
  appearance?: 'card' | 'flat';
  legend?: LegendItemProps[];
  children: ReactNode;
  className?: string;
};
export const ChartCard = ({ title, description, action, appearance = 'card', legend, children, className }: ChartCardProps) => (
  <section className={cx('wg-chart-card', `wg-chart-card--${appearance}`, className)}>
    <div className="wg-chart-card__head"><div><strong>{title}</strong>{description && <p>{description}</p>}</div>{action}</div>
    {children}
    {legend && <div className="wg-chart-card__legend">{legend.map((l, i) => <LegendItem key={i} {...l} />)}</div>}
  </section>
);

export type KpiCardProps = {
  label: ReactNode;
  value: ReactNode;
  /** Giải thích con số, hoặc so với kỳ trước */
  meta?: ReactNode;
  /** Chấm báo cần chú ý */
  dot?: boolean;
  /** Lý do số liệu có thể thiếu, hiện khi rê vào icon cảnh báo */
  warning?: string;
  /** Có truyền thì cả thẻ bấm được để mở modal chi tiết */
  onClick?: () => void;
};
export function KpiCard({ label, value, meta, dot, warning, onClick }: KpiCardProps) {
  return (
    <div className={cx('wg-kpi', !!onClick && 'wg-kpi--link')}>
      <div className="wg-kpi__head">
        {dot && <i />}
        {onClick ? <button type="button" onClick={onClick}>{label}</button> : <span>{label}</span>}
        {warning && <Tooltip content={warning}><TriangleAlert className="wg-icon--warning" size={16} strokeWidth={1.5} aria-label={warning} /></Tooltip>}
        {onClick && <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />}
      </div>
      <b>{value}</b>
      {meta && <p>{meta}</p>}
    </div>
  );
}

export type ChartSeries = { label: string; color?: string };
export type ChartPoint = { label: string; /** Mỗi số ứng với một chuỗi trong series */ values: number[] };
type Frame = { data: ChartPoint[]; series: ChartSeries[]; /** Tên trục đứng */ yLabel?: string; /** Chiều cao vùng vẽ */ height?: number; format?: (n: number) => string };
const colorOf = (s: ChartSeries, i: number) => s.color ?? chartColor(i + 1);
const rowsOf = (p: ChartPoint, series: ChartSeries[], format: (n: number) => string): TooltipRow[] => series.map((s, i) => ({ label: s.label, value: format(p.values[i]), color: colorOf(s, i) }));

const YAxis = ({ ticks, top, format }: { ticks: number[]; top: number; format: (n: number) => string }) => (
  <div className="wg-plot__y">
    <span className="wg-plot__size">{format(top)}</span>
    {ticks.map((t) => <span key={t} style={{ bottom: `${(t / top) * 100}%` }}>{format(t)}</span>)}
  </div>
);

export type LineChartProps = Frame & { /** Tô nhạt phần dưới đường */ area?: boolean };
/** Mọi chuỗi dùng chung một trục. Hai đại lượng khác đơn vị thì tách hai biểu đồ. */
export function LineChart({ data, series, yLabel, height = 240, format = num, area }: LineChartProps) {
  const [at, setAt] = useState<number>();
  const { top, ticks } = scaleOf(Math.max(...data.flatMap((d) => d.values)));
  const x = (i: number) => (data.length > 1 ? (i / (data.length - 1)) * 100 : 50);
  const y = (v: number) => 100 - (v / top) * 100;
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setAt(Math.min(data.length - 1, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * (data.length - 1)))));
  };
  const key = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (step) { e.preventDefault(); setAt(Math.min(data.length - 1, Math.max(0, (at ?? (step > 0 ? -1 : data.length)) + step))); }
  };
  const every = Math.max(1, Math.ceil((data.length - 1) / 6));
  return (
    <div className="wg-chart">
      {yLabel && <small className="wg-plot__name">{yLabel}</small>}
      <div className="wg-plot" style={{ height }}>
        <YAxis ticks={ticks} top={top} format={format} />
        <div className="wg-plot__area" tabIndex={0} role="group" aria-label="Biểu đồ đường, dùng phím trái phải để xem từng mốc" onPointerMove={move} onPointerLeave={() => setAt(undefined)} onKeyDown={key} onBlur={() => setAt(undefined)}>
          {ticks.slice(1).map((t) => <i key={t} className="wg-plot__grid" style={{ bottom: `${(t / top) * 100}%` }} />)}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {series.map((s, i) => {
              const line = data.map((d, k) => `${k ? 'L' : 'M'}${x(k)} ${y(d.values[i])}`).join('');
              return (
                <g key={i} style={{ color: colorOf(s, i) }}>
                  {area && <path d={`${line}L${x(data.length - 1)} 100L${x(0)} 100Z`} fill="currentColor" fillOpacity={0.12} />}
                  <path d={line} fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                </g>
              );
            })}
          </svg>
          {at !== undefined && (
            <>
              <i className="wg-plot__cross" style={{ left: `${x(at)}%` }} />
              {series.map((s, i) => <i key={i} className="wg-plot__dot" style={{ left: `${x(at)}%`, top: `${y(data[at].values[i])}%`, background: colorOf(s, i) }} />)}
              <div className="wg-plot__tip" aria-live="polite" style={{ left: `clamp(100px, ${x(at)}%, calc(100% - 100px))` }}><TooltipData title={data[at].label} rows={rowsOf(data[at], series, format)} /></div>
            </>
          )}
        </div>
      </div>
      <div className="wg-plot__x wg-plot__x--line"><YAxisGap top={top} format={format} /><div>{data.map((d, i) => (i % every === 0 ? <span key={i} style={{ left: `${x(i)}%` }}>{d.label}</span> : null))}</div></div>
      <Data head={['Mốc', ...series.map((s) => s.label)]} rows={data.map((d) => [d.label, ...d.values.map(format)])} />
    </div>
  );
}
/** Giữ trục ngang thẳng hàng với vùng vẽ */
const YAxisGap = ({ top, format }: { top: number; format: (n: number) => string }) => <div className="wg-plot__y"><span className="wg-plot__size">{format(top)}</span></div>;

export type ColumnChartProps = Frame & { /** Hiện số trên đầu cột, chỉ dùng khi ít cột */ showValues?: boolean };
/** Một chuỗi thì cột đơn, nhiều chuỗi thì cột chồng */
export function ColumnChart({ data, series, yLabel, height = 240, format = num, showValues }: ColumnChartProps) {
  const sum = (d: ChartPoint) => d.values.reduce((a, b) => a + b, 0);
  const { top, ticks } = scaleOf(Math.max(...data.map(sum)));
  const every = Math.max(1, Math.ceil(data.length / 12));
  return (
    <div className="wg-chart">
      {yLabel && <small className="wg-plot__name">{yLabel}</small>}
      <div className="wg-plot" style={{ height }}>
        <YAxis ticks={ticks} top={top} format={format} />
        <div className="wg-plot__area wg-plot__columns">
          {ticks.slice(1).map((t) => <i key={t} className="wg-plot__grid" style={{ bottom: `${(t / top) * 100}%` }} />)}
          {data.map((d, i) => (
            <Tooltip key={i} mouseEnterDelay={0} content={<TooltipData title={d.label} total={series.length > 1 ? { label: 'Tổng', value: format(sum(d)) } : undefined} rows={rowsOf(d, series, format)} />}>
              <div className={series.length > 1 ? 'is-stacked' : undefined}>
                <div style={{ height: `${(sum(d) / top) * 100}%` }}>
                  {showValues && <span>{format(sum(d))}</span>}
                  {series.map((s, k) => d.values[k] > 0 && <i key={k} style={{ flexGrow: d.values[k], background: colorOf(s, k) }} />).reverse()}
                </div>
              </div>
            </Tooltip>
          ))}
        </div>
      </div>
      <div className="wg-plot__x"><YAxisGap top={top} format={format} /><div>{data.map((d, i) => <span key={i}>{i % every === 0 ? d.label : ''}</span>)}</div></div>
      <Data head={['Mốc', ...series.map((s) => s.label)]} rows={data.map((d) => [d.label, ...d.values.map(format)])} />
    </div>
  );
}

export type BarChartProps = Omit<Frame, 'yLabel' | 'height'> & { /** Đầu trục, vd 100 khi là phần trăm */ max?: number };
/** Thanh ngang. Nhiều chuỗi thì xếp chồng */
export function BarChart({ data, series, format = num, max }: BarChartProps) {
  const sum = (d: ChartPoint) => d.values.reduce((a, b) => a + b, 0);
  const top = max ?? Math.max(...data.map(sum), 1);
  return (
    <div className="wg-chart wg-bars">
      {data.map((d, i) => (
        <Tooltip key={i} mouseEnterDelay={0} content={<TooltipData title={d.label} total={series.length > 1 ? { label: 'Tổng', value: format(sum(d)) } : undefined} rows={rowsOf(d, series, format)} />}>
          <div className="wg-bars__row">
            <span>{d.label}</span>
            <div><div style={{ width: `${(sum(d) / top) * 100}%` }}>{series.map((s, k) => d.values[k] > 0 && <i key={k} style={{ flexGrow: d.values[k], background: colorOf(s, k) }} />)}</div><b>{format(sum(d))}</b></div>
          </div>
        </Tooltip>
      ))}
      <Data head={['Mục', ...series.map((s) => s.label)]} rows={data.map((d) => [d.label, ...d.values.map(format)])} />
    </div>
  );
}

export type DivergingBarChartProps = { data: { label: string; values: [number, number] }[]; series: [ChartSeries, ChartSeries]; format?: (n: number) => string };
/** So hai số cùng đơn vị, vd kỳ vọng và thực tế */
export function DivergingBarChart({ data, series, format = num }: DivergingBarChartProps) {
  const top = Math.max(...data.flatMap((d) => d.values), 1);
  const side = (d: (typeof data)[number], i: 0 | 1) => (
    <div className={i ? 'is-right' : 'is-left'}><b>{format(d.values[i])}</b><i style={{ width: `calc((100% - 56px) * ${d.values[i] / top})`, background: colorOf(series[i], i) }} /></div>
  );
  return (
    <div className="wg-chart wg-bars wg-bars--diverging">
      {data.map((d, i) => (
        <Tooltip key={i} mouseEnterDelay={0} content={<TooltipData title={d.label} rows={rowsOf(d, series, format)} />}>
          <div className="wg-bars__row"><span>{d.label}</span>{side(d, 0)}{side(d, 1)}</div>
        </Tooltip>
      ))}
      <Data head={['Mục', series[0].label, series[1].label]} rows={data.map((d) => [d.label, ...d.values.map(format)])} />
    </div>
  );
}

export type SharePart = { label: string; value: number; color?: string };
type ShareProps = { data: SharePart[]; format?: (n: number) => string };
const ShareLegend = ({ data, format, className }: Required<ShareProps> & { className?: string }) => {
  const all = data.reduce((a, d) => a + d.value, 0);
  return <div className={cx('wg-share', className)}>{data.map((d, i) => <LegendItem key={i} label={d.label} color={colorOf(d, i)} value={`${format(d.value)} (${pct(d.value, all)})`} />)}</div>;
};
/** Tỉ lệ các phần trong tổng, tối đa 6 phần */
export function DonutChart({ data, format = num, label }: ShareProps & { /** Chữ dưới con số ở giữa */ label: string }) {
  const all = data.reduce((a, d) => a + d.value, 0);
  const R = 45, C = 2 * Math.PI * R;
  let start = 0;
  return (
    <div className="wg-chart wg-donut">
      <div>
        <svg viewBox="0 0 120 120" role="img" aria-label={`${label}: ${format(all)}`}>
          {data.map((d, i) => {
            const len = (d.value / (all || 1)) * C, from = start;
            start += len;
            return <Tooltip key={i} mouseEnterDelay={0} content={<TooltipData rows={[{ label: d.label, value: `${format(d.value)} (${pct(d.value, all)})`, color: colorOf(d, i) }]} />}><circle cx={60} cy={60} r={R} fill="none" stroke={colorOf(d, i)} strokeWidth={30} strokeDasharray={`${Math.max(len - (data.length > 1 ? 1 : 0), 0.5)} ${C}`} strokeDashoffset={-from} transform="rotate(-90 60 60)" /></Tooltip>;
          })}
        </svg>
        <p><b>{format(all)}</b>{label}</p>
      </div>
      <ShareLegend data={data} format={format} />
    </div>
  );
}
/** Một thanh chia theo trạng thái, kèm số từng phần */
export function SegmentBar({ data, format = num }: ShareProps) {
  const all = data.reduce((a, d) => a + d.value, 0);
  return (
    <div className="wg-chart wg-segment-bar">
      <div>{data.map((d, i) => d.value > 0 && <Tooltip key={i} mouseEnterDelay={0} content={<TooltipData rows={[{ label: d.label, value: `${format(d.value)} (${pct(d.value, all)})`, color: colorOf(d, i) }]} />}><i style={{ flexGrow: d.value, background: colorOf(d, i) }} /></Tooltip>)}</div>
      <ShareLegend data={data} format={format} className="wg-share--grid" />
    </div>
  );
}
export type RatingChartProps = { /** Điểm trung bình */ score: number; /** Thang điểm */ scale?: number; data: { label: string; value: number }[] };
export function RatingChart({ score, scale = 10, data }: RatingChartProps) {
  const all = data.reduce((a, d) => a + d.value, 0);
  return (
    <div className="wg-chart wg-rating">
      <p><b>{score.toLocaleString('vi-VN')}</b>/{scale}</p>
      <dl>{data.map((d) => <div key={d.label} style={{ '--part': pct(d.value, all).replace(',', '.') } as CSSProperties}><dt>{d.label}</dt><dd>{num(d.value)} ({pct(d.value, all)})</dd><i /></div>)}</dl>
    </div>
  );
}
