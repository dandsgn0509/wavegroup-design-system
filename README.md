# Design System Wavegroup

Token và component trên **Ant Design 5**, lấy từ file Figma "Design System Wavegroup" (`MVK0DkkD5fTtJnCPf2PyWb`) ngày 30 và 31/12/2026.

| Đã có | Chưa có |
|---|---|
| Màu Light và Dark, chữ, khoảng cách, bo góc, bóng | Input Range, Form Field |
| Button, IconButton | Dropdown Menu dạng lệnh, Drawer, Tab, Sidebar… |
| Input, SearchInput, PasswordInput, TextArea | |
| Tag, AddTag, Checkbox | Modal Drill-down, Modal Picker |
| Select, MultiSelect (có tìm kiếm không dấu) | Cell dựng sẵn: người dùng, kênh, video |
| Table, Pagination | |
| Modal, ConfirmModal | |

## Chạy
```bash
npm install
npm run dev     # trang tài liệu, bố cục như shadcn/ui
npm test        # đo component trong Chrome, so với thông số Figma
```

## Dùng trong ứng dụng
```tsx
import { WgProvider, Button, Input, Tag } from '@wavegroup/design-system';
import '@wavegroup/design-system/styles.css';

<WgProvider mode="light">
  <Input placeholder="Nhập tên kênh" />
  <Button appearance="solid" intent="brand">Tạo kênh</Button>
  <Tag color="green">Đang hoạt động</Tag>
</WgProvider>
```
Bảng có chọn dòng, sắp xếp và phân trang:
```tsx
<Table
  rowKey="id"
  rowSelection={{ onChange: setKeys }}
  dataSource={channels}
  columns={[
    { title: 'Tên kênh', dataIndex: 'name' },
    { title: 'Lượt xem', dataIndex: 'views', width: 160, kind: 'number', sorter: (a, b) => a.views - b.views },
  ]}
/>
```
Dữ liệu phân trang ở server thì truyền `pagination={{ current, pageSize, total, onChange }}`.

Gói xuất thẳng mã TypeScript, ứng dụng cần công cụ build đọc được TS (Vite, Next với `transpilePackages`). Chưa phát hành lên npm.

`WgProvider` đổi token thành theme Ant Design, nên component antd chưa bọc cũng nhận màu, chữ và chiều cao WG.

## Sửa token
1. Sửa file trong `tokens/`.
2. Chạy `npm run tokens`. `src/tokens/*` là file tự sinh, không sửa tay.
3. Đổi thông số component thì sửa cả `tests/figma-spec.json` hoặc `tests/figma-spec-2.mjs`.

## Trang tài liệu
Nằm trong `preview/`. Thêm component thì khai báo trang trong `preview/pages.tsx`, mỗi ví dụ là một file trong `preview/examples/`. Code hiện trên trang lấy thẳng từ file đó nên luôn khớp với phần xem trước.

## Khác Figma
- **Focus**: component Figma chưa vẽ trạng thái này. Đạt duyệt 31/12: ô nhập dùng viền `Border/Brand/Default`, nút dùng viền ngoài 2px khi dùng bàn phím.
- **Nút chuyển trang, dòng Select khi rê chuột**: dùng `Surface/Base/Hover`; dòng đã chọn dùng `Surface/Base/Subtle`.
- **Cột đang sắp xếp**: icon đổi thành một mũi tên màu `Text/Brand/Default`, Figma chỉ vẽ lúc chưa sắp xếp.
- **MultiSelect bị khóa mà đã có giá trị**: Figma chưa vẽ, code giữ tag và bỏ nút ×.
- **Màn hẹp**: Modal co theo màn, Phân trang xuống dòng, Table cuộn ngang khi có `scroll`.
- **Tag cỡ Input ở nền tối**: Figma chỉ có Light, code dùng Slate Dark.
- **Search Input cỡ Small (cũ)**: không đưa vào vì sắp bỏ.
