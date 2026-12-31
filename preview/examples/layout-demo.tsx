import { useState } from 'react';
import { Bell, ListFilter } from 'lucide-react';
import { AppShell, Button, IconButton, SearchInput, Table, Toolbar } from '@wavegroup/design-system';
import { channels, columns } from './data';
import { menu } from './menu';

const I = { size: 16, strokeWidth: 1.5 };

export default function Example() {
  const [key, setKey] = useState('channels');
  return (
    // Trong ứng dụng đặt cao 100vh
    <div style={{ overflowX: 'auto' }}>
      <div style={{ width: 1200, height: 640 }}>
        <AppShell
          user={{ name: 'Minh Anh', menu: [{ key: 'logout', label: 'Đăng xuất' }] }}
          actions={<IconButton size="small" appearance="ghost" intent="neutral" aria-label="Thông báo" icon={<Bell {...I} />} />}
          menu={{ items: menu, selectedKey: key, onSelect: setKey }}
          toolbar={
            <Toolbar breadcrumb={[{ label: 'Quản lý kênh', onClick: () => {} }, { label: 'Danh sách kênh' }]}>
              <SearchInput placeholder="Tìm kênh" />
              <Button appearance="outline" intent="neutral" icon={<ListFilter {...I} />}>Bộ lọc</Button>
              <Button>Tạo kênh</Button>
            </Toolbar>
          }
        >
          <Table rowKey="id" rowSelection={{}} dataSource={channels} columns={columns} />
        </AppShell>
      </div>
    </div>
  );
}
