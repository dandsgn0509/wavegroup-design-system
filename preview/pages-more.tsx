import type { Example, Page, Prop } from './pages';

const PKG = '@wavegroup/design-system';
const use = (names: string, code: string) => `import { ${names} } from '${PKG}';\n\n${code}`;
const ex = (id: string, title: string, file: string, align?: Example['align'], note?: string): Example => ({ id, title, file, align, note });

const PICK: Prop[] = [
  ['value', 'Dayjs | null', '-', 'Giá trị đang chọn.'],
  ['onChange', '(value) => void', '-', 'Chạy khi chọn xong hoặc xoá.'],
  ['status', "'error'", '-', 'Viền đỏ báo lỗi. Nằm trong FormField thì tự nhận.'],
  ['disabled', 'boolean', 'false', 'Khóa ô.'],
];
const RANGE: Prop[] = [['value', 'DateRange', '-', 'Cặp [từ, đến], null khi chưa chọn.'], ...PICK.slice(1)];
const OPEN: Prop[] = [
  ['open', 'boolean', '-', 'Đang mở hay không.'],
  ['onClose', '() => void', '-', 'Chạy khi bấm ×, nền mờ hoặc phím Esc.'],
  ['title', 'ReactNode', '-', 'Tiêu đề.'],
];
const SERIES: Prop[] = [
  ['data', 'ChartPoint[]', '-', 'Danh sách { label, values }. Mỗi số trong values ứng với một chuỗi.'],
  ['series', 'ChartSeries[]', '-', 'Danh sách { label, color }. Bỏ trống color thì lấy màu theo thứ tự.'],
  ['format', '(n: number) => string', '1.234', 'Cách viết con số.'],
];
const SHARE: Prop[] = [['data', 'SharePart[]', '-', 'Danh sách { label, value, color }.'], ['format', '(n: number) => string', '1.234', 'Cách viết con số.']];

export const MORE: Page[] = [
  {
    slug: 'radio', title: 'Radio', desc: 'Nút tròn để chọn đúng một mục trong nhóm. Luôn đi theo nhóm từ 2 mục trở lên.', demo: 'radio-demo',
    usage: use('RadioGroup', '<RadioGroup options={options} value={value} onChange={(e) => setValue(e.target.value)} />'),
    examples: [ex('trang-thai', 'Xếp dọc và trạng thái khóa', 'radio-state')],
    props: [{ name: 'RadioGroup', extends: 'Radio.Group của Ant Design', rows: [
      ['options', '{ value, label, disabled }[]', '-', 'Các mục để chọn.'],
      ['vertical', 'boolean', 'false', 'Xếp dọc, dùng khi nhãn dài hoặc có từ 4 mục.'],
    ] }],
  },
  {
    slug: 'switch', title: 'Switch', desc: 'Công tắc để bật hoặc tắt một thiết lập, có hiệu lực ngay khi gạt mà không cần bấm Lưu.', demo: 'switch-demo',
    usage: use('Switch', '<Switch label="Tự đăng video" checked={on} onChange={setOn} />'),
    examples: [ex('trang-thai', 'Trạng thái', 'switch-state')],
    props: [{ extends: 'Switch của Ant Design', rows: [['label', 'ReactNode', '-', 'Nhãn đứng trước công tắc. Bấm vào nhãn cũng gạt được.'], ['disabled', 'boolean', 'false', 'Khóa công tắc.']] }],
  },
  {
    slug: 'tab', title: 'Tab', desc: 'Chuyển giữa các nhóm nội dung cùng cấp trong một trang mà không rời trang.', demo: 'tab-demo', align: 'block',
    usage: use('Tabs', '<Tabs items={[{ key: \'video\', label: \'Video\', count: 128, children: <Videos /> }]} />'),
    examples: [ex('icon-nut', 'Kèm icon và nút', 'tab-extra', 'block')],
    props: [
      { name: 'Tabs', rows: [
        ['items', 'TabItem[]', '-', 'Danh sách tab.'], ['activeKey', 'string', '-', 'Tab đang mở, khi tự điều khiển.'], ['defaultActiveKey', 'string', '-', 'Tab mở lúc đầu.'],
        ['onChange', '(key) => void', '-', 'Chạy khi đổi tab.'], ['extra', 'ReactNode', '-', 'Nút hoặc ô tìm ở cuối hàng tab.'],
      ] },
      { name: 'TabItem', rows: [
        ['label', 'ReactNode', '-', 'Tên tab.'], ['count', 'number | string', '-', 'Số lượng, hiện trong ngoặc. Ví dụ 12 hoặc "4/4".'], ['icon', 'ReactNode', '-', 'Icon đứng trước tên.'],
        ['disabled', 'boolean', 'false', 'Khóa tab.'], ['children', 'ReactNode', '-', 'Nội dung của tab.'],
      ] },
    ],
  },
  {
    slug: 'tooltip', title: 'Tooltip', desc: 'Khung thông tin hiện ra khi rê chuột, để giải thích hoặc xem số liệu trên biểu đồ.', demo: 'tooltip-demo',
    usage: use('Tooltip', '<Tooltip content="Chỉ tính bản nhạc đã công khai">\n  <Button>Lượt nghe</Button>\n</Tooltip>'),
    examples: [ex('so-lieu', 'Số liệu', 'tooltip-data')],
    props: [
      { name: 'Tooltip', rows: [['content', 'ReactNode', '-', 'Chữ giải thích, hoặc TooltipData cho số liệu.'], ['placement', 'string', "'top'", 'Vị trí so với phần tử.']] },
      { name: 'TooltipData', rows: [
        ['title', 'ReactNode', '-', 'Dòng đầu, thường là ngày.'], ['total', '{ label, value }', '-', 'Dòng tổng.'], ['groupLabel', 'ReactNode', '-', 'Tên nhóm số liệu.'],
        ['rows', '{ label, value, color }[]', '-', 'Từng dòng số liệu. Màu chấm trùng màu trên biểu đồ.'], ['action', '{ label, onClick }', '-', 'Link xem chi tiết.'],
      ] },
    ],
  },
  {
    slug: 'segmented', title: 'Segmented', desc: 'Chuyển giữa vài kiểu xem hoặc vài nhóm nội dung cấp hai.', demo: 'segmented-demo',
    usage: use('Segmented', '<Segmented options={options} value={view} onChange={setView} />'),
    examples: [
      ex('kieu', 'Kiểu', 'segmented-appearance', undefined, 'Kiểu default đổi cách xem ở thanh công cụ và đầu card. Kiểu outline chọn một giá trị trong form.'),
      ex('co', 'Cỡ và icon', 'segmented-size', undefined, 'Cỡ nhỏ cho đầu card trong dashboard.'),
    ],
    props: [{ rows: [
      ['options', '{ value, label, icon, disabled }[]', '-', 'Từ 2 đến 5 mục.'], ['value', 'string | number', '-', 'Mục đang chọn.'], ['onChange', '(value) => void', '-', 'Chạy khi đổi mục.'],
      ['appearance', "'default' | 'outline'", "'default'", 'Kiểu hiện.'], ['size', "'small' | 'medium'", "'medium'", 'Cao 28 hoặc 32.'], ['disabled', 'boolean', 'false', 'Khóa cả cụm.'],
    ] }],
  },
  {
    slug: 'breadcrumb', title: 'Breadcrumb', desc: 'Cho biết trang hiện tại nằm ở đâu và quay lại cấp trên bằng một lần bấm.', demo: 'breadcrumb-demo',
    usage: use('Breadcrumb', "<Breadcrumb items={[{ label: 'Danh sách kênh', href: '/channels' }, { label: 'Lofi Night' }]} />"),
    examples: [ex('nhieu-cap', 'Nhiều cấp', 'breadcrumb-long', undefined, 'Từ 5 cấp trở lên thì các cấp giữa gom vào nút ba chấm.')],
    props: [{ rows: [['items', '{ label, href, onClick }[]', '-', 'Từ cấp cao nhất tới trang hiện tại. Mục cuối không bấm được.']] }],
  },
  {
    slug: 'dropdown-menu', title: 'Dropdown Menu', desc: 'Danh sách thao tác hoặc lựa chọn, mở ra khi bấm nút.', demo: 'dropdown-menu-demo',
    usage: use('DropdownMenu', "<DropdownMenu items={[{ key: 'edit', label: 'Sửa', onClick: edit }]}>\n  <Button>Thao tác</Button>\n</DropdownMenu>"),
    examples: [ex('nhom', 'Nhóm, menu con và phím tắt', 'dropdown-menu-group')],
    props: [
      { name: 'DropdownMenu', rows: [['items', 'MenuItem[]', '-', 'Các dòng trong menu.'], ['placement', 'string', "'bottomLeft'", 'Vị trí so với nút.'], ['children', 'ReactElement', '-', 'Nút mở menu.']] },
      { name: 'MenuItem', rows: [
        ['type', "'item' | 'label' | 'separator'", "'item'", 'Dòng bấm được, tên nhóm, hoặc đường kẻ.'], ['label', 'ReactNode', '-', 'Chữ trên dòng.'], ['icon', 'ReactNode', '-', 'Icon đứng trước.'],
        ['shortcut', 'ReactNode', '-', 'Phím tắt ở bên phải.'], ['danger', 'boolean', 'false', 'Chữ đỏ cho việc xoá.'], ['disabled', 'boolean', 'false', 'Khóa dòng.'], ['children', 'MenuItem[]', '-', 'Menu con.'], ['onClick', '() => void', '-', 'Chạy khi bấm.'],
      ] },
    ],
  },
  {
    slug: 'date-picker', title: 'Date Picker', desc: 'Chọn một ngày hoặc một khoảng ngày, dùng trong form và bộ lọc.', demo: 'date-picker-demo', align: 'field',
    usage: use('DatePicker, DateRangePicker', '<DatePicker value={date} onChange={setDate} />\n<DateRangePicker quickRanges value={range} onChange={setRange} />'),
    examples: [
      ex('khoang', 'Khoảng ngày', 'date-picker-range', 'field'),
      ex('chon-nhanh', 'Khoảng ngày có chọn nhanh', 'date-picker-quick', 'field', 'Khoảng đang chọn trùng một mục bên trái thì mục đó được tô xanh.'),
      ex('mo-san', 'Lịch mở sẵn', 'date-picker-panel', 'block', 'Hai kiểu lịch ở trạng thái mở, để xem nhanh.'),
      ex('loai', 'Tháng, năm và trạng thái', 'date-picker-type', 'field'),
    ],
    props: [
      { name: 'DatePicker', rows: [['picker', "'date' | 'month' | 'year'", "'date'", 'Chọn ngày, cả tháng hoặc cả năm.'], ...PICK] },
      { name: 'DateRangePicker', rows: [['quickRanges', 'boolean | QuickRange[]', 'false', 'Cột chọn nhanh. true là Hôm nay, 7, 30, 60 ngày.'], ...RANGE] },
    ],
  },
  {
    slug: 'time-picker', title: 'Time Picker', desc: 'Chọn giờ và phút, thường đi cạnh Date Picker.', demo: 'time-picker-demo', align: 'field',
    usage: use('TimePicker', '<TimePicker minuteStep={15} value={time} onChange={setTime} />'),
    examples: [ex('khoang', 'Khoảng giờ', 'time-picker-range', 'field')],
    props: [
      { name: 'TimePicker', rows: [['minuteStep', '1 | 5 | 10 | 15 | 30', '5', 'Bước phút.'], ...PICK] },
      { name: 'TimeRangePicker', rows: [['minuteStep', '1 | 5 | 10 | 15 | 30', '5', 'Bước phút.'], ...RANGE] },
    ],
  },
  {
    slug: 'input-range', title: 'Input Range', desc: 'Khoảng số từ, đến. Từ lớn hơn Đến thì tự báo lỗi.', demo: 'input-range-demo', align: 'field',
    usage: use('InputRange', '<InputRange min={0} value={views} onChange={setViews} />'),
    examples: [ex('trang-thai', 'Trạng thái', 'input-range-state', 'field')],
    props: [{ rows: [
      ['value', '[number | null, number | null]', '-', 'Cặp số từ, đến.'], ['onChange', '(value) => void', '-', 'Chạy khi đổi một trong hai số.'], ['min', 'number', '-', 'Số nhỏ nhất.'], ['max', 'number', '-', 'Số lớn nhất.'],
      ['labels', '[string, string]', "['Từ', 'Đến']", 'Chữ gợi ý trong hai ô.'], ['disabled', 'boolean', 'false', 'Khóa cả hai ô.'],
    ] }],
  },
  {
    slug: 'form-field', title: 'Form Field', desc: 'Khung của một ô nhập trong form: nhãn ở trên, gợi ý và lỗi ở dưới.', demo: 'form-field-demo', align: 'field',
    usage: use('FormField, Input', '<FormField label="Tên album" required error={error}>\n  <Input />\n</FormField>'),
    examples: [ex('loi', 'Báo lỗi trong form', 'form-field-error', 'field', 'Có error thì ô bên trong tự chuyển viền đỏ.')],
    props: [{ rows: [
      ['label', 'ReactNode', '-', 'Nhãn, bấm vào thì con trỏ nhảy vào ô.'], ['required', 'boolean', 'false', 'Hiện dấu * đỏ.'], ['helper', 'ReactNode', '-', 'Dòng gợi ý.'], ['error', 'ReactNode', '-', 'Dòng lỗi.'], ['children', 'ReactElement', '-', 'Một ô nhập.'],
    ] }],
  },
  {
    slug: 'alert', title: 'Alert', desc: 'Thông báo nằm cố định trong trang hoặc modal, ở lại tới khi vấn đề được xử lý.', demo: 'alert-demo', align: 'block',
    usage: use('Alert', '<Alert intent="warning" title="3 kênh sắp hết hạn kết nối" />'),
    examples: [ex('muc-dich', 'Mục đích', 'alert-intent', 'block')],
    props: [{ rows: [
      ['intent', "'information' | 'success' | 'warning' | 'danger'", "'information'", 'Mức độ, quyết định màu và icon.'], ['title', 'ReactNode', '-', 'Dòng chính.'], ['description', 'ReactNode', '-', 'Giải thích hoặc cách xử lý.'],
      ['action', '{ label, onClick }', '-', 'Nút chữ dưới mô tả.'], ['onClose', '() => void', '-', 'Có truyền thì hiện nút ×.'], ['hideIcon', 'boolean', 'false', 'Ẩn icon.'],
    ] }],
  },
  {
    slug: 'message', title: 'Message', desc: 'Thông báo nổi ngắn một dòng, xác nhận thao tác vừa bấm.', demo: 'message-demo',
    usage: use('useMessage', "const message = useMessage();\nmessage.success('Đã lưu');"),
    examples: [ex('muc-dich', 'Mục đích', 'message-intent', undefined, 'message.loading trả về một hàm, gọi hàm đó để đóng khi xong việc.')],
    props: [{ name: 'useMessage()', rows: [
      ['info, success', '(content) => () => void', '-', 'Thông tin, thành công.'], ['warning, error', '(content) => () => void', '-', 'Cảnh báo, lỗi.'], ['loading', '(content) => () => void', '-', 'Ở lại tới khi gọi hàm trả về.'],
    ] }],
  },
  {
    slug: 'notification', title: 'Notification', desc: 'Thông báo nổi ở góc trên bên phải, báo kết quả của việc chạy nền.', demo: 'notification-demo',
    usage: use('useNotification', "const notification = useNotification();\nnotification.success({ title: 'Đã render xong 12 video' });"),
    examples: [ex('muc-dich', 'Mục đích', 'notification-intent')],
    props: [{ name: 'useNotification()', rows: [
      ['title', 'ReactNode', '-', 'Dòng chính.'], ['description', 'ReactNode', '-', 'Chi tiết.'], ['action', '{ label, onClick }', '-', 'Nút bên dưới.'],
    ] }],
  },
  {
    slug: 'stepper', title: 'Stepper', desc: 'Cho biết đang ở bước nào. Stepper dùng cho form nhiều bước, RunSteps dùng cho tiến độ lệnh sản xuất.', demo: 'stepper-demo', align: 'block',
    usage: use('Stepper', "<Stepper current={1} items={[{ title: 'Chọn nhạc' }, { title: 'Dựng bìa' }, { title: 'Phát hành' }]} />"),
    examples: [ex('doc', 'Xếp dọc', 'stepper-vertical'), ex('lenh', 'Tiến độ lệnh', 'stepper-run', 'block', 'Bước đang chạy có nút để dừng.')],
    props: [
      { name: 'Stepper', rows: [['items', '{ title, description }[]', '-', 'Từ 2 đến 5 bước khi nằm ngang.'], ['current', 'number', '-', 'Bước đang làm, đếm từ 0. Bằng số bước thì xong hết.'], ['direction', "'horizontal' | 'vertical'", "'horizontal'", 'Hướng xếp.']] },
      { name: 'RunStep', rows: [['label', 'ReactNode', '-', 'Tên bước.'], ['state', "'waiting' | 'running' | 'review' | 'done' | 'error'", '-', 'Trạng thái, quyết định màu và icon.'], ['onClick', '() => void', '-', 'Mở chi tiết bước.'], ['onCancel', '() => void', '-', 'Dừng bước đang chạy.']] },
    ],
  },
  {
    slug: 'upload', title: 'Upload', desc: 'Tải file từ máy lên, gồm vùng kéo thả và danh sách file.', demo: 'upload-demo', align: 'block',
    usage: use('UploadArea, UploadItem', '<UploadArea accept=".mp3,.wav" maxSize={50} onFiles={add} />\n<UploadItem name="mua-ben-hien.wav" size={24640000} onRemove={remove} />'),
    examples: [ex('file', 'Trạng thái của file', 'upload-item', 'block'), ex('vung', 'Lỗi và khóa', 'upload-state', 'block')],
    props: [
      { name: 'UploadArea', rows: [
        ['onFiles', '(files: File[]) => void', '-', 'Nhận các file hợp lệ. File sai bị bỏ lại và báo lỗi.'], ['accept', 'string', '-', 'Loại file nhận, ví dụ ".mp3,.wav".'], ['maxSize', 'number', '-', 'Dung lượng tối đa mỗi file, tính bằng MB.'],
        ['multiple', 'boolean', 'true', 'Nhận nhiều file.'], ['hint', 'ReactNode', '-', 'Dòng gợi ý.'], ['error', 'ReactNode', '-', 'Lỗi từ bên ngoài, ví dụ từ server.'],
      ] },
      { name: 'UploadItem', rows: [
        ['name', 'string', '-', 'Tên file.'], ['size', 'number', '-', 'Dung lượng tính bằng byte.'], ['status', "'success' | 'uploading' | 'error'", "'success'", 'Trạng thái.'], ['percent', 'number', '0', 'Phần trăm đã tải.'], ['onRemove', '() => void', '-', 'Dừng hoặc xoá file.'], ['onRetry', '() => void', '-', 'Tải lại khi lỗi.'],
      ] },
    ],
  },
  {
    slug: 'bulk-action', title: 'Bulk Action', desc: 'Thanh thao tác cho nhiều dòng cùng lúc. Hiện khi tick chọn dòng trong bảng, ẩn khi bỏ chọn hết.', demo: 'bulk-action-demo', align: 'full',
    usage: use('BulkAction, Button', '<BulkAction count={keys.length} unit="kênh" onClear={() => setKeys([])}>\n  <Button appearance="soft">Chia sẻ</Button>\n</BulkAction>'),
    props: [{ rows: [
      ['count', 'number', '-', 'Số dòng đang chọn. Bằng 0 thì thanh tự ẩn.'], ['unit', 'string', "'dòng'", 'Tên thứ đang chọn.'], ['onClear', '() => void', '-', 'Bỏ chọn hết.'], ['children', 'ReactNode', '-', 'Các nút, dùng appearance="soft".'], ['inline', 'boolean', 'false', 'Đặt trong luồng trang thay vì nổi ở cạnh dưới màn hình.'],
    ] }],
  },
  {
    slug: 'drawer', title: 'Drawer', desc: 'Khung trượt từ bên phải, cao bằng màn hình. Dùng khi cần xem hoặc sửa một mục mà vẫn thấy trang phía sau.', demo: 'drawer-demo',
    usage: use('Drawer', '<Drawer open={open} onClose={close} onConfirm={save} title="Sửa bản nhạc">…</Drawer>'),
    props: [{ rows: [
      ...OPEN, ['size', '480 | 640 | 800', '480', 'Bề rộng.'], ['description', 'ReactNode', '-', 'Dòng phụ dưới tiêu đề.'], ['confirmText', 'ReactNode', "'Lưu'", 'Chữ trên nút chính.'], ['onConfirm', '() => void', '-', 'Chạy khi bấm nút chính.'], ['confirmLoading', 'boolean', 'false', 'Nút chính quay và chặn bấm.'], ['footer', 'ReactNode', '-', 'Thay chân khung, null để bỏ.'],
    ] }],
  },
  {
    slug: 'filter', title: 'Filter', desc: 'Bộ lọc của trang danh sách và modal drill-down. Thay đổi chỉ có hiệu lực khi bấm Áp dụng.', demo: 'filter-demo', align: 'full',
    usage: use('FilterPanel, FilterTier, FilterField', '<FilterPanel open={open} onCollapse={close} dirty={dirty} onApply={apply} onReset={reset}>\n  <FilterTier title="Kênh" count={1}>\n    <FilterField label="Trạng thái">…</FilterField>\n  </FilterTier>\n</FilterPanel>'),
    props: [
      { name: 'FilterPanel', rows: [
        ['layout', "'page' | 'modal'", "'page'", '4 cột ở trang danh sách, 2 cột trong modal.'], ['dirty', 'boolean', '-', 'Có thay đổi chưa áp dụng.'], ['result', 'string', '-', 'Số kết quả xem trước, ví dụ "2.379 kênh", hiện sau chữ Áp dụng.'], ['counting', 'boolean', 'false', 'Đang đếm kết quả.'], ['onApply', '() => void', '-', 'Áp dụng bộ lọc.'], ['onReset', '() => void', '-', 'Đặt lại.'], ['onCollapse', '() => void', '-', 'Thu gọn bảng lọc.'],
      ] },
      { name: 'FilterTier', rows: [['title', 'ReactNode', '-', 'Tên cụm.'], ['count', 'number', '-', 'Số bộ lọc trong cụm.'], ['active', 'number', '0', 'Số bộ lọc đang có giá trị.']] },
      { name: 'FilterField', rows: [['label', 'ReactNode', '-', 'Tên bộ lọc.'], ['active', 'boolean', 'false', 'Hiện chấm xanh và nút Xóa.'], ['onClear', '() => void', '-', 'Xóa riêng bộ lọc này.']] },
      { name: 'FilterDateRange', rows: [['value', 'DateRange', '-', 'Khoảng ngày.'], ['days', 'number[]', '[7, 28, 90]', 'Các nút chọn nhanh.']] },
      { name: 'FilterBulkSearch', rows: [['value', '{ label, missing }', '-', 'Danh sách đã dán. Bỏ trống thì hiện nút dán.'], ['onOpen', '() => void', '-', 'Mở modal tìm hàng loạt.']] },
      { name: 'FilterSummary', rows: [['chips', 'FilterChip[]', '-', 'Các điều kiện đang áp dụng.'], ['onClearAll', '() => void', '-', 'Xóa tất cả.'], ['onOpen', '() => void', '-', 'Mở lại bảng lọc. Bỏ trống khi bảng đang mở.']] },
    ],
  },
  {
    slug: 'modal-drill-down', title: 'Modal Drill-down', desc: 'Modal 1440 xem chi tiết một con số trong dashboard: chọn một dòng bên trái, bảng bên phải đổi theo.', demo: 'modal-drilldown-demo',
    usage: use('DrilldownModal', "<DrilldownModal\n  open={open} onClose={close} title=\"Kênh theo doanh thu\"\n  list={{ title: 'Dự án (3)', children: <Table type=\"dashboard\" /> }}\n  detail={{ title: 'Kênh (5)', children: <Table type=\"dashboard\" /> }}\n/>"),
    props: [
      { name: 'DrilldownModal', rows: [...OPEN, ['description', 'ReactNode', '-', 'Dòng phụ dưới tiêu đề.'], ['updatedAt', 'ReactNode', '-', 'Thời điểm cập nhật số liệu.'], ['toolbar', 'ReactNode', '-', 'Nút phụ ở góc phải, ví dụ Bộ lọc. Không đặt ô chọn ngày, khoảng ngày theo dashboard.'], ['list', 'DrilldownColumn', '-', 'Cột trái. Bỏ trống thì chỉ có một bảng.'], ['detail', 'DrilldownColumn', '-', 'Cột phải.']] },
      { name: 'DrilldownColumn', rows: [['title', 'ReactNode', '-', 'Tên cột.'], ['search', '{ value, onChange, placeholder }', '-', 'Ô tìm ở đầu cột.'], ['onFilter', '() => void', '-', 'Có truyền thì hiện nút Bộ lọc.'], ['filtering', 'boolean', 'false', 'Đang có điều kiện lọc, nút Bộ lọc chuyển xanh.'], ['filterPanel', 'ReactNode', '-', 'FilterSummary và FilterPanel layout="modal", nằm trên bảng.'], ['onCopyAll', '() => void', '-', 'Có truyền thì hiện nút Sao chép tất cả.'], ['children', 'ReactNode', '-', 'Bảng.']] },
    ],
  },
  {
    slug: 'modal-picker', title: 'Modal Picker', desc: 'Modal chọn nhiều mục từ một danh sách có sẵn, cột bên cạnh giữ các mục đã chọn.', demo: 'modal-picker-demo',
    usage: use('PickerModal', '<PickerModal\n  open={open} onClose={close} title="Chọn kênh" unit="kênh"\n  rows={channels} rowKey={(c) => c.id} labelOf={(c) => c.name}\n  columns={columns} onConfirm={save}\n/>'),
    props: [{ rows: [
      ...OPEN, ['size', '960 | 1200', '960', '1200 khi nhiều cột, có ảnh hoặc sóng nhạc.'], ['rows', 'T[]', '-', 'Toàn bộ dòng.'], ['rowKey', '(row) => string', '-', 'Khóa của dòng.'], ['columns', 'TableColumn[]', '-', 'Cột của bảng.'], ['labelOf', '(row) => string', '-', 'Tên hiện ở cột đã chọn.'], ['searchOf', '(row) => string', 'labelOf', 'Chữ dùng để tìm.'], ['unit', 'string', '-', 'Tên thứ đang chọn.'], ['defaultValue', 'string[]', '[]', 'Các mục đã chọn sẵn.'], ['onConfirm', '(keys) => void', '-', 'Nhận danh sách khóa.'], ['onFilter', '() => void', '-', 'Có truyền thì hiện nút phễu.'],
    ] }],
  },
  {
    slug: 'resource', title: 'Resources', desc: 'Hiện ảnh, video, nhạc trong kho và trong modal chọn tài nguyên.', demo: 'resource-demo', align: 'block',
    usage: use('ResourceCard', '<ResourceCard type="image" name="bia-mua-dem" meta="JPG · 1920 × 1080 · 2,4 MB" thumbnail={url} />'),
    examples: [
      ex('nhac', 'Dòng nhạc', 'resource-music', 'block', 'Bấm nút phát để nghe thử. Đã chọn thì ẩn sóng nhạc.'),
      ex('o-chon', 'Ô ảnh và video để chọn', 'resource-tile', 'block', 'Rê chuột vào để hiện nút xem và thêm.'),
      ex('video', 'Trình phát video', 'resource-video'),
    ],
    props: [
      { name: 'ResourceCard', rows: [
        ['type', "'image' | 'video' | 'music'", '-', 'Loại tài nguyên.'], ['name', 'string', '-', 'Tên.'], ['meta', 'ReactNode', '-', 'Định dạng, thông số, dung lượng.'], ['thumbnail', 'string', '-', 'Ảnh đại diện. Nhạc hiện sóng nên không cần.'], ['usage', 'number', '-', 'Số lần đã dùng.'], ['duration', 'number', '-', 'Thời lượng tính bằng giây.'], ['project', 'string', '-', 'Tên dự án gốc.'], ['folders', 'number', '-', 'Số thư mục đang chứa.'], ['selected', 'boolean', 'false', 'Đang được chọn.'], ['menu', 'MenuItem[]', '-', 'Menu ba chấm.'],
      ] },
      { name: 'ResourceTile', rows: [['type', "'image' | 'video'", '-', 'Loại.'], ['name', 'string', '-', 'Tên.'], ['onPreview', '() => void', '-', 'Xem thử.'], ['onAdd', '() => void', '-', 'Thêm vào danh sách chọn.'], ['actions', 'ReactNode', '-', 'Các ResourceButton ở góc.']] },
      { name: 'MusicRow', rows: [['name', 'string', '-', 'Tên bản nhạc.'], ['duration', 'number', '-', 'Thời lượng tính bằng giây.'], ['src', 'string', '-', 'File nhạc. Bỏ trống thì không có nút phát.'], ['selected', 'boolean', 'false', 'Đã chọn.'], ['onToggle', '() => void', '-', 'Thêm vào hoặc bớt ra.']] },
      { name: 'VideoPlayer', rows: [['src', 'string', '-', 'File video.'], ['title', 'string', '-', 'Tên video.'], ['poster', 'string', '-', 'Ảnh hiện trước khi phát.']] },
    ],
  },
  {
    slug: 'sidebar', title: 'Sidebar', desc: 'Thanh menu bên trái để chuyển giữa các module. Mỗi màn chỉ có một mục được chọn.', demo: 'sidebar-demo',
    usage: use('Sidebar', '<Sidebar items={menu} selectedKey={key} onSelect={open} user={user} />'),
    props: [
      { name: 'Sidebar', rows: [['items', 'SidebarItem[]', '-', 'Các module.'], ['selectedKey', 'string', '-', 'Mục đang mở. Module chứa nó tự xổ ra.'], ['onSelect', '(key) => void', '-', 'Chạy khi bấm một mục.'], ['user', '{ name, detail, avatar, menu }', '-', 'Tài khoản ở đầu thanh. Bỏ trống khi nằm trong AppShell.'], ['footer', 'ReactNode', '<Logo />', 'Chân thanh.']] },
      { name: 'SidebarItem', rows: [['key', 'string', '-', 'Khóa.'], ['label', 'ReactNode', '-', 'Tên.'], ['icon', 'ReactNode', '-', 'Icon của module.'], ['children', '({ key, label } | { group })[]', '-', 'Mục con và tên nhóm.']] },
    ],
  },
  {
    slug: 'kpi-card', title: 'KPI Card', desc: 'Thẻ một con số ở đầu dashboard, bấm vào để mở chi tiết.', demo: 'kpi-card-demo', align: 'block',
    usage: use('KpiCard', '<KpiCard label="Bản nhạc đã phát hành" value="1.073" meta="Tăng 26 so với tháng trước" />'),
    props: [{ rows: [['label', 'ReactNode', '-', 'Tên chỉ số.'], ['value', 'ReactNode', '-', 'Con số.'], ['meta', 'ReactNode', '-', 'Giải thích hoặc so với kỳ trước.'], ['dot', 'boolean', 'false', 'Chấm báo cần chú ý.'], ['warning', 'string', '-', 'Lý do số liệu có thể thiếu.'], ['onClick', '() => void', '-', 'Có truyền thì cả thẻ bấm được.']] }],
  },
  {
    slug: 'chart', title: 'Chart', desc: 'Biểu đồ cho dashboard. Rê chuột hoặc dùng phím Tab để xem số liệu.', demo: 'chart-demo', align: 'block',
    usage: use('ChartCard, LineChart', "<ChartCard title=\"Lượt nghe theo ngày\">\n  <LineChart data={[{ label: '1/12', values: [84] }]} series={[{ label: 'Lofi' }]} />\n</ChartCard>"),
    examples: [
      ex('cot', 'Cột', 'chart-column', 'block'),
      ex('cot-chong', 'Cột chồng', 'chart-stacked', 'block'),
      ex('thanh-ngang', 'Thanh ngang', 'chart-bar', 'block'),
      ex('hai-chieu', 'So hai phía', 'chart-diverging', 'block'),
      ex('ti-le', 'Tỉ lệ', 'chart-share', 'block', 'Hai phần thì dùng vòng tròn, từ ba phần trở lên dùng thanh chia đoạn.'),
      ex('danh-gia', 'Điểm đánh giá', 'chart-rating', 'block'),
    ],
    props: [
      { name: 'ChartCard', rows: [['title', 'ReactNode', '-', 'Tên biểu đồ.'], ['description', 'ReactNode', '-', 'Câu tóm tắt điều biểu đồ cho thấy.'], ['legend', '{ label, color, value }[]', '-', 'Chú thích màu, cần khi có từ 2 chuỗi.'], ['action', 'ReactNode', '-', 'Link hoặc ô chọn ở góc phải.'], ['appearance', "'card' | 'flat'", "'card'", 'flat không viền, dùng khi đã nằm trong khung khác.']] },
      { name: 'LineChart, ColumnChart', rows: [...SERIES, ['yLabel', 'string', '-', 'Đơn vị của trục dọc.'], ['height', 'number', '240', 'Chiều cao.'], ['area', 'boolean', 'false', 'LineChart: tô nhạt dưới đường.'], ['showValues', 'boolean', 'false', 'ColumnChart: hiện số trên cột, chỉ dùng khi ít cột.']] },
      { name: 'BarChart', rows: [...SERIES, ['max', 'number', '-', 'Đầu trục, ví dụ 100 khi là phần trăm.']] },
      { name: 'DivergingBarChart', rows: SERIES },
      { name: 'DonutChart, SegmentBar', rows: [...SHARE, ['label', 'string', '-', 'DonutChart: chữ dưới con số ở giữa.']] },
      { name: 'RatingChart', rows: [['score', 'number', '-', 'Điểm trung bình.'], ['scale', 'number', '10', 'Thang điểm.'], ['data', '{ label, value }[]', '-', 'Số lượt cho từng mức điểm.']] },
    ],
  },
];

export const LAYOUT: Page = {
  slug: 'layout', title: 'Layout', desc: 'Khung màn hình chung cho mọi trang: thanh đầu, menu trái, thanh công cụ và vùng nội dung.', demo: 'layout-demo', align: 'screen',
  usage: use('AppShell, Toolbar', "<AppShell\n  user={user}\n  menu={{ items: menu, selectedKey: key, onSelect: open }}\n  toolbar={<Toolbar breadcrumb={[{ label: 'Danh sách kênh' }]} />}\n>\n  …\n</AppShell>"),
  props: [
    { name: 'AppShell', rows: [['user', 'SidebarUser', '-', 'Tài khoản ở góc trên.'], ['actions', 'ReactNode', '-', 'Nút icon ở góc phải, ví dụ thông báo.'], ['menu', 'SidebarProps', '-', 'Menu trái, xem Sidebar.'], ['toolbar', 'ReactNode', '-', 'Thanh công cụ.'], ['children', 'ReactNode', '-', 'Nội dung màn, tự cuộn.']] },
    { name: 'Toolbar', rows: [['breadcrumb', 'BreadcrumbItem[]', '-', 'Đường dẫn ở bên trái.'], ['children', 'ReactNode', '-', 'Ô tìm, nút Bộ lọc, nút chính ở bên phải.']] },
  ],
};
