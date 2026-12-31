import { DatePicker as AntDatePicker, TimePicker as AntTimePicker, type DatePickerProps as AntDateProps, type TimePickerProps as AntTimeProps } from 'antd';
import viVN from 'antd/es/date-picker/locale/vi_VN';
import dayjs, { type Dayjs } from 'dayjs';
import 'dayjs/locale/vi';
import { useState } from 'react';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Clock } from 'lucide-react';

dayjs.locale('vi'); // tuần bắt đầu từ Thứ 2

const I = { size: 16, strokeWidth: 1.5, 'aria-hidden': true } as const;
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');
const locale: typeof viVN = {
  ...viVN,
  lang: {
    ...viVN.lang,
    monthFormat: '[Tháng] M,',
    shortWeekDays: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    shortMonths: Array.from({ length: 12 }, (_, i) => `T${i + 1}`),
  },
};
// Đầu lịch ghi "Tháng 1, 2026", trong ô chọn tháng ghi gọn T1 để không xuống dòng
const cellRender: AntDateProps['cellRender'] = (current, info) =>
  info.type === 'month' ? <div className="ant-picker-cell-inner">T{(current as Dayjs).month() + 1}</div> : info.originNode;
const base = {
  locale, cellRender,
  prevIcon: <ChevronLeft {...I} />, nextIcon: <ChevronRight {...I} />,
  superPrevIcon: <ChevronLeft {...I} />, superNextIcon: <ChevronRight {...I} />,
};
const popup = { popup: { root: 'wg-picker-popup' } };

export type { Dayjs };
type Shared = Pick<AntDateProps, 'id' | 'disabled' | 'status' | 'className' | 'style' | 'open' | 'onOpenChange' | 'getPopupContainer' | 'allowClear' | 'aria-label'>;

export type DatePickerProps = Shared & Pick<AntDateProps, 'disabledDate' | 'minDate' | 'maxDate' | 'placeholder'> & {
  value?: Dayjs | null;
  defaultValue?: Dayjs;
  onChange?: (value: Dayjs | null) => void;
  /** Chọn ngày, cả tháng hoặc cả năm */
  picker?: 'date' | 'month' | 'year';
};
const FORMAT = { date: 'DD/MM/YYYY', month: 'MM/YYYY', year: 'YYYY' };
const HINT = { date: 'Chọn ngày', month: 'Chọn tháng', year: 'Chọn năm' };
export const DatePicker = ({ className, picker = 'date', placeholder = HINT[picker], onChange, ...rest }: DatePickerProps) => (
  <AntDatePicker {...base} {...rest} picker={picker} placeholder={placeholder} format={FORMAT[picker]} showNow={false} suffixIcon={<Calendar {...I} />} classNames={popup} className={cx('wg-picker', className)} onChange={(v) => onChange?.(v as Dayjs | null)} />
);

export type DateRange = [Dayjs | null, Dayjs | null] | null;
export type QuickRange = { label: string; /** Hàm thì tính lại mỗi lần mở, nên qua ngày mới vẫn đúng */ value: [Dayjs, Dayjs] | (() => [Dayjs, Dayjs]) };
/** Khoảng N ngày gần nhất, tính cả hôm nay */
export const lastDays = (n: number): [Dayjs, Dayjs] => [dayjs().startOf('day').subtract(n - 1, 'day'), dayjs().endOf('day')];
export const QUICK_RANGES: QuickRange[] = [
  { label: 'Hôm nay', value: () => lastDays(1) },
  ...[7, 30, 60].map((n) => ({ label: `${n} ngày trước`, value: () => lastDays(n) })),
];
export type DateRangePickerProps = Shared & Pick<AntDateProps, 'disabledDate' | 'minDate' | 'maxDate'> & {
  value?: DateRange;
  defaultValue?: [Dayjs | null, Dayjs | null];
  onChange?: (value: DateRange) => void;
  /** Cột chọn nhanh ở bên trái. true để dùng Hôm nay, 7, 30, 60 ngày */
  quickRanges?: boolean | QuickRange[];
  placeholder?: [string, string];
};
const rangeOf = (q: QuickRange) => (typeof q.value === 'function' ? q.value() : q.value);
export function DateRangePicker({ id, className, quickRanges, value, defaultValue, placeholder = ['Ngày bắt đầu', 'Ngày kết thúc'], onChange, ...rest }: DateRangePickerProps) {
  const [inner, setInner] = useState<DateRange>(defaultValue ?? null);
  const now = value === undefined ? inner : value;
  const quick = quickRanges === true ? QUICK_RANGES : quickRanges || undefined;
  // Khoảng đang chọn trùng một mục chọn nhanh thì tô mục đó
  const picked = quick?.find((q) => rangeOf(q).every((d, i) => d.isSame(now?.[i] ?? null, 'day')));
  return (
    <AntDatePicker.RangePicker
      {...base} {...rest} value={now} id={id ? { start: id } : undefined} placeholder={placeholder} format={FORMAT.date} separator={<ArrowRight {...I} />} suffixIcon={<Calendar {...I} />}
      presets={quick?.map((q) => ({ value: q.value, label: q === picked ? <span className="is-picked">{q.label}</span> : q.label }))}
      classNames={popup} className={cx('wg-picker wg-picker--range', className)} onChange={(v) => { setInner(v); onChange?.(v); }}
    />
  );
}

export type TimePickerProps = Shared & Pick<AntTimeProps, 'placeholder' | 'disabledTime'> & {
  value?: Dayjs | null;
  defaultValue?: Dayjs;
  onChange?: (value: Dayjs | null) => void;
  /** Bước phút */
  minuteStep?: 1 | 5 | 10 | 15 | 30;
};
const time = { format: 'HH:mm', showNow: false, needConfirm: false, suffixIcon: <Clock {...I} />, classNames: { popup: { root: 'wg-picker-popup wg-time-popup' } } };
export const TimePicker = ({ className, placeholder = 'Chọn giờ', minuteStep = 5, onChange, ...rest }: TimePickerProps) => (
  <AntTimePicker {...base} {...time} {...rest} minuteStep={minuteStep} placeholder={placeholder} className={cx('wg-picker wg-picker--time', className)} onChange={(v) => onChange?.(v as Dayjs | null)} />
);

export type TimeRangePickerProps = Shared & Pick<TimePickerProps, 'minuteStep'> & {
  value?: DateRange;
  defaultValue?: [Dayjs | null, Dayjs | null];
  onChange?: (value: DateRange) => void;
  placeholder?: [string, string];
};
export const TimeRangePicker = ({ id, className, placeholder = ['Giờ bắt đầu', 'Giờ kết thúc'], minuteStep = 5, onChange, ...rest }: TimeRangePickerProps) => (
  <AntTimePicker.RangePicker {...base} {...time} {...rest} id={id ? { start: id } : undefined} minuteStep={minuteStep} placeholder={placeholder} separator={<ArrowRight {...I} />} className={cx('wg-picker wg-picker--range', className)} onChange={(v) => onChange?.(v)} />
);
