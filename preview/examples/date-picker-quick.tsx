import { DateRangePicker, lastDays } from '@wavegroup/design-system';

export default function Example() {
  return <DateRangePicker quickRanges defaultValue={lastDays(7)} />;
}
