import type { ReactNode } from 'react';
import { Colors, Install, Spacing, Typography } from './foundations';
import { Icons, Logos } from './brand';
import { LAYOUT, MORE } from './pages-more';
import { Overview } from './overview';

export type Example = { id: string; title: string; note?: string; file: string; align?: Align };
/** center: giữa khung · field: cột rộng 320 · block: rộng hết khung, có lề · full: tràn khung, dùng cho bảng · screen: cả màn hình rộng 1200, tự thu nhỏ cho vừa khung */
export type Align = 'center' | 'field' | 'block' | 'full' | 'screen';
export type Prop = [name: string, type: string, fallback: string, note: string];
export type Page = {
  slug: string;
  title: string;
  desc: string;
  demo?: string;
  align?: Align;
  usage?: string;
  examples?: Example[];
  props?: { name?: string; rows: Prop[]; extends?: string }[];
  /** Tràn chiều rộng, tự có tiêu đề, không mục lục */
  wide?: boolean;
  /** Trang không theo khuôn component */
  body?: ReactNode;
  sections?: { id: string; title: string }[];
};

const FIELD: Prop[] = [
  ['status', "'error'", '-', 'Viền đỏ báo lỗi. Nằm trong Form.Item thì tự nhận.'],
  ['disabled', 'boolean', 'false', 'Khóa ô.'],
];
const SELECT: Prop[] = [
  ['options', 'SelectOption[]', '-', 'Danh sách { value, label, disabled }.'],
  ['searchable', 'boolean', 'false', 'Hiện ô tìm trong danh sách. Gõ không dấu vẫn ra.'],
  ['placeholder', 'string', "'Chọn'", 'Chữ khi chưa chọn.'],
  ...FIELD,
];

const ALL: { title: string; pages: Page[] }[] = [
  {
    title: 'Bắt đầu',
    pages: [
      { slug: 'gioi-thieu', title: 'Giới thiệu', desc: 'Tổng quan token và component.', wide: true, body: <Overview />, sections: [] },
      { slug: 'cai-dat', title: 'Cài đặt', desc: 'Đưa design system vào một ứng dụng React.', body: <Install />, sections: [{ id: 'cai-goi', title: 'Cài gói' }, { id: 'boc-ung-dung', title: 'Bọc ứng dụng' }, { id: 'sua-token', title: 'Sửa token' }] },
    ],
  },
  {
    title: 'Nền tảng',
    pages: [
      { slug: 'mau', title: 'Màu', desc: 'Toàn bộ biến màu: nền, chữ, viền, biểu đồ và dải màu gốc. Tự đổi theo nền sáng và nền tối.', body: <Colors />, sections: [{ id: 'surface', title: 'Surface' }, { id: 'text', title: 'Text' }, { id: 'border', title: 'Border' }, { id: 'khac', title: 'Biểu đồ và lớp phủ' }, { id: 'dai-mau', title: 'Dải màu gốc' }] },
      { slug: 'chu', title: 'Chữ', desc: 'Font Inter và toàn bộ kiểu chữ, từ tiêu đề lớn tới chú thích.', body: <Typography />, sections: [] },
      { slug: 'khoang-cach', title: 'Khoảng cách', desc: 'Khoảng cách, bo góc và bóng.', body: <Spacing />, sections: [{ id: 'spacing', title: 'Khoảng cách' }, { id: 'radius', title: 'Bo góc' }, { id: 'shadow', title: 'Bóng' }] },
      { slug: 'logo', title: 'Logo và Favicon', desc: 'Logo Waves Group và bộ favicon của từng sản phẩm.', body: <Logos />, sections: [{ id: 'logo', title: 'Logo' }, { id: 'favicon', title: 'Favicon' }] },
      { slug: 'icon', title: 'Icon', desc: 'Bộ icon Lucide dùng chung cho mọi sản phẩm WG. Tìm theo tên tiếng Anh, bấm để sao chép tên.', body: <Icons />, sections: [] },
    ],
  },
  {
    title: 'Component',
    pages: [
      {
        slug: 'button', title: 'Button', desc: 'Nút bấm để thực hiện một hành động.', demo: 'button-demo',
        usage: `import { Button } from '@wavegroup/design-system';\n\n<Button appearance="outline" intent="neutral">Huỷ</Button>`,
        examples: [
          { id: 'kieu', title: 'Kiểu', file: 'button-appearance' },
          { id: 'muc-dich', title: 'Mục đích', note: 'Nút chính dùng brand, nút phụ dùng neutral, việc xoá dùng danger.', file: 'button-intent' },
          { id: 'co', title: 'Cỡ', file: 'button-size' },
          { id: 'icon', title: 'Kèm icon', file: 'button-icon' },
          { id: 'trang-thai', title: 'Trạng thái', file: 'button-state' },
        ],
        props: [{ extends: 'Button của Ant Design', rows: [
          ['appearance', "'solid' | 'soft' | 'outline' | 'ghost' | 'link'", "'solid'", 'Kiểu nút.'],
          ['intent', "'brand' | 'neutral' | 'danger'", "'brand'", 'Mục đích, quyết định màu.'],
          ['size', "'large' | 'medium' | 'small'", "'medium'", 'Cao 36, 32 hoặc 28.'],
          ['icon', 'ReactNode', '-', 'Icon đứng trước chữ.'],
          ['trailingIcon', 'ReactNode', '-', 'Icon đứng sau chữ.'],
          ['loading', 'boolean', 'false', 'Hiện vòng xoay và chặn bấm.'],
        ] }],
      },
      {
        slug: 'checkbox', title: 'Checkbox', desc: 'Ô để chọn một hoặc nhiều mục trong danh sách, hoặc bật tắt một lựa chọn cần bấm Lưu mới có hiệu lực.', demo: 'checkbox-demo',
        usage: `import { Checkbox } from '@wavegroup/design-system';\n\n<Checkbox onChange={(e) => setOn(e.target.checked)}>Tự đăng khi nhạc được duyệt</Checkbox>`,
        examples: [{ id: 'trang-thai', title: 'Trạng thái', file: 'checkbox-state' }],
        props: [{ extends: 'Checkbox của Ant Design', rows: [
          ['checked', 'boolean', '-', 'Đang chọn hay không.'],
          ['indeterminate', 'boolean', 'false', 'Mới chọn một phần nhóm con.'],
          ['disabled', 'boolean', 'false', 'Khóa ô.'],
          ['onChange', '(event) => void', '-', 'Chạy khi đổi lựa chọn.'],
        ] }],
      },
      {
        slug: 'icon-button', title: 'Icon Button', desc: 'Nút chỉ có icon, dùng khi chỗ hẹp và icon đã đủ nghĩa.', demo: 'icon-button-demo',
        usage: `import { Download } from 'lucide-react';\nimport { IconButton } from '@wavegroup/design-system';\n\n<IconButton aria-label="Tải bản nhạc" icon={<Download size={16} strokeWidth={1.5} />} />`,
        examples: [{ id: 'kieu', title: 'Kiểu', file: 'icon-button-appearance' }],
        props: [{ extends: 'Button, trừ kiểu link', rows: [
          ['icon', 'ReactNode', '-', 'Bắt buộc. Icon lucide 16px.'],
          ['aria-label', 'string', '-', 'Bắt buộc. Tên nút cho trình đọc màn hình.'],
        ] }],
      },
      {
        slug: 'input', title: 'Input', desc: 'Ô để nhập dữ liệu một dòng trong form, bộ lọc và thanh công cụ.', demo: 'input-demo', align: 'field',
        usage: `import { Input } from '@wavegroup/design-system';\n\n<Input placeholder="Nhập tên kênh" />`,
        examples: [
          { id: 'trong-form', title: 'Trong form', note: 'Nhãn và lời báo lỗi dùng Form của Ant Design, bấm Tạo kênh khi còn trống để xem lỗi.', file: 'input-form', align: 'field' },
          { id: 'trang-thai', title: 'Trạng thái', file: 'input-state', align: 'field' },
        ],
        props: [{ extends: 'Input của Ant Design, trừ size và variant', rows: FIELD }],
      },
      {
        slug: 'modal', title: 'Modal', desc: 'Khung nổi giữa màn hình để nhập, xem hoặc xác nhận. Cao theo nội dung.', demo: 'modal-demo',
        usage: `import { Modal } from '@wavegroup/design-system';\n\n<Modal open={open} onClose={close} onConfirm={save} title="Tạo kênh">…</Modal>`,
        examples: [
          { id: 'co', title: 'Cỡ', note: '480 xác nhận, 640 form ngắn, 800 form vừa, 960 form dài hoặc chia sẻ, 1200 có bảng, 1440 drill-down.', file: 'modal-size' },
          { id: 'xac-nhan', title: 'Xác nhận', note: 'Xoá hoặc việc không lấy lại được thì dùng intent="danger".', file: 'modal-confirm' },
        ],
        props: [
          { name: 'Modal', rows: [
            ['open', 'boolean', '-', 'Đang mở hay không.'],
            ['onClose', '() => void', '-', 'Chạy khi bấm ×, Huỷ, nền mờ hoặc Esc.'],
            ['title', 'ReactNode', '-', 'Tiêu đề.'],
            ['description', 'ReactNode', '-', 'Dòng mô tả dưới tiêu đề.'],
            ['size', '480 | 640 | 800 | 960 | 1200 | 1440', '640', 'Chiều rộng.'],
            ['onConfirm', '() => void', '-', 'Chạy khi bấm nút chính.'],
            ['confirmText', 'ReactNode', "'Lưu'", 'Chữ trên nút chính.'],
            ['cancelText', 'ReactNode', "'Huỷ'", 'Chữ trên nút phụ.'],
            ['confirmLoading', 'boolean', 'false', 'Nút chính hiện vòng xoay.'],
            ['confirmDisabled', 'boolean', 'false', 'Khóa nút chính.'],
            ['footer', 'ReactNode | null', '-', 'Thay phần chân, null để bỏ.'],
          ] },
          { name: 'ConfirmModal', extends: 'Modal, trừ size, children, footer', rows: [
            ['intent', "'default' | 'danger'", "'default'", 'Nút chính là Xác nhận hoặc Xoá.'],
          ] },
        ],
      },
      {
        slug: 'multi-select', title: 'Multi Select', desc: 'Chọn nhiều giá trị, mỗi giá trị hiện thành một tag.', demo: 'multi-select-demo', align: 'field',
        usage: `import { MultiSelect } from '@wavegroup/design-system';\n\n<MultiSelect options={genres} value={value} onChange={setValue} />`,
        examples: [{ id: 'gop', title: 'Gộp phần thừa', note: 'Giữ một dòng, phần không vừa gộp thành +N.', file: 'multi-select-collapse', align: 'field' }],
        props: [{ rows: [
          ['value', '(string | number)[]', '-', 'Các giá trị đang chọn.'],
          ['onChange', '(value) => void', '-', 'Chạy khi đổi lựa chọn.'],
          ['maxTagCount', "number | 'responsive'", '-', 'Số tag tối đa trước khi gộp.'],
          ...SELECT,
        ] }],
      },
      {
        slug: 'pagination', title: 'Pagination', desc: 'Chia danh sách dài thành nhiều trang và cho chọn số dòng hiện mỗi trang. Table đã gắn sẵn phần này.', demo: 'pagination-demo', align: 'full',
        usage: `import { Pagination } from '@wavegroup/design-system';\n\n<Pagination current={1} pageSize={10} total={240} onChange={load} />`,
        props: [{ rows: [
          ['current', 'number', '-', 'Trang hiện tại, bắt đầu từ 1.'],
          ['pageSize', 'number', '-', 'Số dòng mỗi trang.'],
          ['total', 'number', '-', 'Tổng số dòng.'],
          ['onChange', '(page, pageSize) => void', '-', 'Chạy khi đổi trang hoặc số dòng.'],
          ['pageSizeOptions', 'number[]', '[10, 20, 50, 100]', 'Các mức số dòng.'],
          ['selectedCount', 'number', '-', 'Có truyền thì hiện số dòng đã chọn.'],
          ['hidePageSize', 'boolean', 'false', 'Ẩn phần Hiển thị dòng.'],
        ] }],
      },
      {
        slug: 'password-input', title: 'Password Input', desc: 'Ô mật khẩu, có nút hiện và ẩn.', demo: 'password-input-demo', align: 'field',
        usage: `import { PasswordInput } from '@wavegroup/design-system';\n\n<PasswordInput />`,
        props: [{ extends: 'Input.Password của Ant Design', rows: FIELD }],
      },
      {
        slug: 'search-input', title: 'Search Input', desc: 'Ô tìm kiếm, nút xoá hiện khi đã nhập.', demo: 'search-input-demo', align: 'field',
        usage: `import { SearchInput } from '@wavegroup/design-system';\n\n<SearchInput onChange={(e) => setQuery(e.target.value)} />`,
        props: [{ extends: 'Input', rows: [['placeholder', 'string', "'Tìm kiếm'", 'Chữ khi chưa nhập.'], ...FIELD] }],
      },
      {
        slug: 'select', title: 'Select', desc: 'Chọn một giá trị trong danh sách.', demo: 'select-demo', align: 'field',
        usage: `import { Select } from '@wavegroup/design-system';\n\n<Select options={genres} value={value} onChange={setValue} />`,
        examples: [
          { id: 'tim-kiem', title: 'Có tìm kiếm', note: 'Danh sách dài thì bật searchable. Gõ “nhac” vẫn ra “Nhạc phim”.', file: 'select-search', align: 'field' },
          { id: 'trang-thai', title: 'Trạng thái', file: 'select-state', align: 'field' },
        ],
        props: [{ rows: [
          ['value', 'string | number', '-', 'Giá trị đang chọn.'],
          ['onChange', '(value) => void', '-', 'Chạy khi đổi lựa chọn.'],
          ...SELECT,
        ] }],
      },
      {
        slug: 'table', title: 'Table', desc: 'Bảng hiện danh sách nhiều dòng, nhiều cột. Có chọn dòng, sắp xếp và phân trang.', demo: 'table-demo', align: 'full',
        usage: `import { Table } from '@wavegroup/design-system';\n\n<Table rowKey="id" dataSource={channels} columns={columns} />`,
        examples: [
          { id: 'chon-dong', title: 'Chọn dòng và thao tác', note: 'Bấm nút thùng rác để xem modal xác nhận xoá.', file: 'table-actions', align: 'full' },
          { id: 'dashboard', title: 'Trong dashboard và modal', note: 'Đầu bảng không nền.', file: 'table-dashboard', align: 'full' },
        ],
        props: [
          { name: 'Table', extends: 'Table của Ant Design', rows: [
            ['columns', 'TableColumn[]', '-', 'Cột rộng 160, 240, 320 hoặc để trống cho lấp đầy.'],
            ['type', "'default' | 'dashboard'", "'default'", 'Danh sách, hoặc bảng trong dashboard và modal.'],
            ['pagination', 'false | TablePagination', '-', 'false để tắt. Phân trang ở server thì truyền current, pageSize, total, onChange.'],
            ['rowSelection', 'object', '-', 'Có truyền thì hiện cột chọn.'],
          ] },
          { name: 'TableColumn', extends: 'cột của Ant Design', rows: [
            ['kind', "'number' | 'action'", '-', 'Cột số căn phải, hoặc cột nút thao tác.'],
          ] },
        ],
      },
      {
        slug: 'tag', title: 'Tag', desc: 'Nhãn ngắn để phân loại hoặc báo trạng thái. Có đủ 18 màu.', demo: 'tag-demo',
        usage: `import { Tag } from '@wavegroup/design-system';\n\n<Tag color="green">Đang hoạt động</Tag>`,
        examples: [
          { id: 'mau', title: 'Màu', file: 'tag-color' },
          { id: 'icon', title: 'Kèm icon', file: 'tag-icon' },
          { id: 'them-bo', title: 'Thêm và bỏ tag', file: 'tag-edit' },
          { id: 'co', title: 'Cỡ', note: 'Cỡ input chỉ dùng trong ô chọn nhiều và bộ lọc.', file: 'tag-size' },
        ],
        props: [{ extends: 'Tag của Ant Design', rows: [
          ['color', 'TagColor', "'slate'", 'Một trong 18 màu.'],
          ['size', "'default' | 'input'", "'default'", 'Cao 28 hoặc 24.'],
          ['icon', 'ReactNode', '-', 'Icon đứng trước chữ.'],
          ['closable', 'boolean', 'false', 'Hiện nút ×.'],
          ['onClose', '() => void', '-', 'Chạy khi bấm ×.'],
        ] }],
      },
      {
        slug: 'text-area', title: 'Text Area', desc: 'Ô nhập nhiều dòng.', demo: 'textarea-demo', align: 'field',
        usage: `import { TextArea } from '@wavegroup/design-system';\n\n<TextArea showCount maxLength={200} />`,
        examples: [
          { id: 'dem-ky-tu', title: 'Đếm ký tự', file: 'textarea-count', align: 'field' },
          { id: 'trang-thai', title: 'Trạng thái', file: 'textarea-state', align: 'field' },
        ],
        props: [{ extends: 'Input.TextArea của Ant Design', rows: [['showCount', 'boolean', 'false', 'Hiện số ký tự đã nhập.'], ['maxLength', 'number', '-', 'Số ký tự tối đa.'], ...FIELD] }],
      },
    ],
  },
];
export const GROUPS = [
  ...ALL.map((g) => (g.title === 'Component' ? { ...g, pages: [...g.pages, ...MORE].sort((a, b) => a.title.localeCompare(b.title)) } : g)),
  { title: 'Template', pages: [LAYOUT] },
];
export const PAGES = GROUPS.flatMap((g) => g.pages);
