import type { ReactNode } from 'react';
import { Ban, Check, ChevronRight, CircleCheck, CircleDot, CirclePause, CircleX, LoaderCircle } from 'lucide-react';

export type StepItem = { title: ReactNode; description?: ReactNode };
export type StepperProps = {
  /** 2 đến 5 bước khi nằm ngang */
  items: StepItem[];
  /** Bước đang làm, đếm từ 0. Bằng số bước thì xong hết */
  current: number;
  /** vertical cho form dài có cột bên trái, mỗi bước có mô tả */
  direction?: 'horizontal' | 'vertical';
  className?: string;
};
const STATE = { done: 'đã xong', now: 'đang làm', next: 'chưa tới' };
export function Stepper({ items, current, direction = 'horizontal', className }: StepperProps) {
  return (
    <ol className={['wg-stepper', `wg-stepper--${direction}`, className].filter(Boolean).join(' ')}>
      {items.map((it, i) => {
        const s = i < current ? 'done' : i === current ? 'now' : 'next';
        return (
          <li key={i} className={`is-${s}`} aria-current={s === 'now' ? 'step' : undefined}>
            <i role="img" aria-label={`Bước ${i + 1}, ${STATE[s]}`}>{s === 'done' ? <Check size={direction === 'vertical' ? 12 : 16} strokeWidth={2} aria-hidden /> : i + 1}</i>
            <span><strong>{it.title}</strong>{direction === 'vertical' && it.description && <small>{it.description}</small>}</span>
          </li>
        );
      })}
    </ol>
  );
}

export type RunState = 'waiting' | 'running' | 'review' | 'done' | 'error';
const RUN = { waiting: CircleDot, running: LoaderCircle, review: CirclePause, done: CircleCheck, error: CircleX } as const;
const RUN_NAME = { waiting: 'Đang chờ', running: 'Đang chạy', review: 'Đợi duyệt', done: 'Hoàn thành', error: 'Lỗi' };
export type RunStep = { label: ReactNode; state: RunState; onClick?: () => void; /** Chỉ hiện khi đang chạy */ onCancel?: () => void };
/** Tiến độ lệnh sản xuất. Form nhiều bước dùng Stepper. */
export const RunSteps = ({ steps, className }: { steps: RunStep[]; className?: string }) => (
  <ol className={['wg-run', className].filter(Boolean).join(' ')}>
    {steps.map(({ label, state, onClick, onCancel }, i) => {
      const Icon = RUN[state];
      return (
        <li key={i}>
          <div className={`wg-run__step is-${state}`}>
            <button type="button" onClick={onClick} disabled={!onClick}><Icon size={24} strokeWidth={1.5} role="img" aria-label={RUN_NAME[state]} /><span>{label}</span></button>
            {state === 'running' && onCancel && <button type="button" className="wg-run__cancel" aria-label="Dừng bước này" onClick={onCancel}><Ban size={16} strokeWidth={1.5} /></button>}
          </div>
          {i < steps.length - 1 && <ChevronRight size={24} strokeWidth={1.33} aria-hidden />}
        </li>
      );
    })}
  </ol>
);
