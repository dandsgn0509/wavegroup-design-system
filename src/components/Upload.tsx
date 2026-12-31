import { useRef, useState, type DragEvent, type ReactNode } from 'react';
import { CircleStop, CloudUpload, FileText, RotateCcw, Trash2 } from 'lucide-react';
import { Button, IconButton } from './Button';

const I = { size: 16, strokeWidth: 1.5 };

export type UploadAreaProps = {
  /** Chỉ nhận file hợp lệ, vd ".mp3,.wav" hoặc "audio/*" */
  accept?: string;
  /** Dung lượng tối đa mỗi file, tính bằng MB */
  maxSize?: number;
  multiple?: boolean;
  disabled?: boolean;
  /** Nhận các file hợp lệ. File sai định dạng hoặc quá nặng bị bỏ lại và báo lỗi */
  onFiles: (files: File[]) => void;
  title?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  className?: string;
};
const accepted = (f: File, accept?: string) => !accept || accept.split(',').map((a) => a.trim().toLowerCase()).some((a) =>
  a.startsWith('.') ? f.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? f.type.startsWith(a.slice(0, -1)) : f.type === a);

export function UploadArea({ accept, maxSize, multiple = true, disabled, onFiles, title = 'Nhấp hoặc kéo tệp vào đây để tải lên', hint, error, className }: UploadAreaProps) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [wrong, setWrong] = useState('');
  const shown = error ?? wrong;
  const take = (list: FileList) => {
    const files = [...list].slice(0, multiple ? undefined : 1);
    const badType = files.filter((f) => !accepted(f, accept));
    const tooBig = files.filter((f) => !badType.includes(f) && maxSize !== undefined && f.size > maxSize * 1024 * 1024);
    setWrong([
      badType.length && `Sai định dạng: ${badType.map((f) => f.name).join(', ')}.`,
      tooBig.length && `Quá ${maxSize} MB: ${tooBig.map((f) => f.name).join(', ')}.`,
    ].filter(Boolean).join(' '));
    const good = files.filter((f) => !badType.includes(f) && !tooBig.includes(f));
    if (good.length) onFiles(good);
  };
  const drag = (on: boolean) => (e: DragEvent) => { e.preventDefault(); if (!disabled) setOver(on); };
  return (
    <div
      className={['wg-upload', over && 'is-over', shown && 'is-error', disabled && 'is-disabled', className].filter(Boolean).join(' ')}
      onClick={() => !disabled && input.current?.click()} onDragOver={drag(true)} onDragLeave={drag(false)}
      onDrop={(e) => { drag(false)(e); if (!disabled) take(e.dataTransfer.files); }}
    >
      <input ref={input} type="file" hidden accept={accept} multiple={multiple} disabled={disabled} onClick={(e) => e.stopPropagation()} onChange={(e) => { if (e.target.files) take(e.target.files); e.target.value = ''; }} />
      <i><CloudUpload size={20} strokeWidth={1.5} aria-hidden /></i>
      <div><strong>{title}</strong>{(shown || hint) && <p role={shown ? 'alert' : undefined}>{shown || hint}</p>}</div>
      <Button appearance="outline" intent="neutral" size="large" disabled={disabled} onClick={(e) => { e.stopPropagation(); input.current?.click(); }}>Chọn tệp</Button>
    </div>
  );
}

export type UploadItemProps = {
  name: string;
  /** Dung lượng tính bằng byte */
  size: number;
  status?: 'success' | 'uploading' | 'error';
  /** 0 đến 100, khi đang tải */
  percent?: number;
  error?: ReactNode;
  /** Dừng khi đang tải, xoá khi đã xong hoặc lỗi */
  onRemove?: () => void;
  onRetry?: () => void;
};
const readable = (b: number) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} MB`);
export const UploadItem = ({ name, size, status = 'success', percent = 0, error = 'Lỗi tải lên', onRemove, onRetry }: UploadItemProps) => (
  <div className="wg-upload-item">
    <FileText {...I} aria-hidden />
    <div>
      <strong>{name}</strong>
      <span>{readable(size)}{status !== 'success' && <><i /><b className={`is-${status}`}>{status === 'uploading' ? `Đang tải ${Math.round(percent)}%` : error}</b></>}</span>
    </div>
    {status === 'error' && onRetry && <IconButton appearance="outline" intent="neutral" aria-label={`Tải lại ${name}`} icon={<RotateCcw {...I} />} onClick={onRetry} />}
    {onRemove && <IconButton appearance="outline" intent="neutral" aria-label={status === 'uploading' ? `Dừng tải ${name}` : `Xoá ${name}`} icon={status === 'uploading' ? <CircleStop {...I} /> : <Trash2 {...I} />} onClick={onRemove} />}
  </div>
);
