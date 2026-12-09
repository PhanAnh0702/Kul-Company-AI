/* =========================================================
   KUL COMPANY AI — ANIMATED CARTOON OFFICE & REMOTE SYNC
   18 Custom SVG Cartoon Characters + Real Project Data Sync
   ========================================================= */

const GITHUB_REPO = 'PhanAnh0702/Kul-Company-AI';
const DATA_FILE_PATH = 'office-data.json';

const AGENTS = [
  // 1. BAN QUẢN LÝ DỰ ÁN
  {
    id: 'giam-doc-du-an',
    shortName: 'Giám đốc Dự án',
    fullName: 'Giám đốc Dự án (PM)',
    dept: 'Ban Quản lý Dự án',
    zone: 'pm',
    phases: [1, 2, 3, 4, 5, 6],
    color: '#2563EB',
    spark: '⭐',
    x: 132,
    y: 172,
    meetingSeat: { x: 564, y: 478, bubble: 'Chốt tiến độ 4 dự án & các Cổng!' },
    avatar: { skin: '#FCD5B5', hair: '#1E293B', hairStyle: 'slick', shirt: '#1E3A8A', accent: '#F59E0B', tie: true, glasses: 'rect', hat: 'none' },
    duty: 'Tổng điều phối toàn trình 6 giai đoạn dự án Design & Build, kiểm soát tiến độ – chi phí – rủi ro và chốt chuyển giai đoạn.',
    templates: [
      'Tổng hợp tiến độ toàn bộ 4 dự án đang chạy (DV-69, HG12A-49, Mẫu 3 Phân khúc) và nêu các điểm cần chốt hôm nay.',
      'Đánh giá rủi ro tiến độ – chi phí và lập kế hoạch hành động tuần này.'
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
    color: '#7C3AED',
    spark: '🎯',
    x: 290,
    y: 180,
    meetingSeat: { x: 476, y: 528, bubble: 'Đã đồng bộ 4 dự án & 4 Cổng APPROVED!' },
    avatar: { skin: '#FFE0C4', hair: '#312E81', hairStyle: 'spiky', shirt: '#7C3AED', accent: '#DDD6FE', tie: false, glasses: 'none', hat: 'headset' },
    duty: 'Điều phối trưởng quy trình Thiết kế & Nội nghiệp 5 bước: chuẩn hóa Brief → Ý tưởng → Triển khai → Cổng 1 → BOQ → Cổng 2.',
    templates: [
      'Kobe ơi, chuẩn hóa Brief đầu vào và chạy quy trình 5 bước (Thiết kế → Cổng 1 → BOQ → Cổng 2) cho dự án mới.',
      'Tổng hợp tình trạng Cổng 1 & Cổng 2 của dự án đang chọn.'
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
    color: '#0EA5E9',
    spark: '💬',
    x: 123,
    y: 362,
    meetingSeat: { x: 564, y: 710, bubble: 'Cập nhật nhu cầu & ngân sách CĐT!' },
    avatar: { skin: '#FFE0C4', hair: '#7C2D12', hairStyle: 'wavy', shirt: '#0EA5E9', accent: '#E0F2FE', tie: false, glasses: 'none', hat: 'none' },
    duty: 'Tiếp nhận nhu cầu chủ nhà, lập phiếu tư vấn công năng, tính khái toán suất đầu tư sơ bộ theo m² (phần thô / trọn gói).',
    templates: [
      'Lập phiếu tư vấn nhu cầu và khái toán suất đầu tư m² (3 phân khúc) cho khách hàng mới.',
      'Soạn kịch bản tư vấn trình bày báo giá 3 phân khúc BĐHP cho chủ nhà.'
    ]
  },
  {
    id: 'khao-sat-phap-ly',
    shortName: 'Khảo sát GPXD',
    fullName: 'Kỹ sư Khảo sát & Pháp lý GPXD',
    dept: 'Tiền dự án & Pháp lý',
    zone: 'presale',
    phases: [1, 6],
    color: '#0284C7',
    spark: '📐',
    x: 294,
    y: 392,
    avatar: { skin: '#F5C6A5', hair: '#334155', hairStyle: 'neat', shirt: '#0284C7', accent: '#BAE6FD', tie: false, glasses: 'rect', hat: 'none' },
    duty: 'Lập checklist & biên bản khảo sát hiện trạng khu đất/nhà liền kề, kiểm tra chỉ giới xây dựng, mật độ, tầng cao, hồ sơ GPXD & Hoàn công.',
    templates: [
      'Lập biên bản khảo sát hiện trạng khu đất và hiện trạng nứt/lún nhà liền kề.',
      'Kiểm tra chỉ giới xây dựng, khoảng lùi và danh mục hồ sơ xin GPXD.'
    ]
  },

  // 3. PHÒNG THIẾT KẾ (DESIGN STUDIO)
  {
    id: 'thiet-ke-y-tuong',
    shortName: 'KTS Ý tưởng',
    fullName: 'KTS Ý tưởng Mặt bằng Công năng',
    dept: 'Phòng Thiết kế (Bước 1)',
    zone: 'design',
    phases: [2],
    kobeStep: 1,
    color: '#8B5CF6',
    spark: '✏️',
    x: 541,
    y: 174,
    avatar: { skin: '#FFE2C8', hair: '#4C1D95', hairStyle: 'beret', shirt: '#8B5CF6', accent: '#F3E8FF', tie: false, glasses: 'round', hat: 'beret' },
    duty: 'Phân tích khu đất, đề xuất 2 phương án mặt bằng công năng tối ưu giao thông, thông gió, chiếu sáng tự nhiên và hộp kỹ thuật.',
    templates: [
      'Lập 2 phương án mặt bằng công năng tối ưu công năng & thông gió cho dự án đang chọn.',
      'Điều chỉnh phương án mặt bằng theo góp ý mới của Chủ đầu tư.'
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
    color: '#7C3AED',
    spark: '📏',
    x: 743,
    y: 174,
    avatar: { skin: '#FCD5B5', hair: '#1E293B', hairStyle: 'neat', shirt: '#6D28D9', accent: '#EDE9FE', tie: false, glasses: 'rect', hat: 'none' },
    duty: 'Triển khai hồ sơ đặc tả bản vẽ xây dựng chi tiết (Kiến trúc, Kết cấu, MEP, Hoàn thiện) đủ dữ liệu để duyệt Cổng 1 và bóc BOQ.',
    templates: [
      'Triển khai bộ hồ sơ đặc tả bản vẽ KT–KC–MEP–HT đầy đủ kích thước, cao độ và thống kê cửa.',
      'Cập nhật bản vẽ triển khai khắc phục toàn bộ lỗi từ biên bản Cổng 1.'
    ]
  },
  {
    id: 'ky-su-ket-cau-mep',
    shortName: 'Kết cấu & MEP',
    fullName: 'KS Kết cấu & MEP Chuyên sâu',
    dept: 'Phòng Thiết kế',
    zone: 'design',
    phases: [1, 2],
    color: '#6366F1',
    spark: '⚡',
    x: 541,
    y: 308,
    avatar: { skin: '#F5C6A5', hair: '#0F172A', hairStyle: 'spiky', shirt: '#4F46E5', accent: '#C7D2FE', tie: false, glasses: 'rect', hat: 'none' },
    duty: 'Phân tích giải pháp móng, biện pháp gia cố văng chống nhà liền kề và sơ đồ nguyên lý Điện–Nước–ĐHKK–PCCC.',
    templates: [
      'Đề xuất giải pháp móng tối ưu và phương án văng chống bảo vệ nhà liền kề.',
      'Lập sơ đồ nguyên lý cấp điện, cấp thoát nước, điều hòa và chống sét.'
    ]
  },
  {
    id: 'thiet-ke-noi-that',
    shortName: 'KTS Nội thất',
    fullName: 'KTS Nội thất & Phối cảnh 3D',
    dept: 'Phòng Thiết kế',
    zone: 'design',
    phases: [2],
    color: '#A855F7',
    spark: '🎨',
    x: 743,
    y: 308,
    avatar: { skin: '#FFE4CE', hair: '#92400E', hairStyle: 'bun', shirt: '#A855F7', accent: '#FCE7F3', tie: false, glasses: 'round', hat: 'none' },
    duty: 'Thiết kế concept nội thất, moodboard vật liệu – ánh sáng – màu sắc, quy cách đồ gỗ khớp vị trí ổ cắm, đèn và cấp thoát nước.',
    templates: [
      'Lập concept nội thất, moodboard vật liệu và quy cách đồ gỗ khớp vị trí ổ cắm/đèn MEP.',
      'Phối ánh sáng và vật liệu hiện đại cho không gian khách – bếp.'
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
    color: '#D97706',
    spark: '🛡️',
    x: 1094,
    y: 248,
    meetingSeat: { x: 652, y: 528, bubble: 'Cổng 1 DV-69 đã APPROVED chuẩn kỹ thuật!' },
    avatar: { skin: '#FCD5B5', hair: '#334155', hairStyle: 'slick', shirt: '#B45309', accent: '#FEF3C7', tie: true, glasses: 'round', hat: 'none' },
    duty: 'Kiểm soát độc lập hồ sơ bản vẽ. Chỉ cấp phê duyệt APPROVED khi đạt chuẩn kỹ thuật, không xung đột bộ môn và đủ dữ liệu cho Nội nghiệp.',
    templates: [
      'Kiểm soát độc lập hồ sơ bản vẽ theo checklist Cổng 1 và ra biên bản APPROVED / REJECTED.',
      'Đối chiếu xung đột giữa mặt bằng kiến trúc, kết cấu và hộp kỹ thuật MEP.'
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
    color: '#10B981',
    spark: '📊',
    x: 810,
    y: 524,
    avatar: { skin: '#FFE0C4', hair: '#1E293B', hairStyle: 'bob', shirt: '#10B981', accent: '#D1FAE5', tie: false, glasses: 'round', hat: 'none' },
    duty: 'Bóc tách khối lượng xây dựng (BOQ) chi tiết từ hồ sơ bản vẽ đã duyệt Cổng 1: rõ công thức diễn giải, đơn vị tính và phần tạm tính.',
    templates: [
      'Lập bảng bóc tách khối lượng BOQ chi tiết từ hồ sơ bản vẽ đã duyệt Cổng 1.',
      'Rà soát và cập nhật công thức diễn giải trừ ô cửa trong bảng BOQ.'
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
    color: '#D97706',
    spark: '✅',
    x: 983,
    y: 524,
    meetingSeat: { x: 476, y: 592, bubble: 'Cổng 2: Đã duyệt BOQ HG12A-49 & V3!' },
    avatar: { skin: '#F5C6A5', hair: '#1E293B', hairStyle: 'slick', shirt: '#047857', accent: '#FEF3C7', tie: true, glasses: 'rect', hat: 'none' },
    duty: 'Kiểm soát độc lập bảng BOQ so với bản vẽ đã duyệt: bắt lỗi thiếu/trùng hạng mục, trừ ô cửa, đơn vị tính và chỉ số định mức.',
    templates: [
      'Thẩm định bảng BOQ theo checklist Cổng 2 và đối chiếu suất định mức m² xây dựng.',
      'Kiểm soát các hạng mục tạm tính và sai lệch khối lượng trước khi lập báo giá.'
    ]
  },
  {
    id: 'du-toan-bao-gia',
    shortName: 'Dự toán & Giá',
    fullName: 'Trưởng phòng Dự toán & Báo giá',
    dept: 'Phòng Nội nghiệp – Dự toán',
    zone: 'qs',
    phases: [3],
    color: '#059669',
    spark: '💰',
    x: 1156,
    y: 524,
    meetingSeat: { x: 652, y: 592, bubble: 'Xong bộ Báo giá 3 Phân khúc V3 BĐHP!' },
    avatar: { skin: '#FFE0C4', hair: '#3F2E21', hairStyle: 'wavy', shirt: '#059669', accent: '#A7F3D0', tie: false, glasses: 'none', hat: 'none' },
    duty: 'Áp đơn giá vật tư, nhân công, ca máy vào BOQ đã duyệt để lập Giá vốn nội bộ, Báo giá gửi Chủ nhà (3 phân khúc) và tối ưu chi phí (VE).',
    templates: [
      'Áp đơn giá lập giá vốn nội bộ và báo giá 3 phân khúc chuẩn BĐHP cho dự án đang chọn.',
      'Đề xuất phương án tối ưu chi phí (Value Engineering) cho chủ đầu tư.'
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
    color: '#F59E0B',
    spark: '⚖️',
    x: 779,
    y: 702,
    avatar: { skin: '#FFE2C8', hair: '#1E293B', hairStyle: 'bun', shirt: '#334155', accent: '#F59E0B', tie: true, glasses: 'rect', hat: 'none' },
    duty: 'Soạn thảo & rà soát Hợp đồng Thiết kế, Hợp đồng Thi công (Phần thô / Trọn gói), Hợp đồng Khoán tổ đội và Phụ lục phát sinh (VO).',
    templates: [
      'Rà soát điều khoản pháp lý và hoàn thiện mẫu Hợp đồng Giao khoán Tổ đội chuẩn BĐHP.',
      'Soạn dự thảo Hợp đồng Thi công Trọn gói kèm lịch thanh toán theo mốc nghiệm thu.'
    ]
  },
  {
    id: 'vat-tu-cung-ung',
    shortName: 'Vật tư NCC',
    fullName: 'Trưởng phòng Vật tư & Cung ứng',
    dept: 'Pháp chế & Cung ứng',
    zone: 'legal',
    phases: [4, 5],
    color: '#D97706',
    spark: '📦',
    x: 883,
    y: 702,
    avatar: { skin: '#F5C6A5', hair: '#451A03', hairStyle: 'neat', shirt: '#D97706', accent: '#FEF3C7', tie: false, glasses: 'none', hat: 'none' },
    duty: 'Lập kế hoạch cấp vật tư theo tiến độ thi công, lập phiếu trình mẫu (Material Submittal), so sánh 3 nhà cung cấp và kiểm soát hao hụt.',
    templates: [
      'Lập kế hoạch đặt hàng vật tư theo tiến độ thi công và phiếu trình mẫu gửi chủ nhà.',
      'Lập bảng so sánh 3 nhà cung cấp thép, bê tông, gạch ốp lát và thiết bị vệ sinh.'
    ]
  },

  // 6. THI CÔNG & HIỆN TRƯỜNG (WITH HARD HATS & SAFETY VESTS!)
  {
    id: 'chi-huy-truong-thi-cong',
    shortName: 'Chỉ huy trưởng',
    fullName: 'Chỉ huy trưởng Công trường',
    dept: 'Phòng Thi công & Hiện trường',
    zone: 'site',
    phases: [4, 5],
    color: '#F97316',
    spark: '🏗️',
    x: 1014,
    y: 702,
    meetingSeat: { x: 476, y: 656, bubble: 'Sẵn sàng biện pháp & tiến độ thi công!' },
    avatar: { skin: '#EAB68B', hair: '#1E293B', hairStyle: 'neat', shirt: '#EA580C', accent: '#FEF08A', vest: true, glasses: 'none', hat: 'helmet-yellow' },
    duty: 'Lập Biện pháp Thi công chi tiết, Tiến độ tổng & tuần/tháng, tổ chức mặt bằng công trường, điều phối tổ đội và viết Nhật ký Công trình.',
    templates: [
      'Lập Biện pháp Thi công tổng thể, sơ đồ mặt bằng và tiến độ thi công chi tiết.',
      'Lập kế hoạch tuần và mẫu Nhật ký Công trình cho tổ đội thi công.'
    ]
  },
  {
    id: 'giam-sat-qa-qc',
    shortName: 'QA/QC',
    fullName: 'Trưởng bộ phận Giám sát QA/QC',
    dept: 'Phòng Thi công & Hiện trường',
    zone: 'site',
    phases: [5, 6],
    color: '#EA580C',
    spark: '🔍',
    x: 1104,
    y: 702,
    meetingSeat: { x: 652, y: 656, bubble: 'Checklist Hold Points & Punch-list sẵn sàng!' },
    avatar: { skin: '#FCD5B5', hair: '#1E293B', hairStyle: 'neat', shirt: '#2563EB', accent: '#BFDBFE', vest: true, glasses: 'rect', hat: 'helmet-blue' },
    duty: 'Kiểm soát chất lượng độc lập: nghiệm thu vật liệu đầu vào, các Hold Points (thép, cốp pha, bê tông, chống thấm, thử áp MEP) và Punch-list.',
    templates: [
      'Lập bảng checklist nghiệm thu Hold Points cho kết cấu, chống thấm và thử áp MEP.',
      'Lập mẫu bảng Punch-list kiểm tra lỗi hoàn thiện trước bàn giao.'
    ]
  },
  {
    id: 'an-toan-hse',
    shortName: 'An toàn HSE',
    fullName: 'Chuyên viên An toàn Lao động HSE',
    dept: 'Phòng Thi công & Hiện trường',
    zone: 'site',
    phases: [4, 5],
    color: '#DC2626',
    spark: '🦺',
    x: 1194,
    y: 702,
    avatar: { skin: '#F5C6A5', hair: '#1E293B', hairStyle: 'neat', shirt: '#16A34A', accent: '#FEF08A', vest: true, glasses: 'none', hat: 'helmet-white-hse' },
    duty: 'Lập kế hoạch An toàn Lao động, PCCC công trường, bao che chống rơi vãi, an toàn giàn giáo/điện thi công và kiểm soát rung chấn nhà liền kề.',
    templates: [
      'Lập kế hoạch An toàn Lao động, PCCC, bao che và giám sát lún nứt nhà liền kề.',
      'Lập checklist kiểm tra an toàn giàn giáo & tủ điện công trường hàng tuần.'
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
    color: '#14B8A6',
    spark: '📑',
    x: 132,
    y: 650,
    avatar: { skin: '#FFE0C4', hair: '#581C87', hairStyle: 'bob', shirt: '#0D9488', accent: '#CCFBF1', tie: false, glasses: 'round', hat: 'none' },
    duty: 'Lập hồ sơ thanh toán theo giai đoạn, tổng hợp quyết toán khối lượng thực tế + VO, Hồ sơ Hoàn công, Sổ tay Vận hành & Bảo hành.',
    templates: [
      'Lập bộ hồ sơ quyết toán công trình, tổng hợp khối lượng phát sinh (VO) và biên bản bàn giao.',
      'Soạn Sổ tay Vận hành, Bảo trì và Phiếu Bảo hành cho chủ nhà.'
    ]
  }
];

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
    links: [['kinh-doanh-tu-van', 'khao-sat-phap-ly'], ['khao-sat-phap-ly', 'giam-doc-du-an']],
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
      'hop-dong-phap-che': 'Hoàn tất Hợp đồng Tổ đội!',
      'giam-doc-du-an': 'Chốt ký HĐ & mở thi công!'
    },
    links: [['truong-phong-noi-nghiep', 'du-toan-bao-gia'], ['du-toan-bao-gia', 'hop-dong-phap-che']],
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
    links: [['giam-sat-qa-qc', 'thanh-quyet-toan-bao-hanh'], ['thanh-quyet-toan-bao-hanh', 'giam-doc-du-an']],
    color: '#14B8A6'
  }
];

// ================= CUSTOM ANIMATED CARTOON SVG GENERATOR =================
function renderCartoonSVG(agent, isSpeaking = false) {
  const av = agent.avatar;

  // Hair back layer for longer hairstyles
  let hairBack = '';
  if (av.hairStyle === 'wavy') {
    hairBack = `<path d="M16 26 C13 38, 17 44, 21 44 L43 44 C47 44, 51 38, 48 26 Z" fill="${av.hair}" />`;
  } else if (av.hairStyle === 'bob') {
    hairBack = `<path d="M17 24 C15 35, 18 40, 22 40 L42 40 C46 40, 49 35, 47 24 Z" fill="${av.hair}" />`;
  } else if (av.hairStyle === 'bun') {
    hairBack = `<circle cx="32" cy="8.5" r="6" fill="${av.hair}" /><path d="M18 24 C16 33, 20 38, 24 38 L40 38 C44 38, 48 33, 46 24 Z" fill="${av.hair}" />`;
  }

  // Front hair bangs
  let hairFront = `<path d="M18 23 C19 13, 25 10, 32 10 C39 10, 45 13, 46 23 C42 18, 37 16.5, 32 17 C27 16.5, 22 18, 18 23 Z" fill="${av.hair}" />`;
  if (av.hairStyle === 'spiky') {
    hairFront = `<path d="M18 23 L21 11 L26 15 L31 8 L36 14 L42 10 L46 23 C41 18, 36 17, 32 18 C28 17, 22 18, 18 23 Z" fill="${av.hair}" />`;
  } else if (av.hairStyle === 'slick') {
    hairFront = `<path d="M18 22 C18 12, 26 9.5, 34 10 C42 10.5, 46 14, 46 22 C41 16.5, 34 15, 26 17 C22 18, 19.5 20, 18 22 Z" fill="${av.hair}" />`;
  }

  // Headgear / Hats
  let hatSvg = '';
  if (av.hat === 'helmet-yellow') {
    hatSvg = `
      <path d="M16 20 C17 9, 24 6, 32 6 C40 6, 47 9, 48 20 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="1.4" />
      <rect x="29.5" y="6.5" width="5" height="12" rx="2" fill="#FEF08A" />
      <rect x="13" y="18.5" width="38" height="3.8" rx="2" fill="#EAB308" stroke="#A16207" stroke-width="1" />
    `;
  } else if (av.hat === 'helmet-blue') {
    hatSvg = `
      <path d="M16 20 C17 9, 24 6, 32 6 C40 6, 47 9, 48 20 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.4" />
      <rect x="29.5" y="6.5" width="5" height="12" rx="2" fill="#93C5FD" />
      <rect x="13" y="18.5" width="38" height="3.8" rx="2" fill="#2563EB" stroke="#1E40AF" stroke-width="1" />
    `;
  } else if (av.hat === 'helmet-white-hse') {
    hatSvg = `
      <path d="M16 20 C17 9, 24 6, 32 6 C40 6, 47 9, 48 20 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.4" />
      <path d="M32 10 V16 M29 13 H35" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round" />
      <rect x="13" y="18.5" width="38" height="3.8" rx="2" fill="#E2E8F0" stroke="#64748B" stroke-width="1" />
    `;
  } else if (av.hat === 'beret') {
    hatSvg = `
      <ellipse cx="30" cy="12" rx="16" ry="6" transform="rotate(-10 30 12)" fill="#EC4899" stroke="#BE185D" stroke-width="1.2" />
      <path d="M29 6 L31 4" stroke="#BE185D" stroke-width="2" stroke-linecap="round" />
    `;
  } else if (av.hat === 'headset') {
    hatSvg = `
      <path d="M16 26 C16 11, 48 11, 48 26" fill="none" stroke="#1E293B" stroke-width="2.4" />
      <rect x="13.5" y="23" width="4.5" height="8" rx="2" fill="#7C3AED" />
      <rect x="46" y="23" width="4.5" height="8" rx="2" fill="#7C3AED" />
      <path d="M47 30 Q45 36 37 35" fill="none" stroke="#1E293B" stroke-width="1.6" stroke-linecap="round" />
      <circle cx="36.5" cy="35" r="1.8" fill="#F59E0B" />
    `;
  }

  // Glasses
  let glassesSvg = '';
  if (av.glasses === 'round') {
    glassesSvg = `
      <circle cx="26.5" cy="26.5" r="4" fill="rgba(255,255,255,0.28)" stroke="#334155" stroke-width="1.3" />
      <circle cx="37.5" cy="26.5" r="4" fill="rgba(255,255,255,0.28)" stroke="#334155" stroke-width="1.3" />
      <line x1="30.5" y1="26.5" x2="33.5" y2="26.5" stroke="#334155" stroke-width="1.3" />
    `;
  } else if (av.glasses === 'rect') {
    glassesSvg = `
      <rect x="22" y="23.5" width="8.5" height="5.8" rx="2" fill="rgba(255,255,255,0.25)" stroke="#1E293B" stroke-width="1.3" />
      <rect x="33.5" y="23.5" width="8.5" height="5.8" rx="2" fill="rgba(255,255,255,0.25)" stroke="#1E293B" stroke-width="1.3" />
      <line x1="30.5" y1="26" x2="33.5" y2="26" stroke="#1E293B" stroke-width="1.3" />
    `;
  }

  // Outfit details (tie or safety vest)
  const tieSvg = av.tie
    ? `<polygon points="32,42 29.5,46 32,55 34.5,46" fill="${av.accent}" />`
    : '';
  const vestSvg = av.vest
    ? `<rect x="21" y="45" width="22" height="3" fill="#FEF08A" opacity="0.92" /><rect x="22" y="51" width="20" height="2.6" fill="#FEF08A" opacity="0.92" />`
    : '';

  // Mouth (happy smile or open talking smile)
  const mouthSvg = isSpeaking
    ? `<ellipse cx="32" cy="33.5" rx="3.4" ry="2.5" fill="#BE123C" /><path d="M29.5 33 Q32 35 34.5 33" fill="#FDA4AF" />`
    : `<path d="M28.5 32.8 Q32 36 35.5 32.8" fill="none" stroke="#9A3412" stroke-width="1.6" stroke-linecap="round" />`;

  return `
    <svg class="chibi-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <!-- Cute Soft Shadow Base -->
      <ellipse cx="32" cy="59" rx="17" ry="4" fill="rgba(15,23,42,0.16)" />
      <!-- Back Hair -->
      ${hairBack}
      <!-- Torso / Cute Chibi Body -->
      <path d="M17 57 C17 45, 22 40, 32 40 C42 40, 47 45, 47 57 Z" fill="${av.shirt}" stroke="#0F172A" stroke-width="1.4" stroke-linejoin="round" />
      <!-- Shirt Collar -->
      <path d="M26 40.5 L32 45.5 L38 40.5" fill="none" stroke="${av.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      ${tieSvg}
      ${vestSvg}
      <!-- Little Cute Hands -->
      <circle cx="19" cy="52" r="3.6" fill="${av.skin}" stroke="#0F172A" stroke-width="1.1" />
      <circle cx="45" cy="52" r="3.6" fill="${av.skin}" stroke="#0F172A" stroke-width="1.1" />
      <!-- Neck -->
      <rect x="29" y="36" width="6" height="6" rx="2.5" fill="${av.skin}" />
      <!-- Ears -->
      <circle cx="17.5" cy="27.5" r="3" fill="${av.skin}" stroke="#0F172A" stroke-width="1.1" />
      <circle cx="46.5" cy="27.5" r="3" fill="${av.skin}" stroke="#0F172A" stroke-width="1.1" />
      <!-- Chibi Head -->
      <circle cx="32" cy="25.5" r="14.5" fill="${av.skin}" stroke="#0F172A" stroke-width="1.4" />
      <!-- Rosy Cheeks -->
      <ellipse cx="22.5" cy="30.5" rx="2.6" ry="1.5" fill="#FB7185" opacity="0.45" />
      <ellipse cx="41.5" cy="30.5" rx="2.6" ry="1.5" fill="#FB7185" opacity="0.45" />
      <!-- Blinking Eyes -->
      <g class="chibi-eyes">
        <circle cx="26.5" cy="26.5" r="2.2" fill="#0F172A" />
        <circle cx="27.2" cy="25.7" r="0.8" fill="#FFFFFF" />
        <circle cx="37.5" cy="26.5" r="2.2" fill="#0F172A" />
        <circle cx="38.2" cy="25.7" r="0.8" fill="#FFFFFF" />
      </g>
      <!-- Glasses -->
      ${glassesSvg}
      <!-- Mouth -->
      ${mouthSvg}
      <!-- Front Hair -->
      ${hairFront}
      <!-- Hat / Helmet / Headset -->
      ${hatSvg}
    </svg>
  `;
}

// ================= APPLICATION STATE =================
const state = {
  selectedAgentId: 'kobe',
  selectedProjectId: 'all',
  activePhase: 'all',
  kobeMode: false,
  meetingMode: false,
  meetingSpeakerIndex: 0,
  meetingTimer: null,
  simRunning: false,
  simTimer: null,
  simIndex: 0,
  zoom: 1,
  statuses: {},
  bubbles: {},
  officeData: null,      // Real synced JSON from office-data.json / GitHub
  remoteSha: null,       // GitHub file SHA for 2-way write
  githubToken: '',       // Optional user PAT stored in localStorage only
  remoteCommands: []
};

// ================= SYNC REAL DATA FROM GITHUB / LOCAL =================
async function loadOfficeData(fromGitHubApi = false) {
  const spin = document.getElementById('syncSpinIcon');
  if (spin) spin.classList.add('spinning');

  try {
    let data = null;

    if (fromGitHubApi) {
      const headers = { Accept: 'application/vnd.github+json' };
      if (state.githubToken) headers.Authorization = `Bearer ${state.githubToken}`;
      const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${DATA_FILE_PATH}?t=${Date.now()}`, { headers });
      if (res.ok) {
        const meta = await res.json();
        state.remoteSha = meta.sha;
        const decoded = decodeBase64Utf8(meta.content);
        data = JSON.parse(decoded);
      }
    }

    if (!data) {
      const res = await fetch(`./${DATA_FILE_PATH}?t=${Date.now()}`);
      if (res.ok) {
        data = await res.json();
      }
    }

    if (data) {
      state.officeData = data;
      // Merge remote commands from GitHub with any unsynced local commands
      const localPending = JSON.parse(localStorage.getItem('kul_remote_cmds_local') || '[]');
      const serverCmds = Array.isArray(data.remoteCommands) ? data.remoteCommands : [];
      const mergedMap = new Map();
      [...serverCmds, ...localPending].forEach(c => mergedMap.set(c.id, c));
      state.remoteCommands = Array.from(mergedMap.values()).sort((a, b) => (b.ts || 0) - (a.ts || 0));

      populateProjectSelector();
      applyRealDataVisuals();
      renderAgents();
      renderAgentPanel();
      renderRealFilesTab();
      renderRemoteHubTab();

      if (fromGitHubApi) {
        showToast(`☁️ Đã đồng bộ dữ liệu thật mới nhất (${data.summary.totalProjects} dự án · ${data.summary.totalFiles} hồ sơ)!`);
      }
    }
  } catch (err) {
    console.warn('Sync warning:', err);
    document.getElementById('syncBadgeText').textContent = 'Chế độ Offline';
  } finally {
    if (spin) spin.classList.remove('spinning');
  }
}

function applyRealDataVisuals() {
  const d = state.officeData;
  if (!d) return;

  if (d.company) document.getElementById('companyTitle').textContent = d.company;
  const s = d.summary || {};
  document.getElementById('syncBadgeText').textContent = `☁️ Đồng bộ ${d.syncedAt ? d.syncedAt.slice(0, 16) : ''} · ${s.totalProjects || 0} dự án`;
  document.getElementById('countRealFiles').textContent = s.totalFiles || 0;
  document.getElementById('tabFilesCount').textContent = s.totalFiles || 0;
  document.getElementById('remoteQueueCount').textContent = state.remoteCommands.length;

  // Update Gate pills in header when a specific project is selected
  const gateContainer = document.getElementById('projectGatePills');
  if (state.selectedProjectId === 'all') {
    gateContainer.innerHTML = `<span class="gate-mini approved">✔ ${s.approvedGates || 0} Cổng APPROVED</span>`;
  } else {
    const proj = (d.projects || []).find(p => p.id === state.selectedProjectId);
    if (proj) {
      gateContainer.innerHTML = `
        <span class="gate-mini ${proj.gate1.toLowerCase()}">Cổng 1: ${proj.gate1}</span>
        <span class="gate-mini ${proj.gate2.toLowerCase()}">Cổng 2: ${proj.gate2}</span>
      `;
    } else {
      gateContainer.innerHTML = '';
    }
  }
}

function populateProjectSelector() {
  const sel = document.getElementById('projectSelect');
  const d = state.officeData;
  if (!d || !Array.isArray(d.projects)) return;

  const prev = state.selectedProjectId;
  sel.innerHTML = `<option value="all">🌐 Toàn bộ ${d.projects.length} dự án thật (${d.summary.totalFiles} hồ sơ)</option>`;
  d.projects.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `📁 ${p.name} (${p.fileCount} file)`;
    sel.appendChild(opt);
  });
  sel.value = d.projects.some(p => p.id === prev) ? prev : 'all';
  state.selectedProjectId = sel.value;
}

// Push remote command to GitHub office-data.json if PAT is configured
async function pushRemoteDataToGitHub(newCommand) {
  if (!state.githubToken || !state.officeData) {
    return { synced: false, reason: 'Chưa gắn GitHub Token (đã lưu cục bộ trên máy này)' };
  }

  try {
    // 1. Always fetch latest SHA first to avoid conflict
    const getRes = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${DATA_FILE_PATH}?t=${Date.now()}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${state.githubToken}`
      }
    });
    if (!getRes.ok) throw new Error(`HTTP ${getRes.status}`);
    const latestMeta = await getRes.json();
    const latestData = JSON.parse(decodeBase64Utf8(latestMeta.content));

    const cmds = Array.isArray(latestData.remoteCommands) ? latestData.remoteCommands : [];
    cmds.unshift(newCommand);
    latestData.remoteCommands = cmds.slice(0, 60);
    latestData.syncedAt = formatNowVN();
    latestData.syncedIso = new Date().toISOString();

    const putRes = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${DATA_FILE_PATH}`, {
      method: 'PUT',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${state.githubToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: `Remote dispatch -> @${newCommand.agentId}: ${newCommand.task.slice(0, 48)}`,
        content: encodeBase64Utf8(JSON.stringify(latestData, null, 2)),
        sha: latestMeta.sha
      })
    });

    if (!putRes.ok) throw new Error(`Commit lỗi HTTP ${putRes.status}`);
    const putData = await putRes.json();
    state.remoteSha = putData.content.sha;
    state.officeData = latestData;
    return { synced: true };
  } catch (err) {
    return { synced: false, reason: err.message };
  }
}

// ================= RENDER ANIMATED CARTOON CHARACTERS =================
function renderAgents() {
  const layer = document.getElementById('agentsLayer');
  layer.innerHTML = '';

  const meetingSpeakers = AGENTS.filter(a => a.meetingSeat);
  const activeSpeaker = state.meetingMode && meetingSpeakers.length
    ? meetingSpeakers[state.meetingSpeakerIndex % meetingSpeakers.length]
    : null;

  AGENTS.forEach((agent, idx) => {
    const node = document.createElement('div');
    node.className = 'agent-node';
    node.dataset.id = agent.id;
    node.style.setProperty('--agent-color', agent.color);
    node.style.setProperty('--anim-delay', `${(idx * 0.27) % 2.4}s`);

    const pos = getAgentPosition(agent);
    node.style.left = `${pos.x}px`;
    node.style.top = `${pos.y}px`;

    const status = state.statuses[agent.id] || 'idle';
    const isSpeaking = Boolean(activeSpeaker && activeSpeaker.id === agent.id);
    const isBusy = status === 'busy' || isSpeaking;

    if (isBusy) node.classList.add('busy');
    if (status === 'review') node.classList.add('review');
    if (state.selectedAgentId === agent.id) node.classList.add('selected');
    if (shouldDimAgent(agent)) node.classList.add('dimmed');
    if (state.kobeMode && agent.isGate) node.classList.add('gate-highlight');

    const bubbleText = state.bubbles[agent.id] || (isSpeaking ? agent.meetingSeat.bubble : '');
    const fileCount = getAgentRealFileCount(agent.id);

    node.innerHTML = `
      ${bubbleText ? `<div class="agent-bubble">${escapeHtml(bubbleText)}</div>` : ''}
      <div class="chibi-stage" title="${escapeHtml(agent.fullName)}">
        ${isBusy ? `<span class="work-spark">${agent.spark}</span>` : ''}
        ${renderCartoonSVG(agent, isSpeaking || Boolean(bubbleText))}
        <span class="status-dot"></span>
        ${agent.isGate ? `<span class="gate-crown">${agent.gateLabel}</span>` : ''}
        ${fileCount > 0 ? `<span class="file-badge-mini" title="${fileCount} hồ sơ thật đã đồng bộ">📄${fileCount}</span>` : ''}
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

function getAgentRealFileCount(agentId) {
  const d = state.officeData;
  if (!d) return 0;
  if (state.selectedProjectId === 'all') {
    return d.agentWork && d.agentWork[agentId] ? d.agentWork[agentId].fileCount : 0;
  }
  const proj = (d.projects || []).find(p => p.id === state.selectedProjectId);
  if (!proj) return 0;
  return (proj.files || []).filter(f => f.agentId === agentId).length;
}

function getAgentRealFiles(agentId) {
  const d = state.officeData;
  if (!d) return [];
  if (state.selectedProjectId === 'all') {
    return d.agentWork && d.agentWork[agentId] ? d.agentWork[agentId].recentFiles : [];
  }
  const proj = (d.projects || []).find(p => p.id === state.selectedProjectId);
  if (!proj) return [];
  return (proj.files || []).filter(f => f.agentId === agentId).slice(0, 6);
}

function getAgentPosition(agent) {
  if (state.meetingMode && agent.meetingSeat) {
    return { x: agent.meetingSeat.x, y: agent.meetingSeat.y };
  }
  return { x: agent.x, y: agent.y };
}

function shouldDimAgent(agent) {
  if (state.kobeMode) return agent.kobeStep === undefined;
  if (state.activePhase !== 'all') {
    return !agent.phases.includes(Number(state.activePhase));
  }
  if (state.selectedProjectId !== 'all' && state.officeData) {
    const proj = (state.officeData.projects || []).find(p => p.id === state.selectedProjectId);
    if (proj && Array.isArray(proj.agents)) {
      return !proj.agents.includes(agent.id);
    }
  }
  return false;
}

function updateStatusCounts() {
  let idle = 0;
  let busy = 0;
  AGENTS.forEach(a => {
    if ((state.statuses[a.id] || 'idle') === 'idle') idle++;
    else busy++;
  });
  document.getElementById('countIdle').textContent = idle;
  document.getElementById('countBusy').textContent = busy;
}

// ================= WORKFLOW LINES =================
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

// ================= TAB 1: CHARACTER DISPATCH PANEL =================
function renderAgentPanel() {
  const agent = AGENTS.find(a => a.id === state.selectedAgentId) || AGENTS[0];
  const container = document.getElementById('agentCardContainer');
  const currentStatus = state.statuses[agent.id] || 'idle';
  const realFiles = getAgentRealFiles(agent.id);

  container.innerHTML = `
    <div class="agent-profile-header">
      <div class="profile-portrait" style="--agent-color: ${agent.color}">
        ${renderCartoonSVG(agent, currentStatus === 'busy')}
      </div>
      <div class="profile-meta">
        <h2>${escapeHtml(agent.fullName)}</h2>
        <div class="profile-dept">${escapeHtml(agent.dept)} · GĐ ${agent.phases.join(', ')}</div>
        <span class="code-badge">@${agent.id}</span>
      </div>
    </div>

    ${realFiles.length ? `
    <div class="profile-section">
      <div class="section-label">
        <span>📁 Hồ sơ thật đã bàn giao (${getAgentRealFileCount(agent.id)})</span>
      </div>
      <div class="real-file-list">
        ${realFiles.map(f => `
          <div class="file-row" title="${escapeHtml(f.name)}">
            <span class="ext-pill ext-${f.ext}">${escapeHtml(f.ext)}</span>
            <span class="file-name">${escapeHtml(f.name)}</span>
            ${f.status ? `<span class="gate-mini ${f.status.toLowerCase()}">${f.status}</span>` : `<span class="file-time">${escapeHtml(f.updatedAt || '')}</span>`}
          </div>
        `).join('')}
      </div>
    </div>
    ` : ''}

    <div class="profile-section">
      <div class="section-label">Trạng thái bàn làm việc</div>
      <div class="status-toggle-row">
        <button class="status-pill-btn ${currentStatus === 'idle' ? 'active-idle' : ''}" data-set-status="idle">🟢 Sẵn sàng</button>
        <button class="status-pill-btn ${currentStatus === 'busy' ? 'active-busy' : ''}" data-set-status="busy">🟠 Đang làm</button>
        <button class="status-pill-btn ${currentStatus === 'review' ? 'active-review' : ''}" data-set-status="review">🟣 Chờ duyệt</button>
      </div>
    </div>

    <div class="profile-section">
      <div class="section-label">Mẫu giao việc nhanh</div>
      <div class="quick-templates">
        ${agent.templates.map((tpl, idx) => `
          <button class="template-chip" data-tpl-idx="${idx}">⚡ ${escapeHtml(tpl)}</button>
        `).join('')}
      </div>
    </div>

    <div class="profile-section">
      <div class="section-label">Giao việc cho ${escapeHtml(agent.shortName)}</div>
      <textarea id="taskInput" class="task-textarea" placeholder="Nhập yêu cầu cụ thể...">${escapeHtml(agent.templates[0])}</textarea>
      <div class="dispatch-actions">
        <button class="btn btn-primary" id="btnDispatchCopy">📋 Copy lệnh AI</button>
        <button class="btn btn-remote" id="btnDispatchRemote">☁️ Gửi từ xa</button>
      </div>
      <div class="prompt-preview" id="promptPreview"></div>
    </div>
  `;

  container.querySelectorAll('[data-set-status]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextStatus = btn.dataset.setStatus;
      state.statuses[agent.id] = nextStatus;
      if (nextStatus === 'idle') delete state.bubbles[agent.id];
      else if (nextStatus === 'busy') state.bubbles[agent.id] = 'Đang tập trung xử lý...';
      else if (nextStatus === 'review') state.bubbles[agent.id] = 'Chờ duyệt Cổng Stage-Gate!';
      saveLocalPrefs();
      renderAgents();
      renderAgentPanel();
    });
  });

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

  document.getElementById('btnDispatchCopy').addEventListener('click', () => {
    const taskText = taskInput.value.trim() || agent.templates[0];
    copyToClipboard(buildPromptCommand(agent, taskText));
    activateAgentTask(agent, taskText);
    showToast(`📋 Đã copy lệnh giao việc cho ${agent.shortName}! Dán vào khung chat AI để chạy.`);
  });

  document.getElementById('btnDispatchRemote').addEventListener('click', async () => {
    const taskText = taskInput.value.trim() || agent.templates[0];
    activateAgentTask(agent, taskText);

    const newCmd = {
      id: `cmd-${Date.now()}`,
      ts: Date.now(),
      time: formatNowVN(),
      projectId: state.selectedProjectId,
      agentId: agent.id,
      agentName: agent.fullName,
      task: taskText,
      status: 'QUEUED',
      syncedToGitHub: false
    };

    const res = await pushRemoteDataToGitHub(newCmd);
    newCmd.syncedToGitHub = res.synced;

    state.remoteCommands.unshift(newCmd);
    saveLocalPrefs();
    applyRealDataVisuals();
    renderRemoteHubTab();

    if (res.synced) {
      showToast(`☁️ Đã đẩy lệnh giao việc cho ${agent.shortName} lên GitHub thành công!`);
    } else {
      showToast(`💾 Đã lưu vào hàng đợi từ xa (${res.reason}). Mở tab ☁️ Từ xa để gắn Token đẩy 2 chiều.`);
    }
  });
}

function activateAgentTask(agent, taskText) {
  state.statuses[agent.id] = 'busy';
  state.bubbles[agent.id] = taskText.length > 32 ? taskText.slice(0, 32) + '…' : taskText;
  saveLocalPrefs();
  renderAgents();
  renderAgentPanel();
}

function buildPromptCommand(agent, taskText) {
  const projLabel = getSelectedProjectLabel();
  if (agent.id === 'kobe') {
    return `Kobe ơi, cho dự án "${projLabel}": ${taskText}`;
  }
  return `Gọi nhân sự @${agent.id} (${agent.fullName}) cho dự án "${projLabel}": ${taskText}`;
}

function getSelectedProjectLabel() {
  if (state.selectedProjectId === 'all' || !state.officeData) return 'Kul Company AI (BĐHP)';
  const p = (state.officeData.projects || []).find(item => item.id === state.selectedProjectId);
  return p ? p.name : state.selectedProjectId;
}

// ================= TAB 2: REAL SYNCED FILES TAB =================
function renderRealFilesTab() {
  const container = document.getElementById('realFilesContainer');
  const d = state.officeData;
  if (!d || !Array.isArray(d.projects) || !d.projects.length) {
    container.innerHTML = `<div class="duty-text">Chưa có dữ liệu dự án đồng bộ. Bấm nút <strong>🔄 Đồng bộ</strong> ở góc trên để tải dữ liệu từ GitHub.</div>`;
    return;
  }

  const list = state.selectedProjectId === 'all'
    ? d.projects
    : d.projects.filter(p => p.id === state.selectedProjectId);

  container.innerHTML = list.map(p => `
    <div class="project-card">
      <div class="project-card-head">
        <div>
          <div class="project-card-title">📁 ${escapeHtml(p.name)}</div>
          <div class="project-card-sub">${escapeHtml(p.client)} · Cập nhật ${escapeHtml(p.updatedAt)}</div>
        </div>
      </div>
      <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:8px;">
        <span class="gate-mini ${p.gate1.toLowerCase()}">Cổng 1: ${p.gate1}</span>
        <span class="gate-mini ${p.gate2.toLowerCase()}">Cổng 2: ${p.gate2}</span>
        <span class="gate-mini pending">${p.fileCount} hồ sơ</span>
      </div>
      <div class="real-file-list">
        ${p.files.slice(0, 8).map(f => `
          <div class="file-row" title="${escapeHtml(f.name)}">
            <span class="ext-pill ext-${f.ext}">${escapeHtml(f.ext)}</span>
            <span class="file-name">${escapeHtml(f.name)}</span>
            <span class="file-time">${f.sizeKB}KB</span>
          </div>
        `).join('')}
        ${p.files.length > 8 ? `<div style="font-size:11px;color:var(--text-faint);text-align:center;padding-top:3px;">+ còn ${p.files.length - 8} file khác trong thư mục ${escapeHtml(p.id)}</div>` : ''}
      </div>
    </div>
  `).join('');
}

// ================= TAB 3: REMOTE SYNC & CONTROL HUB =================
function renderRemoteHubTab() {
  const container = document.getElementById('remoteHubContainer');
  const d = state.officeData;
  const s = (d && d.summary) || { totalProjects: 0, totalFiles: 0, approvedGates: 0, activeAgents: 0 };
  const hasToken = Boolean(state.githubToken);

  container.innerHTML = `
    <div class="remote-kpi-grid">
      <div class="kpi-box"><div class="kpi-val">${s.totalProjects}</div><div class="kpi-lbl">Dự án thật đang chạy</div></div>
      <div class="kpi-box"><div class="kpi-val">${s.totalFiles}</div><div class="kpi-lbl">Hồ sơ đã đồng bộ</div></div>
      <div class="kpi-box"><div class="kpi-val">${s.approvedGates}</div><div class="kpi-lbl">Cổng đã APPROVED</div></div>
      <div class="kpi-box"><div class="kpi-val">${state.remoteCommands.length}</div><div class="kpi-lbl">Lệnh điều khiển từ xa</div></div>
    </div>

    <div class="remote-card">
      <div class="section-label">
        <span>☁️ Đồng bộ 2 chiều với GitHub</span>
        <span class="sync-pill ${hasToken ? '' : 'local'}">${hasToken ? 'Đã nối 2 chiều' : 'Chỉ xem (Đọc)'}</span>
      </div>
      <div style="font-size:11.5px; color:var(--text-muted); line-height:1.45;">
        Kho đồng bộ: <strong>${GITHUB_REPO}</strong><br/>
        Cập nhật cuối: <strong>${d ? escapeHtml(d.syncedAt) : '—'}</strong><br/>
        Để <strong>gửi lệnh giao việc từ điện thoại</strong> ghi thẳng vào GitHub, dán <em>Fine-Grained Personal Access Token</em> (quyền Contents: Read &amp; Write) vào đây (chỉ lưu trong trình duyệt của bạn):
      </div>
      <input id="ghTokenInput" type="password" class="remote-input" placeholder="github_pat_..." value="${escapeHtml(state.githubToken)}" />
      <div class="dispatch-actions" style="margin-top:8px;">
        <button class="btn btn-remote" id="btnSaveToken">🔐 Lưu kết nối</button>
        <button class="btn btn-secondary" id="btnPullRemote">🔄 Kéo mới nhất</button>
      </div>
    </div>

    <div class="section-label">
      <span>📡 Hàng đợi Lệnh Giao Việc Từ Xa</span>
      ${state.remoteCommands.length ? `<button class="btn-link-danger" id="btnCopyAllRemote" style="border:none;background:none;color:var(--accent-primary);font-weight:700;cursor:pointer;font-size:11px;">📋 Copy tất cả</button>` : ''}
    </div>
    <div>
      ${state.remoteCommands.length ? state.remoteCommands.map(c => `
        <div class="remote-cmd-item">
          <div class="remote-cmd-top">
            <span>@${escapeHtml(c.agentId)}</span>
            <span class="sync-pill ${c.syncedToGitHub ? '' : 'local'}">${c.syncedToGitHub ? '☁️ Đã lên GitHub' : '💾 Lưu máy này'}</span>
          </div>
          <div style="color:var(--text-muted); line-height:1.4;">${escapeHtml(c.task)}</div>
          <div style="font-size:10px; color:var(--text-faint); margin-top:3px;">🕒 ${escapeHtml(c.time)}</div>
        </div>
      `).join('') : `<div class="duty-text" style="text-align:center;">Chưa có lệnh từ xa nào. Chọn một nhân vật bên sơ đồ rồi bấm <strong>☁️ Gửi từ xa</strong> để giao việc mọi lúc mọi nơi!</div>`}
    </div>
  `;

  document.getElementById('btnSaveToken').addEventListener('click', () => {
    const val = document.getElementById('ghTokenInput').value.trim();
    state.githubToken = val;
    localStorage.setItem('kul_gh_token', val);
    renderRemoteHubTab();
    showToast(val ? '🔐 Đã lưu kết nối GitHub 2 chiều trên trình duyệt này!' : 'Đã xóa GitHub Token cục bộ.');
  });

  document.getElementById('btnPullRemote').addEventListener('click', () => loadOfficeData(true));

  const copyAllBtn = document.getElementById('btnCopyAllRemote');
  if (copyAllBtn) {
    copyAllBtn.addEventListener('click', () => {
      const text = state.remoteCommands.map((c, i) => `${i + 1}. [@${c.agentId}] ${c.task}`).join('\n');
      copyToClipboard(`Thực hiện các lệnh giao việc từ xa sau:\n${text}`);
      showToast('📋 Đã copy toàn bộ hàng đợi lệnh từ xa!');
    });
  }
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
    showSimBanner('🔒 Chế độ Kobe 5 Bước: Thiết kế → Cổng 1 → BOQ → Cổng 2');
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
    showSimBanner('🤝 Đang họp Giao Ban tại War Room (8 trưởng bộ phận lần lượt báo cáo)');
    showToast('🤝 Các trưởng bộ phận đã vào Phòng Họp Trung Tâm!');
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
  if (state.simRunning) { stopSimulation(); return; }
  if (state.kobeMode) toggleKobeMode();
  if (state.meetingMode) toggleMeetingMode();

  state.simRunning = true;
  state.simIndex = 0;
  document.getElementById('btnSimulate').classList.add('running');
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
  document.getElementById('btnSimulate').classList.remove('running');
  document.getElementById('btnSimulateText').textContent = 'Mô phỏng 6 GĐ';
  renderAgents();
  renderAgentPanel();
}

// ================= HELPERS =================
function loadLocalPrefs() {
  try {
    if (localStorage.getItem('ai_office_theme') === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.getElementById('themeIcon').textContent = '☀️';
    }
    state.githubToken = localStorage.getItem('kul_gh_token') || '';
    const savedStatuses = JSON.parse(localStorage.getItem('ai_office_statuses') || '{}');
    AGENTS.forEach(a => { state.statuses[a.id] = savedStatuses[a.id] || 'idle'; });
  } catch {
    AGENTS.forEach(a => (state.statuses[a.id] = 'idle'));
  }
}

function saveLocalPrefs() {
  try {
    localStorage.setItem('ai_office_statuses', JSON.stringify(state.statuses));
    localStorage.setItem('kul_remote_cmds_local', JSON.stringify(state.remoteCommands.slice(0, 40)));
  } catch {}
}

function switchTab(tabName) {
  document.querySelectorAll('.panel-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabName));
  document.getElementById('tabDispatch').classList.toggle('active', tabName === 'dispatch');
  document.getElementById('tabFiles').classList.toggle('active', tabName === 'files');
  document.getElementById('tabRemote').classList.toggle('active', tabName === 'remote');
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
  const availW = viewport.clientWidth - 28;
  const availH = viewport.clientHeight - 20;
  const best = Math.min(1, Math.max(0.58, Math.min(availW / 1280, availH / 780)));
  applyZoom(best);
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3400);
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

function decodeBase64Utf8(b64) {
  const bin = atob(b64.replace(/\n/g, ''));
  const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
  return new TextDecoder('utf-8').decode(bytes);
}

function encodeBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach(b => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

function formatNowVN() {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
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
  loadLocalPrefs();
  renderAgents();
  renderAgentPanel();
  renderRealFilesTab();
  renderRemoteHubTab();
  fitFloorplanToViewport();

  // Load real synced AI office data
  loadOfficeData(false);

  // Project dropdown switch
  document.getElementById('projectSelect').addEventListener('change', e => {
    stopSimulation();
    if (state.kobeMode) toggleKobeMode();
    state.selectedProjectId = e.target.value;
    applyRealDataVisuals();
    renderAgents();
    renderAgentPanel();
    renderRealFilesTab();
  });

  document.getElementById('btnSyncNow').addEventListener('click', () => loadOfficeData(true));
  document.getElementById('btnSimulate').addEventListener('click', startOrStopSimulation);
  document.getElementById('btnKobeMode').addEventListener('click', toggleKobeMode);
  document.getElementById('btnMeeting').addEventListener('click', toggleMeetingMode);

  document.getElementById('btnTheme').addEventListener('click', () => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    document.getElementById('themeIcon').textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('ai_office_theme', next);
  });

  document.getElementById('phasePills').addEventListener('click', e => {
    const btn = e.target.closest('.phase-pill');
    if (!btn) return;
    stopSimulation();
    if (state.kobeMode) toggleKobeMode();
    state.activePhase = btn.dataset.phase;
    updatePhasePills();
    renderAgents();
  });

  document.querySelectorAll('.panel-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  document.getElementById('btnZoomIn').addEventListener('click', () => applyZoom(state.zoom + 0.1));
  document.getElementById('btnZoomOut').addEventListener('click', () => applyZoom(state.zoom - 0.1));
  document.getElementById('btnZoomReset').addEventListener('click', fitFloorplanToViewport);
  window.addEventListener('resize', fitFloorplanToViewport);
}

document.addEventListener('DOMContentLoaded', init);
