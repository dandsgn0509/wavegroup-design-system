import { useState } from 'react';
import { Button, Stepper } from '@wavegroup/design-system';

const steps = [{ title: 'Chọn nhạc' }, { title: 'Dựng bìa' }, { title: 'Phát hành' }];

export default function Example() {
  const [step, setStep] = useState(1);
  return (
    <div style={{ display: 'grid', gap: 'var(--wg-spacing-extra-large)' }}>
      <Stepper items={steps} current={step} />
      <div style={{ display: 'flex', gap: 'var(--wg-spacing-small)' }}>
        <Button appearance="outline" intent="neutral" disabled={step === 0} onClick={() => setStep(step - 1)}>Quay lại</Button>
        <Button disabled={step === steps.length} onClick={() => setStep(step + 1)}>Tiếp tục</Button>
      </div>
    </div>
  );
}
