# Design System Wavegroup

Token và component trên **Ant Design 5**, lấy từ file Figma "Design System Wavegroup" (`MVK0DkkD5fTtJnCPf2PyWb`) ngày 30 và 31/12/2026.

| Nhóm | Component |
|---|---|
| Nền tảng | Màu Light và Dark, chữ, khoảng cách, bo góc, bóng, Logo, favicon từng sản phẩm |
| Atomic | Button, IconButton, Input, SearchInput, PasswordInput, TextArea, InputRange, FormField, Checkbox, Radio, Switch, Tag, AddTag, Tabs, Tooltip |
| Molecule | Select, MultiSelect, DropdownMenu, DatePicker, DateRangePicker, TimePicker, TimeRangePicker, Segmented, Breadcrumb, Pagination, Stepper, RunSteps, Upload, Alert, Message, Notification |
| Organism | Table, Filter, BulkAction, Modal, ConfirmModal, DrilldownModal, PickerModal, Drawer, Sidebar, Resource, KpiCard, Chart |
| Template | AppShell, Toolbar |

Chưa có: cell dựng sẵn cho người dùng, kênh, video; sidebar thu gọn. Không làm các mẫu Figma ghi "sắp bỏ" (nút Upload, Segmented-Group).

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
3. Đổi thông số component thì sửa cả file đo tương ứng trong `tests/`.

## Trang tài liệu
Nằm trong `preview/`. Thêm component thì khai báo trang trong `preview/pages.tsx` hoặc `preview/pages-more.tsx`, mỗi ví dụ là một file trong `preview/examples/`. Code hiện trên trang lấy thẳng từ file đó nên luôn khớp với phần xem trước.

## Khác Figma
- **Focus**: component Figma chưa vẽ trạng thái này. Đạt duyệt 31/12: ô nhập dùng viền `Border/Brand/Default`, nút dùng viền ngoài 2px khi dùng bàn phím.
- **Button**: icon cách chữ 6px (`spacing/extra-small-plus`), Figma vẫn để 4px (Đạt, 31/12).
- **Nút chuyển trang, dòng Select khi rê chuột**: dùng `Surface/Base/Hover`; dòng đã chọn dùng `Surface/Base/Subtle`.
- **Cột đang sắp xếp**: icon đổi thành một mũi tên màu `Text/Brand/Default`, Figma chỉ vẽ lúc chưa sắp xếp.
- **MultiSelect bị khóa mà đã có giá trị**: Figma chưa vẽ, code giữ tag và bỏ nút ×.
- **Màn hẹp**: Stepper chỉ hiện tên bước đang làm, Modal co theo màn, Phân trang xuống dòng, Table cuộn ngang khi có `scroll`.
- **Tag cỡ Input ở nền tối**: Figma chỉ có Light, code dùng Slate Dark.
- **Search Input cỡ Small (cũ)**: không đưa vào vì sắp bỏ.
- **Thứ tự màu biểu đồ**: Figma dùng 01, 04, 06, 03. Xanh lá 04 cạnh cam 06 gần như trùng màu với người mù màu đỏ lục, nên code lấy 01, 02, 03, 04. Truyền `color` để đổi.
- **Lưới biểu đồ**: thêm đường kẻ ngang mảnh để dễ đọc số, và bảng số liệu ẩn cho trình đọc màn hình.
- **Bóng của lịch**: Figma dùng một style ngoài bộ token, code dùng `shadow-lg`.
- **Chọn năm**: hiện một thập kỷ (2020 đến 2029) theo Ant Design, Figma vẽ 2020 đến 2031.
- **Modal Drill-down**: bỏ ô chọn ngày, thêm nút Bộ lọc và Sao chép tất cả cạnh ô tìm (Đạt, 31/12). File Design System chưa sửa theo.
- **Khoảng số trong Filter**: dùng InputRange có gạch ngang, Figma vẽ mũi tên.
- Các component thêm ngày 31/12 mới đo kích thước ở nền sáng. Nền tối chỉ xem bằng mắt.
