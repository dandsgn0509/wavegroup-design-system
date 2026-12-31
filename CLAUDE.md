# Quy tắc khi dựng màn bằng repo này
- Dùng component trong `src/index.ts` trước. Chưa có thì dùng component Ant Design bên trong `WgProvider`. Không tự vẽ lại Button, Input, Tag.
- Màu, chữ, khoảng cách, bo góc lấy từ biến `--wg-*`. Không gõ mã màu hay px lẻ.
- Thiếu token hoặc component thì báo lại, không tự thêm.
- Icon: `lucide-react`, `size={16} strokeWidth={1.5}`.
- Tag chỉ có cỡ default (28px) và input (24px), bề rộng theo nội dung.
- Dữ liệu mẫu theo chủ đề âm nhạc. Chữ trên giao diện bằng tiếng Việt.
- Hạn chế viền lồng viền: tách khối bằng một đường kẻ. Riêng dashboard dùng card bo góc.
- Xong việc thì chạy `npm test`.
