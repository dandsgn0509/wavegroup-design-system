import { useState } from 'react';
import { Sidebar } from '@wavegroup/design-system';
import { menu } from './menu';

export default function Example() {
  const [key, setKey] = useState('channels');
  return (
    <div style={{ height: 480 }}>
      <Sidebar
        items={menu} selectedKey={key} onSelect={setKey}
        user={{ name: 'Minh Anh', detail: 'minhanh@example.com', menu: [{ key: 'profile', label: 'Hồ sơ' }, { type: 'separator' }, { key: 'logout', label: 'Đăng xuất' }] }}
      />
    </div>
  );
}
