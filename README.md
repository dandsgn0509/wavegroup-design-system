# Design System Wavegroup

Token và component trên **Ant Design 5**, lấy từ file Figma "Design System Wavegroup" (`MVK0DkkD5fTtJnCPf2PyWb`) ngày 30/12/2026.

| Đã có | Chưa có |
|---|---|
| Màu Light và Dark, chữ, khoảng cách, bo góc, bóng | Select, Multi Select, Input Range, Form Field |
| Button, IconButton | Table, Modal, Drawer, Tab, Pagination, Sidebar… |
| Input, SearchInput, PasswordInput, TextArea | |
| Tag, AddTag | |

## Chạy
```bash
npm install
npm run dev     # trang xem mẫu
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
Gói xuất thẳng mã TypeScript, ứng dụng cần công cụ build đọc được TS (Vite, Next với `transpilePackages`). Chưa phát hành lên npm.

`WgProvider` đổi token thành theme Ant Design, nên component antd chưa bọc cũng nhận màu, chữ và chiều cao WG.

## Sửa token
1. Sửa file trong `tokens/`.
2. Chạy `npm run tokens`. `src/tokens/*` là file tự sinh, không sửa tay.
3. Đổi thông số component thì sửa cả `tests/figma-spec.json`.

## Khác Figma
- **Focus**: Figma chưa có. Code tạm dùng viền `Border/Brand/Default` cho ô nhập và viền ngoài 2px cho nút khi dùng bàn phím.
- **Tag cỡ Input ở nền tối**: Figma chỉ có Light, code dùng Slate Dark.
- **Search Input cỡ Small (cũ)**: không đưa vào vì sắp bỏ.
