/* =========================================================
   VĂN PHÒNG AI HIỆN ĐẠI — 18 NHÂN SỰ THIẾT KẾ & THI CÔNG
   ========================================================= */

const AGENTS = [
  // 1. BAN QUẢN LÝ DỰ ÁN
  {
    id: 'giam-doc-du-an',
    shortName: 'Giám đốc Dự án',
    fullName: 'Giám đốc Dự án (PM)',
    dept: 'Ban Quản lý Dự án',
    zone: 'pm',
    phases: [1, 2, 3, 4, 5, 6],
    emoji: '👔',
    color: '#2563EB',
    x: 132,
    y: 170,
    meetingSeat: { x: 564, y: 478, bubble: 'Chốt tiến độ & cổng giai đoạn!' },
    duty: 'Tổng điều phối toàn trình 6 giai đoạn dự án Design & Build, kiểm soát tiến độ – chi phí – rủi ro và chốt chuyển giai đoạn.',
    templates: [
      'Tổng hợp kế hoạch triển khai 6 giai đoạn và các mốc kiểm soát rủi ro cho dự án hiện tại.',
      'Đánh giá hiện trạng tiến độ các phòng ban và liệt kê đầu việc cần chốt tuần này.',
      'Điều phối trọn gói dự án từ Tiền dự án đến Bàn giao.'
    ]
  },
  {
    id: 'kobe',
    shortName: 'Trợ lý Kobe',
    fullName: 'Trợ lý Kobe — Điều phối TK & BOQ',
    dept: 'Ban Quản lý Dự án',
    zone: 'pm',
    phases: [2],
    kobeStep: 0,
    emoji: '🎯',
    color: '#7C3AED',
    x: 290,
    y: 180,
    meetingSeat: { x: 476, y: 528, bubble: 'Báo cáo tiến độ 5 bước & 2 Cổng!' },
    duty: 'Điều phối trưởng quy trình Thiết kế & Nội nghiệp 5 bước: chuẩn hóa Brief → Ý tưởng → Triển khai → Cổng 1 → BOQ → Cổng 2.',
    templates: [
      'Kobe ơi, chuẩn hóa Brief đầu vào và chạy quy trình 5 bước (Thiết kế → Cổng 1 → BOQ → Cổng 2) cho công trình này.',
      'Kiểm tra xem hồ sơ thiết kế còn thiếu thông số gì cần xác nhận với chủ nhà.',
      'Tổng hợp báo cáo bàn giao hồ sơ thiết kế & BOQ sau khi qua Cổng 2.'
    ]
  },

  // 2. TIỀN DỰ ÁN & PHÁP LÝ
  {
    id: 'kinh-doanh-tu-van',
    shortName: 'Kinh doanh',
    fullName: 'Trưởng nhóm Kinh doanh & Tư vấn',
    dept: 'Tiền dự án & Pháp lý',
    zone: 'presale',
    phases: [1, 3],
    emoji: '🤝',
    color: '#0EA5E9',
    x: 123,
    y: 364,
    meetingSeat: { x: 564, y: 710, bubble: 'Cập nhật nhu cầu & ngân sách chủ nhà' },
    duty: 'Tiếp nhận nhu cầu chủ nhà, lập phiếu tư vấn công năng, tính khái toán suất đầu tư sơ bộ theo m² (phần thô / trọn gói).',
    templates: [
      'Lập phiếu khai thác nhu cầu chủ nhà và tính khái toán suất đầu tư m² (phần thô & trọn gói).',
      'Đề xuất 3 gói dịch vụ thiết kế – thi công phù hợp ngân sách dự kiến.'
    ]
  },
  {
    id: 'khao-sat-phap-ly',
    shortName: 'Khảo sát GPXD',
    fullName: 'Kỹ sư Khảo sát & Pháp lý GPXD',
    dept: 'Tiền dự án & Pháp lý',
    zone: 'presale',
    phases: [1, 6],
    emoji: '📐',
    color: '#0284C7',
    x: 294,
    y: 392,
    duty: 'Lập checklist & biên bản khảo sát hiện trạng khu đất/nhà liền kề, kiểm tra chỉ giới xây dựng, mật độ, tầng cao, hồ sơ GPXD & Hoàn công.',
    templates: [
      'Lập biên bản khảo sát hiện trạng khu đất và hiện trạng nứt/lún nhà liền kề trước khi thi công.',
      'Kiểm tra quy định mật độ xây dựng, khoảng lùi, tầng cao và danh mục hồ sơ xin GPXD.'
    ]
  },

  // 3. PHÒNG THIẾT KẾ (STUDIO)
  {
    id: 'thiet-ke-y-tuong',
    shortName: 'KTS Ý tưởng',
    fullName: 'KTS Ý tưởng Mặt bằng Công năng',
    dept: 'Phòng Thiết kế (Bước 1)',
    zone: 'design',
    phases: [2],
    kobeStep: 1,
    emoji: '✏️',
    color: '#8B5CF6',
    x: 541,
    y: 176,
    duty: 'Phân tích khu đất, đề xuất 2 phương án mặt bằng công năng các tầng tối ưu giao thông, thông gió, chiếu sáng tự nhiên và hộp kỹ thuật.',
    templates: [
      'Lập 2 phương án mặt bằng công năng các tầng, phân tích ưu nhược điểm và khuyến nghị phương án tối ưu.',
      'Bố trí lại thang bộ, giếng trời và thông gió tự nhiên cho nhà ống.'
    ]
  },
  {
    id: 'thiet-ke-trien-khai',
    shortName: 'Triển khai BV',
    fullName: 'KTS & KS Triển khai Bản vẽ',
    dept: 'Phòng Thiết kế (Bước 2)',
    zone: 'design',
    phases: [2, 5],
    kobeStep: 2,
    emoji: '🏛️',
    color: '#7C3AED',
    x: 743,
    y: 176,
    duty: 'Triển khai hồ sơ đặc tả bản vẽ xây dựng chi tiết (Kiến trúc, Kết cấu, MEP, Hoàn thiện) đủ dữ liệu để duyệt Cổng 1 và bóc BOQ.',
    templates: [
      'Triển khai bộ hồ sơ đặc tả bản vẽ KT–KC–MEP–HT đầy đủ kích thước, cao độ, thống kê cửa và vật liệu.',
      'Chỉnh sửa hồ sơ bản vẽ theo danh mục lỗi từ biên bản Cổng 1.'
    ]
  },
  {
    id: 'ky-su-ket-cau-mep',
    shortName: 'Kết cấu & MEP',
    fullName: 'KS Kết cấu & MEP Chuyên sâu',
    dept: 'Phòng Thiết kế',
    zone: 'design',
    phases: [1, 2],
    emoji: '⚡',
    color: '#6366F1',
    x: 541,
    y: 310,
    duty: 'Phân tích giải pháp móng (đơn/băng/cọc ép/khoan nhồi), biện pháp gia cố văng chống nhà liền kề và sơ đồ nguyên lý Điện–Nước–ĐHKK–PCCC.',
    templates: [
      'Đề xuất giải pháp móng tối ưu và biện pháp văng chống bảo vệ nhà liền kề.',
      'Lập sơ đồ nguyên lý cấp điện, cấp thoát nước, điều hòa và chống sét cho công trình.'
    ]
  },
  {
    id: 'thiet-ke-noi-that',
    shortName: 'KTS Nội thất',
    fullName: 'KTS Nội thất & Phối cảnh 3D',
    dept: 'Phòng Thiết kế',
    zone: 'design',
    phases: [2],
    emoji: '🛋️',
    color: '#A855F7',
    x: 743,
    y: 310,
    duty: 'Thiết kế concept nội thất, moodboard vật liệu – ánh sáng – màu sắc, quy cách đồ gỗ may đo khớp vị trí ổ cắm, đèn và cấp thoát nước.',
    templates: [
      'Lập concept nội thất, bảng moodboard vật liệu và kích thước đồ gỗ đồng bộ ổ cắm/đèn MEP.',
      'Đề xuất phương án tối ưu ánh sáng và phối màu hiện đại cho phòng khách – bếp.'
    ]
  },
  {
    id: 'truong-phong-thiet-ke',
    shortName: 'TP Thiết kế',
    fullName: 'Trưởng phòng Thiết kế (Cổng 1)',
    dept: 'Phòng Thiết kế · Stage-Gate 1',
    zone: 'design',
    phases: [2],
    kobeStep: 3,
    isGate: true,
    gateLabel: 'G1',
    emoji: '🛡️',
    color: '#D97706',
    x: 1094,
    y: 250,
    meetingSeat: { x: 652, y: 528, bubble: 'Cổng 1: Chặn xung đột KT–KC–MEP!' },
    duty: 'Kiểm soát độc lập hồ sơ bản vẽ. Chỉ cấp phê duyệt APPROVED khi đạt chuẩn kỹ thuật, không xung đột bộ môn và đủ dữ liệu cho Phòng Nội nghiệp.',
    templates: [
      'Kiểm soát độc lập hồ sơ bản vẽ theo checklist Cổng 1 và ra kết luận APPROVED / REJECTED.',
      'Rà soát xung đột giữa bản vẽ kiến trúc, kết cấu dầm cột và đường ống MEP.'
    ]
  },

  // 4. PHÒNG NỘI NGHIỆP & DỰ TOÁN
  {
    id: 'noi-nghiep-boc-khoi-luong',
    shortName: 'QS Bóc BOQ',
    fullName: 'KS Nội nghiệp / QS (Bước 4)',
    dept: 'Phòng Nội nghiệp – Dự toán',
    zone: 'qs',
    phases: [2],
    kobeStep: 4,
    emoji: '📊',
    color: '#10B981',
    x: 810,
    y: 526,
    duty: 'Bóc tách khối lượng xây dựng (BOQ) chi tiết từ hồ sơ bản vẽ đã duyệt Cổng 1: rõ công thức diễn giải, đơn vị tính và tách phần tạm tính.',
    templates: [
      'Lập bảng bóc tách khối lượng BOQ chi tiết từ hồ sơ bản vẽ đã được duyệt Cổng 1.',
      'Cập nhật lại bảng diễn giải khối lượng và trừ ô cửa theo yêu cầu Cổng 2.'
    ]
  },
  {
    id: 'truong-phong-noi-nghiep',
    shortName: 'TP Nội nghiệp',
    fullName: 'Trưởng phòng Nội nghiệp (Cổng 2)',
    dept: 'Phòng Nội nghiệp · Stage-Gate 2',
    zone: 'qs',
    phases: [2, 3],
    kobeStep: 5,
    isGate: true,
    gateLabel: 'G2',
    emoji: '✅',
    color: '#D97706',
    x: 983,
    y: 526,
    meetingSeat: { x: 476, y: 592, bubble: 'Cổng 2: Kiểm tra định mức & BOQ!' },
    duty: 'Kiểm soát độc lập bảng BOQ so với bản vẽ đã duyệt: bắt lỗi thiếu/trùng hạng mục, trừ ô cửa, đơn vị tính và chỉ số định mức bất thường.',
    templates: [
      'Thẩm định bảng BOQ theo checklist Cổng 2 và đối chiếu định mức m² xây dựng.',
      'Kiểm tra các hạng mục dễ thiếu hoặc bị tính trùng trong bảng khối lượng.'
    ]
  },
  {
    id: 'du-toan-bao-gia',
    shortName: 'Dự toán & Giá',
    fullName: 'Trưởng phòng Dự toán & Báo giá',
    dept: 'Phòng Nội nghiệp – Dự toán',
    zone: 'qs',
    phases: [3],
    emoji: '💰',
    color: '#059669',
    x: 1156,
    y: 526,
    meetingSeat: { x: 652, y: 592, bubble: 'Báo giá 3 phân khúc & giá vốn!' },
    duty: 'Áp đơn giá vật tư, nhân công, ca máy vào BOQ đã duyệt để lập Giá vốn nội bộ, Báo giá gửi Chủ nhà (3 phân khúc) và tối ưu chi phí (VE).',
    templates: [
      'Áp đơn giá lập dự toán giá vốn nội bộ và bảng báo giá chủ nhà theo 3 phân khúc vật tư.',
      'Đề xuất phương án tối ưu chi phí (Value Engineering) giúp giảm 8–10% ngân sách.'
    ]
  },

  // 5. PHÁP CHẾ & CUNG ỨNG
  {
    id: 'hop-dong-phap-che',
    shortName: 'Hợp đồng',
    fullName: 'Chuyên viên Hợp đồng & Pháp chế',
    dept: 'Pháp chế & Cung ứng',
    zone: 'legal',
    phases: [3, 6],
    emoji: '⚖️',
    color: '#F59E0B',
    x: 779,
    y: 704,
    duty: 'Soạn thảo & rà soát Hợp đồng Thiết kế, Hợp đồng Thi công (Phần thô / Trọn gói), Hợp đồng Khoán tổ đội và Phụ lục phát sinh (VO).',
    templates: [
      'Soạn dự thảo Hợp đồng Thi công Trọn gói kèm lịch thanh toán gắn mốc nghiệm thu.',
      'Lập mẫu Phụ lục Phát sinh (Variation Order - VO) và điều khoản kiểm soát rủi ro pháp lý.'
    ]
  },
  {
    id: 'vat-tu-cung-ung',
    shortName: 'Vật tư NCC',
    fullName: 'Trưởng phòng Vật tư & Cung ứng',
    dept: 'Pháp chế & Cung ứng',
    zone: 'legal',
    phases: [4, 5],
    emoji: '📦',
    color: '#D97706',
    x: 883,
    y: 704,
    duty: 'Lập kế hoạch cấp vật tư theo tiến độ thi công, lập phiếu trình mẫu (Material Submittal), so sánh 3 nhà cung cấp và kiểm soát hao hụt.',
    templates: [
      'Lập kế hoạch đặt hàng vật tư theo tiến độ thi công và phiếu trình mẫu vật tư gửi chủ nhà.',
      'Lập bảng so sánh báo giá 3 nhà cung cấp thép, bê tông và gạch ốp lát.'
    ]
  },

  // 6. THI CÔNG & HIỆN TRƯỜNG
  {
    id: 'chi-huy-truong-thi-cong',
    shortName: 'Chỉ huy trưởng',
    fullName: 'Chỉ huy trưởng Công trường',
    dept: 'Phòng Thi công & Hiện trường',
    zone: 'site',
    phases: [4, 5],
    emoji: '👷',
    color: '#F97316',
    x: 1014,
    y: 704,
    meetingSeat: { x: 476, y: 656, bubble: 'Tiến độ tuần & tổ đội công trường!' },
    duty: 'Lập Biện pháp Thi công chi tiết, Tiến độ tổng & tuần/tháng, tổ chức mặt bằng công trường, điều phối tổ đội và viết Nhật ký Công trình.',
    templates: [
      'Lập Biện pháp Thi công tổng thể, sơ đồ tổ chức mặt bằng và tiến độ thi công chi tiết.',
      'Lập kế hoạch tuần tới và mẫu Nhật ký Công trình cho đội thi công.'
    ]
  },
  {
    id: 'giam-sat-qa-qc',
    shortName: 'QA/QC',
    fullName: 'Trưởng bộ phận Giám sát QA/QC',
    dept: 'Phòng Thi công & Hiện trường',
    zone: 'site',
    phases: [5, 6],
    emoji: '🔍',
    color: '#EA580C',
    x: 1104,
    y: 704,
    meetingSeat: { x: 652, y: 656, bubble: 'Checklist Hold Points & Punch-list!' },
    duty: 'Kiểm soát chất lượng độc lập: nghiệm thu vật liệu đầu vào, các Hold Points (thép, cốp pha, bê tông, chống thấm, thử áp MEP) và Punch-list.',
    templates: [
      'Lập bảng checklist nghiệm thu Hold Points cho phần móng, cột dầm sàn và chống thấm.',
      'Lập mẫu bảng Punch-list kiểm tra lỗi hoàn thiện trước khi bàn giao chủ nhà.'
    ]
  },
  {
    id: 'an-toan-hse',
    shortName: 'An toàn HSE',
    fullName: 'Chuyên viên An toàn Lao động HSE',
    dept: 'Phòng Thi công & Hiện trường',
    zone: 'site',
    phases: [4, 5],
    emoji: '🦺',
    color: '#DC2626',
    x: 1194,
    y: 704,
    duty: 'Lập kế hoạch An toàn Lao động, PCCC công trường, bao che chống rơi vãi, an toàn giàn giáo/điện thi công và kiểm soát rung chấn nhà liền kề.',
    templates: [
      'Lập kế hoạch An toàn Lao động, PCCC, bao che và biện pháp chống lún nứt nhà liền kề trước khi đào móng.',
      'Lập bảng kiểm tra an toàn giàn giáo và tủ điện thi công hàng tuần.'
    ]
  },

  // 7. HẬU MÃI & QUYẾT TOÁN
  {
    id: 'thanh-quyet-toan-bao-hanh',
    shortName: 'Quyết toán BH',
    fullName: 'Chuyên viên Quyết toán & Bảo hành',
    dept: 'Hậu mãi & Quyết toán',
    zone: 'handover',
    phases: [6],
    emoji: '📑',
    color: '#14B8A6',
    x: 132,
    y: 650,
    duty: 'Lập hồ sơ thanh toán theo giai đoạn, tổng hợp quyết toán khối lượng thực tế + VO, Hồ sơ Hoàn công, Sổ tay Vận hành & Bảo hành sau bàn giao.',
    templates: [
      'Lập bộ hồ sơ quyết toán công trình, tổng hợp khối lượng phát sinh (VO) và biên bản bàn giao.',
      'Soạn Sổ tay Hướng dẫn Vận hành, Bảo trì và Phiếu Bảo hành kết cấu/chống thấm cho chủ nhà.'
    ]
  }
];

// 6-Phase End-to-End Workflow Simulation Steps
const SIMULATION_STEPS = [
  {
    phase: 1,
    title: 'GĐ 1: Tiền dự án & Khảo sát Pháp lý GPXD',
    activeIds: ['kinh-doanh-tu-van', 'khao-sat-phap-ly', 'giam-doc-du-an'],
    bubbles: {
      'kinh-doanh-tu-van': 'Đã nhận Brief & khái toán m²!',
      'khao-sat-phap-ly': 'Đã khảo sát đất & nhà liền kề!',
      'giam-doc-du-an': 'Chốt mở Giai đoạn 2!'
    },
    links: [
      ['kinh-doanh-tu-van', 'khao-sat-phap-ly'],
      ['khao-sat-phap-ly', 'giam-doc-du-an']
    ],
    color: '#0EA5E9'
  },
  {
    phase: 2,
    title: 'GĐ 2A: Kobe điều phối Studio Thiết kế (Bước 1–2)',
    activeIds: ['kobe', 'thiet-ke-y-tuong', 'thiet-ke-trien-khai', 'ky-su-ket-cau-mep', 'thiet-ke-noi-that'],
    bubbles: {
      'kobe': 'Chuẩn hóa Brief → giao Studio!',
      'thiet-ke-y-tuong': 'Xong 2 PA mặt bằng công năng!',
      'thiet-ke-trien-khai': 'Triển khai bản vẽ KT–KC–MEP...',
      'ky-su-ket-cau-mep': 'Tính móng & sơ đồ Điện–Nước!',
      'thiet-ke-noi-that': 'Đồng bộ 3D nội thất & ổ cắm!'
    },
    links: [
      ['giam-doc-du-an', 'kobe'],
      ['kobe', 'thiet-ke-y-tuong'],
      ['thiet-ke-y-tuong', 'thiet-ke-trien-khai'],
      ['ky-su-ket-cau-mep', 'thiet-ke-trien-khai'],
      ['thiet-ke-noi-that', 'thiet-ke-trien-khai']
    ],
    color: '#7C3AED'
  },
  {
    phase: 2,
    title: 'GĐ 2B: 🔒 CỔNG 1 (TP Thiết kế) → Bóc BOQ → 🔒 CỔNG 2 (TP Nội nghiệp)',
    activeIds: ['truong-phong-thiet-ke', 'noi-nghiep-boc-khoi-luong', 'truong-phong-noi-nghiep', 'kobe'],
    bubbles: {
      'truong-phong-thiet-ke': 'CỔNG 1: APPROVED ✔',
      'noi-nghiep-boc-khoi-luong': 'Đã bóc xong bảng BOQ chi tiết!',
      'truong-phong-noi-nghiep': 'CỔNG 2: APPROVED ✔',
      'kobe': 'Đủ điều kiện sang Dự toán!'
    },
    links: [
      ['thiet-ke-trien-khai', 'truong-phong-thiet-ke'],
      ['truong-phong-thiet-ke', 'noi-nghiep-boc-khoi-luong'],
      ['noi-nghiep-boc-khoi-luong', 'truong-phong-noi-nghiep'],
      ['truong-phong-noi-nghiep', 'kobe']
    ],
    color: '#D97706'
  },
  {
    phase: 3,
    title: 'GĐ 3: Lập Dự toán 3 Phân khúc & Ký Hợp đồng',
    activeIds: ['du-toan-bao-gia', 'hop-dong-phap-che', 'giam-doc-du-an'],
    bubbles: {
      'du-toan-bao-gia': 'Xong giá vốn & báo giá 3 gói!',
      'hop-dong-phap-che': 'Hoàn tất Hợp đồng Thi công!',
      'giam-doc-du-an': 'Chốt ký HĐ & chuẩn bị thi công!'
    },
    links: [
      ['truong-phong-noi-nghiep', 'du-toan-bao-gia'],
      ['du-toan-bao-gia', 'hop-dong-phap-che']
    ],
    color: '#10B981'
  },
  {
    phase: 4,
    title: 'GĐ 4 & 5: Cung ứng Vật tư · Thi công · QA/QC · HSE',
    activeIds: ['vat-tu-cung-ung', 'chi-huy-truong-thi-cong', 'giam-sat-qa-qc', 'an-toan-hse'],
    bubbles: {
      'vat-tu-cung-ung': 'Đã duyệt mẫu & cấp vật tư!',
      'chi-huy-truong-thi-cong': 'Triển khai thi công đúng tiến độ!',
      'giam-sat-qa-qc': 'Nghiệm thu Hold Points đạt chuẩn!',
      'an-toan-hse': 'An toàn bao che & nhà liền kề OK!'
    },
    links: [
      ['hop-dong-phap-che', 'vat-tu-cung-ung'],
      ['vat-tu-cung-ung', 'chi-huy-truong-thi-cong'],
      ['chi-huy-truong-thi-cong', 'giam-sat-qa-qc'],
      ['chi-huy-truong-thi-cong', 'an-toan-hse']
    ],
    color: '#F97316'
  },
  {
    phase: 6,
    title: 'GĐ 6: Nghiệm thu Bàn giao, Quyết toán & Bảo hành',
    activeIds: ['thanh-quyet-toan-bao-hanh', 'giam-doc-du-an'],
    bubbles: {
      'thanh-quyet-toan-bao-hanh': 'Bàn giao Sổ tay & Bảo hành ✔',
      'giam-doc-du-an': 'Hoàn thành dự án xuất sắc! 🎉'
    },
    links: [
      ['giam-sat-qa-qc', 'thanh-quyet-toan-bao-hanh'],
      ['thanh-quyet-toan-bao-hanh', 'giam-doc-du-an']
    ],
    color: '#14B8A6'
  }
];

// ================= STATE =================
const state = {
  selectedAgentId: 'kobe',
  activePhase: 'all',
  kobeMode: false,
  meetingMode: false,
  meetingSpeakerIndex: 0,
  meetingTimer: null,
  simRunning: false,
  simTimer: null,
  simIndex: 0,
  zoom: 1,
  statuses: {}, // agentId -> 'idle' | 'busy' | 'review'
  bubbles: {},  // agentId -> string
  feed: []
};

// Load persisted state from localStorage
function loadSavedState() {
  try {
    const savedProject = localStorage.getItem('ai_office_project');
    if (savedProject) {
      document.getElementById('projectNameInput').value = savedProject;
    }
    const savedTheme = localStorage.getItem('ai_office_theme');
    if (savedTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.getElementById('themeIcon').textContent = '☀️';
    }
    const savedStatuses = JSON.parse(localStorage.getItem('ai_office_statuses') || '{}');
    AGENTS.forEach(a => {
      state.statuses[a.id] = savedStatuses[a.id] || 'idle';
    });
    const savedFeed = JSON.parse(localStorage.getItem('ai_office_feed') || '[]');
    if (Array.isArray(savedFeed)) state.feed = savedFeed;
  } catch {
    AGENTS.forEach(a => (state.statuses[a.id] = 'idle'));
  }
}

function saveState() {
  try {
    localStorage.setItem('ai_office_project', document.getElementById('projectNameInput').value);
    localStorage.setItem('ai_office_statuses', JSON.stringify(state.statuses));
    localStorage.setItem('ai_office_feed', JSON.stringify(state.feed.slice(0, 50)));
  } catch {
    // Ignore storage quota errors
  }
}

// ================= RENDER FLOORPLAN AGENTS =================
function renderAgents() {
  const layer = document.getElementById('agentsLayer');
  layer.innerHTML = '';

  AGENTS.forEach(agent => {
    const node = document.createElement('div');
    node.className = 'agent-node';
    node.dataset.id = agent.id;
    node.style.setProperty('--agent-color', agent.color);

    const pos = getAgentPosition(agent);
    node.style.left = `${pos.x}px`;
    node.style.top = `${pos.y}px`;

    const status = state.statuses[agent.id] || 'idle';
    if (status === 'busy') node.classList.add('busy');
    if (status === 'review') node.classList.add('review');
    if (state.selectedAgentId === agent.id) node.classList.add('selected');
    if (shouldDimAgent(agent)) node.classList.add('dimmed');
    if (state.kobeMode && agent.isGate) node.classList.add('gate-highlight');

    const meetingSpeakers = AGENTS.filter(a => a.meetingSeat);
    const activeSpeaker = state.meetingMode && meetingSpeakers.length
      ? meetingSpeakers[state.meetingSpeakerIndex % meetingSpeakers.length]
      : null;
    const bubbleText = state.bubbles[agent.id]
      || (activeSpeaker && activeSpeaker.id === agent.id ? agent.meetingSeat.bubble : '');
    if (activeSpeaker && activeSpeaker.id === agent.id) node.classList.add('busy');

    node.innerHTML = `
      ${bubbleText ? `<div class="agent-bubble">${escapeHtml(bubbleText)}</div>` : ''}
      <div class="agent-avatar-wrap" title="${escapeHtml(agent.fullName)}">
        <span>${agent.emoji}</span>
        <span class="status-dot"></span>
        ${agent.isGate ? `<span class="gate-crown">${agent.gateLabel}</span>` : ''}
      </div>
      <div class="agent-name-tag">${escapeHtml(agent.shortName)}</div>
    `;

    node.addEventListener('click', () => {
      state.selectedAgentId = agent.id;
      renderAgents();
      renderAgentPanel();
      switchTab('dispatch');
    });

    layer.appendChild(node);
  });

  updateStatusCounts();
}

function getAgentPosition(agent) {
  if (state.meetingMode && agent.meetingSeat) {
    return { x: agent.meetingSeat.x, y: agent.meetingSeat.y };
  }
  return { x: agent.x, y: agent.y };
}

function shouldDimAgent(agent) {
  if (state.kobeMode) {
    return agent.kobeStep === undefined;
  }
  if (state.activePhase !== 'all') {
    const phaseNum = Number(state.activePhase);
    return !agent.phases.includes(phaseNum);
  }
  return false;
}

function updateStatusCounts() {
  let idle = 0;
  let busy = 0;
  AGENTS.forEach(a => {
    const st = state.statuses[a.id] || 'idle';
    if (st === 'idle') idle++;
    else busy++;
  });
  document.getElementById('countIdle').textContent = idle;
  document.getElementById('countBusy').textContent = busy;
}

// ================= DRAW WORKFLOW LINES =================
function drawWorkflowLinks(links = [], color = '#2563EB') {
  const svgLayer = document.getElementById('workflowLayer');
  svgLayer.innerHTML = '';

  links.forEach(([fromId, toId]) => {
    const a = AGENTS.find(item => item.id === fromId);
    const b = AGENTS.find(item => item.id === toId);
    if (!a || !b) return;
    const p1 = getAgentPosition(a);
    const p2 = getAgentPosition(b);

    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2 - 26;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${p1.x} ${p1.y} Q ${mx} ${my} ${p2.x} ${p2.y}`);
    path.setAttribute('class', 'workflow-path');
    path.setAttribute('stroke', color);
    path.setAttribute('filter', 'url(#glowLine)');
    svgLayer.appendChild(path);
  });
}

// ================= RENDER RIGHT PANEL =================
function renderAgentPanel() {
  const agent = AGENTS.find(a => a.id === state.selectedAgentId) || AGENTS[0];
  const container = document.getElementById('agentCardContainer');
  const currentStatus = state.statuses[agent.id] || 'idle';

  container.innerHTML = `
    <div class="agent-profile-header">
      <div class="profile-avatar" style="--agent-color: ${agent.color}">${agent.emoji}</div>
      <div class="profile-meta">
        <h2>${escapeHtml(agent.fullName)}</h2>
        <div class="profile-dept">${escapeHtml(agent.dept)} · Giai đoạn ${agent.phases.join(', ')}</div>
        <span class="code-badge">@${agent.id}</span>
      </div>
    </div>

    <div class="profile-section">
      <div class="section-label">Nhiệm vụ chuyên trách</div>
      <div class="duty-text">${escapeHtml(agent.duty)}</div>
    </div>

    <div class="profile-section">
      <div class="section-label">Trạng thái bàn làm việc</div>
      <div class="status-toggle-row">
        <button class="status-pill-btn ${currentStatus === 'idle' ? 'active-idle' : ''}" data-set-status="idle">🟢 Sẵn sàng</button>
        <button class="status-pill-btn ${currentStatus === 'busy' ? 'active-busy' : ''}" data-set-status="busy">🟠 Đang xử lý</button>
        <button class="status-pill-btn ${currentStatus === 'review' ? 'active-review' : ''}" data-set-status="review">🟣 Chờ duyệt</button>
      </div>
    </div>

    <div class="profile-section">
      <div class="section-label">Mẫu giao việc nhanh (Bấm để điền)</div>
      <div class="quick-templates">
        ${agent.templates.map((tpl, idx) => `
          <button class="template-chip" data-tpl-idx="${idx}">⚡ ${escapeHtml(tpl)}</button>
        `).join('')}
      </div>
    </div>

    <div class="profile-section">
      <div class="section-label">Nội dung giao việc cho ${escapeHtml(agent.shortName)}</div>
      <textarea id="taskInput" class="task-textarea" placeholder="Nhập yêu cầu cụ thể cho ${escapeHtml(agent.shortName)}...">${escapeHtml(agent.templates[0])}</textarea>
      <div class="dispatch-actions">
        <button class="btn btn-primary" id="btnDispatchCopy">📋 Giao việc &amp; Copy lệnh</button>
      </div>
      <div class="prompt-preview" id="promptPreview"></div>
    </div>
  `;

  // Bind status buttons
  container.querySelectorAll('[data-set-status]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextStatus = btn.dataset.setStatus;
      state.statuses[agent.id] = nextStatus;
      if (nextStatus === 'idle') delete state.bubbles[agent.id];
      else if (nextStatus === 'busy') state.bubbles[agent.id] = 'Đang xử lý công việc...';
      else if (nextStatus === 'review') state.bubbles[agent.id] = 'Đang chờ phê duyệt Cổng...';
      saveState();
      renderAgents();
      renderAgentPanel();
    });
  });

  // Bind template chips
  const taskInput = document.getElementById('taskInput');
  const updatePreview = () => {
    document.getElementById('promptPreview').textContent = buildPromptCommand(agent, taskInput.value.trim());
  };
  updatePreview();

  container.querySelectorAll('[data-tpl-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      taskInput.value = agent.templates[Number(btn.dataset.tplIdx)];
      updatePreview();
      taskInput.focus();
    });
  });

  taskInput.addEventListener('input', updatePreview);

  // Dispatch & copy action
  document.getElementById('btnDispatchCopy').addEventListener('click', () => {
    const taskText = taskInput.value.trim() || agent.templates[0];
    const promptCmd = buildPromptCommand(agent, taskText);

    copyToClipboard(promptCmd);

    // Animate agent at their desk
    state.statuses[agent.id] = 'busy';
    state.bubbles[agent.id] = taskText.length > 34 ? taskText.slice(0, 34) + '…' : taskText;

    // Add to live feed
    const now = new Date();
    const timeStr = now.toTimeString().slice(0, 5);
    state.feed.unshift({
      time: timeStr,
      agentName: agent.fullName,
      emoji: agent.emoji,
      color: agent.color,
      task: taskText
    });

    saveState();
    renderAgents();
    renderAgentPanel();
    renderFeed();
    showToast(`✅ Đã giao việc cho ${agent.shortName} & Copy lệnh! Dán vào khung chat AI để chạy ngay.`);
  });
}

function buildPromptCommand(agent, taskText) {
  const projectName = document.getElementById('projectNameInput').value.trim() || 'Dự án mới';
  if (agent.id === 'kobe') {
    return `Kobe ơi, cho dự án "${projectName}": ${taskText}`;
  }
  return `Gọi nhân sự @${agent.id} (${agent.fullName}) cho dự án "${projectName}": ${taskText}`;
}

function renderFeed() {
  const list = document.getElementById('feedList');
  document.getElementById('feedCount').textContent = state.feed.length;

  if (!state.feed.length) {
    list.innerHTML = `<div class="feed-empty">Chưa có lệnh giao việc nào. Hãy bấm vào một nhân sự trên sơ đồ văn phòng để bắt đầu!</div>`;
    return;
  }

  list.innerHTML = state.feed.map(item => `
    <div class="feed-item" style="border-left-color: ${item.color}">
      <div class="feed-item-top">
        <span>${item.emoji} ${escapeHtml(item.agentName)}</span>
        <span class="feed-time">${item.time}</span>
      </div>
      <div class="feed-body">${escapeHtml(item.task)}</div>
    </div>
  `).join('');
}

// ================= MODES: KOBE 5 STEPS, MEETING, 6-PHASE SIMULATION =================
function toggleKobeMode() {
  stopSimulation();
  state.kobeMode = !state.kobeMode;
  document.getElementById('btnKobeMode').classList.toggle('active', state.kobeMode);

  if (state.kobeMode) {
    state.activePhase = 'all';
    updatePhasePills();
    state.bubbles = {
      'kobe': '0. Chuẩn hóa Brief',
      'thiet-ke-y-tuong': '1. Mặt bằng công năng',
      'thiet-ke-trien-khai': '2. Triển khai bản vẽ',
      'truong-phong-thiet-ke': '3. 🔒 CỔNG 1 (APPROVED)',
      'noi-nghiep-boc-khoi-luong': '4. Bóc tách BOQ',
      'truong-phong-noi-nghiep': '5. 🔒 CỔNG 2 (APPROVED)'
    };
    drawWorkflowLinks([
      ['kobe', 'thiet-ke-y-tuong'],
      ['thiet-ke-y-tuong', 'thiet-ke-trien-khai'],
      ['thiet-ke-trien-khai', 'truong-phong-thiet-ke'],
      ['truong-phong-thiet-ke', 'noi-nghiep-boc-khoi-luong'],
      ['noi-nghiep-boc-khoi-luong', 'truong-phong-noi-nghiep']
    ], '#7C3AED');
    showSimBanner('🔒 Chế độ Kobe 5 Bước: Đang hiển thị chuỗi Thiết kế → Cổng 1 → BOQ → Cổng 2');
  } else {
    state.bubbles = {};
    drawWorkflowLinks([]);
    hideSimBanner();
  }
  renderAgents();
}

function toggleMeetingMode() {
  stopSimulation();
  if (state.kobeMode) toggleKobeMode();

  state.meetingMode = !state.meetingMode;
  const btn = document.getElementById('btnMeeting');
  btn.classList.toggle('active', state.meetingMode);
  document.getElementById('btnMeetingText').textContent = state.meetingMode ? 'Kết thúc Họp' : 'Họp Giao Ban';

  if (state.meetingMode) {
    state.meetingSpeakerIndex = 0;
    showSimBanner('🤝 Đang họp Giao Ban tại Phòng Họp Trung Tâm (8 trưởng bộ phận lần lượt báo cáo)');
    showToast('🤝 Các trưởng bộ phận đã di chuyển vào Phòng Họp Trung Tâm!');
    clearInterval(state.meetingTimer);
    state.meetingTimer = setInterval(() => {
      state.meetingSpeakerIndex++;
      renderAgents();
    }, 2400);
  } else {
    clearInterval(state.meetingTimer);
    state.meetingTimer = null;
    hideSimBanner();
    showToast('💼 Mọi người đã trở về bàn làm việc!');
  }
  renderAgents();
}

function startOrStopSimulation() {
  if (state.simRunning) {
    stopSimulation();
    return;
  }

  if (state.kobeMode) toggleKobeMode();
  if (state.meetingMode) toggleMeetingMode();

  state.simRunning = true;
  state.simIndex = 0;
  const btn = document.getElementById('btnSimulate');
  btn.classList.add('running');
  document.getElementById('btnSimulateText').textContent = '⏹ Dừng mô phỏng';

  runSimulationStep();
  state.simTimer = setInterval(() => {
    state.simIndex = (state.simIndex + 1) % SIMULATION_STEPS.length;
    runSimulationStep();
  }, 3600);
}

function runSimulationStep() {
  const step = SIMULATION_STEPS[state.simIndex];
  state.activePhase = String(step.phase);
  updatePhasePills();

  // Temporarily set bubbles & busy animations for step participants
  state.bubbles = { ...step.bubbles };
  AGENTS.forEach(a => {
    state.statuses[a.id] = step.activeIds.includes(a.id) ? 'busy' : 'idle';
  });

  showSimBanner(`▶ [${state.simIndex + 1}/${SIMULATION_STEPS.length}] ${step.title}`);
  drawWorkflowLinks(step.links, step.color);
  renderAgents();
}

function stopSimulation() {
  if (!state.simRunning) return;
  clearInterval(state.simTimer);
  state.simTimer = null;
  state.simRunning = false;
  state.activePhase = 'all';
  state.bubbles = {};
  AGENTS.forEach(a => (state.statuses[a.id] = 'idle'));
  updatePhasePills();
  drawWorkflowLinks([]);
  hideSimBanner();

  const btn = document.getElementById('btnSimulate');
  btn.classList.remove('running');
  document.getElementById('btnSimulateText').textContent = 'Mô phỏng 6 Giai đoạn';
  renderAgents();
  renderAgentPanel();
}

// ================= UTILITIES & UI BINDINGS =================
function switchTab(tabName) {
  document.querySelectorAll('.panel-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.getElementById('tabDispatch').classList.toggle('active', tabName === 'dispatch');
  document.getElementById('tabFeed').classList.toggle('active', tabName === 'feed');
}

function updatePhasePills() {
  document.querySelectorAll('.phase-pill').forEach(pill => {
    pill.classList.toggle('active', pill.dataset.phase === state.activePhase);
  });
}

function showSimBanner(text) {
  const el = document.getElementById('simBanner');
  el.textContent = text;
  el.classList.remove('hidden');
}

function hideSimBanner() {
  document.getElementById('simBanner').classList.add('hidden');
}

function applyZoom(newZoom) {
  state.zoom = Math.max(0.55, Math.min(1.4, Number(newZoom.toFixed(2))));
  const canvas = document.getElementById('floorplanCanvas');
  const scaler = document.getElementById('floorplanScaler');
  canvas.style.transform = `scale(${state.zoom})`;
  if (scaler) {
    scaler.style.width = `${Math.round(1280 * state.zoom)}px`;
    scaler.style.height = `${Math.round(780 * state.zoom)}px`;
  }
  document.getElementById('zoomLevel').textContent = `${Math.round(state.zoom * 100)}%`;
}

function fitFloorplanToViewport() {
  const viewport = document.getElementById('floorplanViewport');
  if (!viewport) return;
  const availW = viewport.clientWidth - 36;
  const availH = viewport.clientHeight - 28;
  const scaleW = availW / 1280;
  const scaleH = availH / 780;
  const best = Math.min(1, Math.max(0.58, Math.min(scaleW, scaleH)));
  applyZoom(best);
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ================= INIT =================
function init() {
  loadSavedState();
  renderAgents();
  renderAgentPanel();
  renderFeed();
  fitFloorplanToViewport();

  // Project name edit persistence
  const projectInput = document.getElementById('projectNameInput');
  projectInput.addEventListener('input', () => {
    saveState();
    const taskInput = document.getElementById('taskInput');
    const agent = AGENTS.find(a => a.id === state.selectedAgentId);
    if (taskInput && agent) {
      document.getElementById('promptPreview').textContent = buildPromptCommand(agent, taskInput.value.trim());
    }
  });

  // Topbar buttons
  document.getElementById('btnSimulate').addEventListener('click', startOrStopSimulation);
  document.getElementById('btnKobeMode').addEventListener('click', toggleKobeMode);
  document.getElementById('btnMeeting').addEventListener('click', toggleMeetingMode);

  // Theme toggle
  document.getElementById('btnTheme').addEventListener('click', () => {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    document.getElementById('themeIcon').textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('ai_office_theme', next);
  });

  // Phase filter pills
  document.getElementById('phasePills').addEventListener('click', e => {
    const btn = e.target.closest('.phase-pill');
    if (!btn) return;
    stopSimulation();
    if (state.kobeMode) toggleKobeMode();
    state.activePhase = btn.dataset.phase;
    updatePhasePills();
    renderAgents();
  });

  // Panel tabs
  document.querySelectorAll('.panel-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Clear feed
  document.getElementById('btnClearFeed').addEventListener('click', () => {
    state.feed = [];
    saveState();
    renderFeed();
  });

  // Zoom controls
  document.getElementById('btnZoomIn').addEventListener('click', () => applyZoom(state.zoom + 0.1));
  document.getElementById('btnZoomOut').addEventListener('click', () => applyZoom(state.zoom - 0.1));
  document.getElementById('btnZoomReset').addEventListener('click', fitFloorplanToViewport);

  window.addEventListener('resize', fitFloorplanToViewport);
}

document.addEventListener('DOMContentLoaded', init);
