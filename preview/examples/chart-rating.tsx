import { ChartCard, RatingChart } from '@wavegroup/design-system';

export default function Example() {
  return (
    <div style={{ width: 388, maxWidth: '100%' }}>
      <ChartCard title="Đánh giá bản nhạc">
        <RatingChart score={8.9} data={[{ label: '7 điểm', value: 14 }, { label: '8 điểm', value: 28 }, { label: '9 điểm', value: 41 }, { label: '10 điểm', value: 37 }]} />
      </ChartCard>
    </div>
  );
}
