import type { ReactElement, ReactNode } from 'react';
import { Tooltip as AntTooltip, type TooltipProps as AntTooltipProps } from 'antd';

export type TooltipProps = Pick<AntTooltipProps, 'placement' | 'open' | 'defaultOpen' | 'onOpenChange' | 'mouseEnterDelay' | 'getPopupContainer'> & {
  /** Chữ giải thích, hoặc <TooltipData /> cho số liệu */
  content: ReactNode;
  children: ReactElement;
};
export const Tooltip = ({ content, children, placement = 'top', ...rest }: TooltipProps) => (
  <AntTooltip {...rest} title={content} placement={placement} arrow={false} classNames={{ root: 'wg-tooltip' }}>{children}</AntTooltip>
);

export type TooltipRow = { label: ReactNode; value: ReactNode; /** Màu chấm, trùng màu trên biểu đồ */ color?: string };
export type TooltipDataProps = { title?: ReactNode; total?: TooltipRow; groupLabel?: ReactNode; rows: TooltipRow[]; action?: { label: ReactNode; onClick: () => void } };

const Row = ({ label, value, color }: TooltipRow) => (
  <div className="wg-tooltip-data__row"><span>{color && <i style={{ background: color }} />}{label}</span><b>{value}</b></div>
);
/** Nội dung số liệu, rộng 280 */
export const TooltipData = ({ title, total, groupLabel, rows, action }: TooltipDataProps) => (
  <div className="wg-tooltip-data">
    {title && <small>{title}</small>}
    {total && <><Row {...total} /><hr /></>}
    {groupLabel && <small>{groupLabel}</small>}
    {rows.map((r, i) => <Row key={i} {...r} />)}
    {action && <button type="button" onClick={action.onClick}>{action.label}</button>}
  </div>
);
