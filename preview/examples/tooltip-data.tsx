import { Button, chartColor, Tooltip, TooltipData } from '@wavegroup/design-system';

export default function Example() {
  return (
    <Tooltip
      content={
        <TooltipData
          title="19/11/2026"
          total={{ label: 'Tổng', value: '21' }}
          groupLabel="Theo thể loại"
          rows={[
            { label: 'Lofi', value: '9', color: chartColor(1) },
            { label: 'Jazz', value: '7', color: chartColor(2) },
            { label: 'Nhạc phim', value: '5', color: chartColor(3) },
          ]}
          action={{ label: 'Xem chi tiết (21)', onClick: () => {} }}
        />
      }
    >
      <Button appearance="outline" intent="neutral">21 bản nhạc</Button>
    </Tooltip>
  );
}
