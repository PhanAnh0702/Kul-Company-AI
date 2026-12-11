/* =========================================================================
   KUL COMPANY AI — ISOMETRIC 3D CHIBI VIRTUAL OFFICE & REMOTE SYNC
   18 Full-Body Isometric Chibi Characters + Real Project Data + Walk-in Tour
   ========================================================================= */

const GITHUB_REPO = 'PhanAnh0702/Kul-Company-AI';
const DATA_FILE_PATH = 'office-data.json';

// Exact chair coordinates (x%, y%) mapped onto the wide unified-room studio (office-diorama.jpg)
const AGENTS = [
  // 1. PHÒNG BAN LÃNH ĐẠO & KOBE (Upper-Left — 2 Oak Executive Desks)
  {
    id: 'giam-doc-du-an',
    shortName: 'Giám đốc Dự án',
    fullName: 'Giám đốc Dự án (PM)',
    dept: '01 · Ban Lãnh Đạo & Kobe',
    phases: [1, 2, 3, 4, 5, 6],
    color: '#B45309',
    spark: '⭐',
    x: 35.8,
    y: 28.0,
    meetingSeat: { x: 49.5, y: 45.8, bubble: 'Chốt tiến độ 6 dự án & các Cổng!' },
    avatar: { skin: '#FCD5B5', hair: '#1E293B', hairStyle: 'slick', shirt: '#1E3A8A', pants: '#0F172A', accent: '#F59E0B', tie: true, glasses: 'rect', hat: 'none' },
    duty: 'Tổng điều phối toàn trình 6 giai đoạn dự án Design & Build, kiểm soát tiến độ – chi phí – rủi ro và chốt chuyển giai đoạn.',
    templates: [
      'Tổng hợp tiến độ toàn bộ các dự án đang chạy (DV-69, HG12A-49, Mẫu 3 Phân khúc) và nêu các điểm cần chốt hôm nay.',
      'Đánh giá rủi ro tiến độ – chi phí và lập kế hoạch hành động tuần này.'
    ]
  },
  {
    id: 'kobe',
    shortName: 'Trợ lý Kobe',
    fullName: 'Trợ lý Kobe — Điều phối TK & BOQ',
    dept: '01 · Ban Lãnh Đạo & Kobe',
    zone: 'pm',
    phases: [2],
    kobeStep: 0,
    color: '#7C3AED',
    spark: '🎯',
    x: 30.0,
    y: 35.5,
    meetingSeat: { x: 47.0, y: 49.5, bubble: 'Đã đồng bộ 6 dự án & 4 Cổng APPROVED!' },
    avatar: { skin: '#FFE0C4', hair: '#312E81', hairStyle: 'spiky', shirt: '#7C3AED', pants: '#1E1B4B', accent: '#DDD6FE', tie: false, glasses: 'none', hat: 'headset' },
    duty: 'Điều phối trưởng quy trình Thiết kế & Nội nghiệp 5 bước: chuẩn hóa Brief → Ý tưởng → Triển khai → Cổng 1 → BOQ → Cổng 2.',
    templates: [
      'Kobe ơi, chuẩn hóa Brief đầu vào và chạy quy trình 5 bước (Thiết kế → Cổng 1 → BOQ → Cổng 2) cho dự án mới.',
      'Tổng hợp tình trạng Cổng 1 & Cổng 2 của dự án đang chọn.'
    ]
  },

  // 2. PHÒNG SALE & PHÁP LÝ (Mid-Left — Unified 1 Room with 3 Desks + Client Lounge)
  {
    id: 'khao-sat-phap-ly',
    shortName: 'Khảo sát GPXD',
    fullName: 'Kỹ sư Khảo sát & Pháp lý GPXD',
    dept: '02 · Phòng Sale & Pháp Lý',
    phases: [1, 6],
    color: '#0284C7',
    spark: '📐',
    x: 22.4,
    y: 44.5,
    avatar: { skin: '#F5C6A5', hair: '#334155', hairStyle: 'neat', shirt: '#0284C7', pants: '#1E293B', accent: '#BAE6FD', tie: false, glasses: 'rect', hat: 'none' },
    duty: 'Lập checklist & biên bản khảo sát hiện trạng khu đất/nhà liền kề, kiểm tra chỉ giới xây dựng, mật độ, tầng cao, hồ sơ GPXD & Hoàn công.',
    templates: [
      'Lập biên bản khảo sát hiện trạng khu đất và hiện trạng nứt/lún nhà liền kề.',
      'Kiểm tra chỉ giới xây dựng, khoảng lùi và danh mục hồ sơ xin GPXD.'
    ]
  },
  {
    id: 'kinh-doanh-tu-van',
    shortName: 'Kinh doanh',
    fullName: 'Trưởng nhóm Kinh doanh & Tư vấn',
    dept: '02 · Phòng Sale & Pháp Lý',
    phases: [1, 3],
    color: '#0EA5E9',
    spark: '💬',
    x: 28.4,
    y: 50.0,
    meetingSeat: { x: 51.0, y: 55.2, bubble: 'Cập nhật nhu cầu & ngân sách CĐT!' },
    avatar: { skin: '#FFE0C4', hair: '#7C2D12', hairStyle: 'wavy', shirt: '#0EA5E9', pants: '#0C4A6E', accent: '#E0F2FE', tie: false, glasses: 'none', hat: 'none' },
    duty: 'Tiếp nhận nhu cầu chủ nhà, lập phiếu tư vấn công năng, tính khái toán suất đầu tư sơ bộ theo m² (phần thô / trọn gói).',
    templates: [
      'Lập phiếu tư vấn nhu cầu và khái toán suất đầu tư m² (3 phân khúc) cho khách hàng mới.',
      'Soạn kịch bản tư vấn trình bày báo giá 3 phân khúc BĐHP cho chủ nhà.'
    ]
  },
  {
    id: 'hop-dong-phap-che',
    shortName: 'Hợp đồng',
    fullName: 'Chuyên viên Hợp đồng & Pháp chế',
    dept: '02 · Phòng Sale & Pháp Lý',
    phases: [3, 6],
    color: '#D97706',
    spark: '⚖️',
    x: 16.5,
    y: 54.8,
    avatar: { skin: '#FFE2C8', hair: '#1E293B', hairStyle: 'bun', shirt: '#334155', pants: '#0F172A', accent: '#F59E0B', tie: true, glasses: 'rect', hat: 'none' },
    duty: 'Soạn thảo & rà soát Hợp đồng Thiết kế, Hợp đồng Thi công (Phần thô / Trọn gói), Hợp đồng Khoán tổ đội và Phụ lục phát sinh (VO).',
    templates: [
      'Rà soát điều khoản pháp lý và hoàn thiện mẫu Hợp đồng Giao khoán Tổ đội chuẩn BĐHP.',
      'Soạn dự thảo Hợp đồng Thi công Trọn gói kèm lịch thanh toán theo mốc nghiệm thu.'
    ]
  },

  // 3. PHÒNG THIẾT KẾ LỚN (Upper-Right — ALL 5 Design Positions Unified in 1 Open Studio!)
  {
    id: 'thiet-ke-y-tuong',
    shortName: 'KTS Ý tưởng',
    fullName: 'KTS Ý tưởng Mặt bằng Công năng',
    dept: '03 · Phòng Thiết Kế (Bước 1)',
    phases: [2],
    kobeStep: 1,
    color: '#EC4899',
    spark: '✏️',
    x: 58.6,
    y: 27.2,
    avatar: { skin: '#FFE2C8', hair: '#4C1D95', hairStyle: 'beret', shirt: '#8B5CF6', pants: '#3B0764', accent: '#F3E8FF', tie: false, glasses: 'round', hat: 'beret' },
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
    dept: '03 · Phòng Thiết Kế (Bước 2)',
    phases: [2, 5],
    kobeStep: 2,
    color: '#8B5CF6',
    spark: '📏',
    x: 65.2,
    y: 20.5,
    avatar: { skin: '#FCD5B5', hair: '#1E293B', hairStyle: 'neat', shirt: '#6D28D9', pants: '#1E1B4B', accent: '#EDE9FE', tie: false, glasses: 'rect', hat: 'none' },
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
    dept: '03 · Phòng Thiết Kế',
    phases: [1, 2],
    color: '#4F46E5',
    spark: '⚡',
    x: 72.2,
    y: 27.2,
    avatar: { skin: '#F5C6A5', hair: '#0F172A', hairStyle: 'spiky', shirt: '#4F46E5', pants: '#1E293B', accent: '#C7D2FE', tie: false, glasses: 'rect', hat: 'none' },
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
    dept: '03 · Phòng Thiết Kế',
    phases: [2],
    color: '#A855F7',
    spark: '🎨',
    x: 80.2,
    y: 35.0,
    avatar: { skin: '#FFE4CE', hair: '#92400E', hairStyle: 'bun', shirt: '#A855F7', pants: '#3B0764', accent: '#FCE7F3', tie: false, glasses: 'round', hat: 'none' },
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
    dept: '03 · Phòng Thiết Kế · Stage-Gate 1',
    phases: [2],
    kobeStep: 3,
    isGate: true,
    gateLabel: 'G1',
    color: '#D97706',
    spark: '🛡️',
    x: 88.2,
    y: 42.8,
    meetingSeat: { x: 54.0, y: 47.8, bubble: 'Cổng 1 DV-69 đã APPROVED chuẩn kỹ thuật!' },
    avatar: { skin: '#FCD5B5', hair: '#334155', hairStyle: 'slick', shirt: '#B45309', pants: '#1E293B', accent: '#FEF3C7', tie: true, glasses: 'round', hat: 'none' },
    duty: 'Kiểm soát độc lập hồ sơ bản vẽ. Chỉ cấp phê duyệt APPROVED khi đạt chuẩn kỹ thuật, không xung đột bộ môn và đủ dữ liệu cho Nội nghiệp.',
    templates: [
      'Kiểm soát độc lập hồ sơ bản vẽ theo checklist Cổng 1 và ra biên bản APPROVED / REJECTED.',
      'Đối chiếu xung đột giữa mặt bằng kiến trúc, kết cấu và hộp kỹ thuật MEP.'
    ]
  },

  // 4. PHÒNG NỘI NGHIỆP & DỰ TOÁN (Lower-Right — Unified 1 Room with Spacious 2×2 Desks!)
  {
    id: 'noi-nghiep-boc-khoi-luong',
    shortName: 'QS Bóc BOQ',
    fullName: 'KS Nội nghiệp / QS (Bước 4)',
    dept: '04 · Phòng Nội Nghiệp & Dự Toán',
    phases: [2],
    kobeStep: 4,
    color: '#059669',
    spark: '📊',
    x: 65.8,
    y: 72.5,
    avatar: { skin: '#FFE0C4', hair: '#1E293B', hairStyle: 'bob', shirt: '#10B981', pants: '#064E3B', accent: '#D1FAE5', tie: false, glasses: 'round', hat: 'none' },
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
    dept: '04 · Phòng Nội Nghiệp · Stage-Gate 2',
    phases: [2, 3],
    kobeStep: 5,
    isGate: true,
    gateLabel: 'G2',
    color: '#D97706',
    spark: '✅',
    x: 74.5,
    y: 65.0,
    meetingSeat: { x: 48.0, y: 53.5, bubble: 'Cổng 2: Đã duyệt BOQ HG12A-49 & V3!' },
    avatar: { skin: '#F5C6A5', hair: '#1E293B', hairStyle: 'slick', shirt: '#047857', pants: '#0F172A', accent: '#FEF3C7', tie: true, glasses: 'rect', hat: 'none' },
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
    dept: '04 · Phòng Nội Nghiệp & Dự Toán',
    phases: [3],
    color: '#10B981',
    spark: '💰',
    x: 72.2,
    y: 79.2,
    meetingSeat: { x: 55.8, y: 51.8, bubble: 'Xong bộ Báo giá 3 Phân khúc V3 BĐHP!' },
    avatar: { skin: '#FFE0C4', hair: '#3F2E21', hairStyle: 'wavy', shirt: '#059669', pants: '#064E3B', accent: '#A7F3D0', tie: false, glasses: 'none', hat: 'none' },
    duty: 'Áp đơn giá vật tư, nhân công, ca máy vào BOQ đã duyệt để lập Giá vốn nội bộ, Báo giá gửi Chủ nhà (3 phân khúc) và tối ưu chi phí (VE).',
    templates: [
      'Áp đơn giá lập giá vốn nội bộ và báo giá 3 phân khúc chuẩn BĐHP cho dự án đang chọn.',
      'Đề xuất phương án tối ưu chi phí (Value Engineering) cho chủ đầu tư.'
    ]
  },
  {
    id: 'vat-tu-cung-ung',
    shortName: 'Vật tư NCC',
    fullName: 'Trưởng phòng Vật tư & Cung ứng',
    dept: '04 · Phòng Nội Nghiệp & Cung Ứng',
    phases: [4, 5],
    color: '#EA580C',
    spark: '📦',
    x: 80.8,
    y: 71.0,
    avatar: { skin: '#F5C6A5', hair: '#451A03', hairStyle: 'neat', shirt: '#D97706', pants: '#451A03', accent: '#FEF3C7', tie: false, glasses: 'none', hat: 'none' },
    duty: 'Lập kế hoạch cấp vật tư theo tiến độ thi công, lập phiếu trình mẫu (Material Submittal), so sánh 3 nhà cung cấp và kiểm soát hao hụt.',
    templates: [
      'Lập kế hoạch đặt hàng vật tư theo tiến độ thi công và phiếu trình mẫu gửi chủ nhà.',
      'Lập bảng so sánh 3 nhà cung cấp thép, bê tông, gạch ốp lát và thiết bị vệ sinh.'
    ]
  },

  // 5. PHÒNG CÔNG TRƯỜNG · QA/QC · HSE & BẢO HÀNH (Bottom-Center — 4 Spacious Desks + Hard-Hat Shelf + Coffee Bar)
  {
    id: 'giam-sat-qa-qc',
    shortName: 'QA/QC',
    fullName: 'Trưởng bộ phận Giám sát QA/QC',
    dept: '05 · Phòng Công Trường & Hậu Mãi',
    phases: [5, 6],
    color: '#2563EB',
    spark: '🔍',
    x: 40.0,
    y: 72.0,
    meetingSeat: { x: 54.0, y: 54.5, bubble: 'Checklist Hold Points & Punch-list sẵn sàng!' },
    avatar: { skin: '#FCD5B5', hair: '#1E293B', hairStyle: 'neat', shirt: '#2563EB', pants: '#0F172A', accent: '#BFDBFE', vest: true, glasses: 'rect', hat: 'helmet-blue' },
    duty: 'Kiểm soát chất lượng độc lập: nghiệm thu vật liệu đầu vào, các Hold Points (thép, cốp pha, bê tông, chống thấm, thử áp MEP) và Punch-list.',
    templates: [
      'Lập bảng checklist nghiệm thu Hold Points cho kết cấu, chống thấm và thử áp MEP.',
      'Lập mẫu bảng Punch-list kiểm tra lỗi hoàn thiện trước bàn giao.'
    ]
  },
  {
    id: 'thanh-quyet-toan-bao-hanh',
    shortName: 'Quyết toán BH',
    fullName: 'Chuyên viên Quyết toán & Bảo hành',
    dept: '05 · Phòng Công Trường & Hậu Mãi',
    phases: [6],
    color: '#0D9488',
    spark: '📑',
    x: 34.5,
    y: 78.0,
    avatar: { skin: '#FFE0C4', hair: '#581C87', hairStyle: 'bob', shirt: '#0D9488', pants: '#134E4A', accent: '#CCFBF1', tie: false, glasses: 'round', hat: 'none' },
    duty: 'Lập hồ sơ thanh toán theo giai đoạn, tổng hợp quyết toán khối lượng thực tế + VO, Hồ sơ Hoàn công, Sổ tay Vận hành & Bảo hành.',
    templates: [
      'Lập bộ hồ sơ quyết toán công trình, tổng hợp khối lượng phát sinh (VO) và biên bản bàn giao.',
      'Soạn Sổ tay Vận hành, Bảo trì và Phiếu Bảo hành cho chủ nhà.'
    ]
  },
  {
    id: 'chi-huy-truong-thi-cong',
    shortName: 'Chỉ huy trưởng',
    fullName: 'Chỉ huy trưởng Công trường',
    dept: '05 · Phòng Công Trường & Hậu Mãi',
    phases: [4, 5],
    color: '#F97316',
    spark: '🏗️',
    x: 48.5,
    y: 78.5,
    meetingSeat: { x: 52.0, y: 45.8, bubble: 'Sẵn sàng biện pháp & tiến độ thi công!' },
    avatar: { skin: '#EAB68B', hair: '#1E293B', hairStyle: 'neat', shirt: '#EA580C', pants: '#1E293B', accent: '#FEF08A', vest: true, glasses: 'none', hat: 'helmet-yellow' },
    duty: 'Lập Biện pháp Thi công chi tiết, Tiến độ tổng & tuần/tháng, tổ chức mặt bằng công trường, điều phối tổ đội và viết Nhật ký Công trình.',
    templates: [
      'Lập Biện pháp Thi công tổng thể, sơ đồ mặt bằng và tiến độ thi công chi tiết.',
      'Lập kế hoạch tuần và mẫu Nhật ký Công trình cho tổ đội thi công.'
    ]
  },
  {
    id: 'an-toan-hse',
    shortName: 'An toàn HSE',
    fullName: 'Chuyên viên An toàn Lao động HSE',
    dept: '05 · Phòng Công Trường & Hậu Mãi',
    phases: [4, 5],
    color: '#DC2626',
    spark: '🦺',
    x: 42.0,
    y: 85.8,
    avatar: { skin: '#F5C6A5', hair: '#1E293B', hairStyle: 'neat', shirt: '#16A34A', pants: '#1E293B', accent: '#FEF08A', vest: true, glasses: 'none', hat: 'helmet-white-hse' },
    duty: 'Lập kế hoạch An toàn Lao động, PCCC công trường, bao che chống rơi vãi, an toàn giàn giáo/điện thi công và kiểm soát rung chấn nhà liền kề.',
    templates: [
      'Lập kế hoạch An toàn Lao động, PCCC, bao che và giám sát lún nứt nhà liền kề.',
      'Lập checklist kiểm tra an toàn giàn giáo & tủ điện công trường hàng tuần.'
    ]
  }
];

// Walk-in guided isometric room tour stops
const WALKIN_STOPS = [
  { label: '01 · Ban Lãnh Đạo & Trợ lý Kobe', panX: 220, panY: 165, zoom: 1.48, agentId: 'kobe' },
  { label: '02 · Phòng Sale & Pháp Lý (3 vị trí)', panX: 310, panY: 20, zoom: 1.48, agentId: 'kinh-doanh-tu-van' },
  { label: '03 · Phòng Thiết Kế Lớn (Team Design · Cổng 1)', panX: -220, panY: 160, zoom: 1.42, agentId: 'truong-phong-thiet-ke' },
  { label: 'War Room · Phòng Họp Kính Trung Tâm', panX: -10, panY: 5, zoom: 1.54, agentId: 'giam-doc-du-an' },
  { label: '04 · Phòng Nội Nghiệp & Dự Toán (Cổng 2)', panX: -260, panY: -175, zoom: 1.48, agentId: 'truong-phong-noi-nghiep' },
  { label: '05 · Phòng Công Trường · QA/QC · HSE & Bảo Hành', panX: 90, panY: -200, zoom: 1.48, agentId: 'chi-huy-truong-thi-cong' }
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
    color: '#38BDF8'
  },
  {
    phase: 2,
    title: 'GĐ 2A: Kobe điều phối Design Studio (Bước 1–2)',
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
    color: '#A855F7'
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
    color: '#F59E0B'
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
    color: '#FB923C'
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
    color: '#2DD4BF'
  }
];

// ================= FULL-BODY ISOMETRIC CHIBI SVG GENERATOR =================
function renderFullBodyChibiSVG(agent, isSpeaking = false) {
  const av = agent.avatar;

  let hairBack = '';
  if (av.hairStyle === 'wavy') {
    hairBack = `<path d="M16 24 C13 36, 17 41, 21 41 L43 41 C47 41, 51 36, 48 24 Z" fill="${av.hair}" />`;
  } else if (av.hairStyle === 'bob') {
    hairBack = `<path d="M17 22 C15 33, 18 37, 22 37 L42 37 C46 37, 49 33, 47 22 Z" fill="${av.hair}" />`;
  } else if (av.hairStyle === 'bun') {
    hairBack = `<circle cx="32" cy="6.5" r="5.5" fill="${av.hair}" /><path d="M18 22 C16 31, 20 35, 24 35 L40 35 C44 35, 48 31, 46 22 Z" fill="${av.hair}" />`;
  }

  let hairFront = `<path d="M18 21 C19 11, 25 8, 32 8 C39 8, 45 11, 46 21 C42 16, 37 14.5, 32 15 C27 14.5, 22 16, 18 21 Z" fill="${av.hair}" />`;
  if (av.hairStyle === 'spiky') {
    hairFront = `<path d="M18 21 L21 9 L26 13 L31 6 L36 12 L42 8 L46 21 C41 16, 36 15, 32 16 C28 15, 22 16, 18 21 Z" fill="${av.hair}" />`;
  } else if (av.hairStyle === 'slick') {
    hairFront = `<path d="M18 20 C18 10, 26 7.5, 34 8 C42 8.5, 46 12, 46 20 C41 14.5, 34 13, 26 15 C22 16, 19.5 18, 18 20 Z" fill="${av.hair}" />`;
  }

  let hatSvg = '';
  if (av.hat === 'helmet-yellow') {
    hatSvg = `
      <path d="M16 18 C17 7, 24 4, 32 4 C40 4, 47 7, 48 18 Z" fill="#FACC15" stroke="#A16207" stroke-width="1.4" />
      <rect x="29.5" y="4.5" width="5" height="11" rx="2" fill="#FEF08A" />
      <rect x="13" y="16.5" width="38" height="3.8" rx="2" fill="#EAB308" stroke="#854D0E" stroke-width="1.1" />
    `;
  } else if (av.hat === 'helmet-blue') {
    hatSvg = `
      <path d="M16 18 C17 7, 24 4, 32 4 C40 4, 47 7, 48 18 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.4" />
      <rect x="29.5" y="4.5" width="5" height="11" rx="2" fill="#93C5FD" />
      <rect x="13" y="16.5" width="38" height="3.8" rx="2" fill="#2563EB" stroke="#1E3A8A" stroke-width="1.1" />
    `;
  } else if (av.hat === 'helmet-white-hse') {
    hatSvg = `
      <path d="M16 18 C17 7, 24 4, 32 4 C40 4, 47 7, 48 18 Z" fill="#F8FAFC" stroke="#64748B" stroke-width="1.4" />
      <path d="M32 8 V14 M29 11 H35" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round" />
      <rect x="13" y="16.5" width="38" height="3.8" rx="2" fill="#E2E8F0" stroke="#475569" stroke-width="1.1" />
    `;
  } else if (av.hat === 'beret') {
    hatSvg = `
      <ellipse cx="30" cy="10" rx="16" ry="6" transform="rotate(-10 30 10)" fill="#EC4899" stroke="#BE185D" stroke-width="1.2" />
      <path d="M29 4 L31 2" stroke="#BE185D" stroke-width="2" stroke-linecap="round" />
    `;
  } else if (av.hat === 'headset') {
    hatSvg = `
      <path d="M16 24 C16 9, 48 9, 48 24" fill="none" stroke="#0F172A" stroke-width="2.5" />
      <rect x="13.5" y="21" width="4.5" height="8" rx="2" fill="#8B5CF6" />
      <rect x="46" y="21" width="4.5" height="8" rx="2" fill="#8B5CF6" />
      <path d="M47 28 Q45 34 37 33" fill="none" stroke="#0F172A" stroke-width="1.6" stroke-linecap="round" />
      <circle cx="36.5" cy="33" r="1.8" fill="#F59E0B" />
    `;
  }

  let glassesSvg = '';
  if (av.glasses === 'round') {
    glassesSvg = `
      <circle cx="26.5" cy="24.5" r="3.9" fill="rgba(255,255,255,0.28)" stroke="#1E293B" stroke-width="1.3" />
      <circle cx="37.5" cy="24.5" r="3.9" fill="rgba(255,255,255,0.28)" stroke="#1E293B" stroke-width="1.3" />
      <line x1="30.4" y1="24.5" x2="33.6" y2="24.5" stroke="#1E293B" stroke-width="1.3" />
    `;
  } else if (av.glasses === 'rect') {
    glassesSvg = `
      <rect x="22" y="21.5" width="8.5" height="5.6" rx="2" fill="rgba(255,255,255,0.25)" stroke="#0F172A" stroke-width="1.3" />
      <rect x="33.5" y="21.5" width="8.5" height="5.6" rx="2" fill="rgba(255,255,255,0.25)" stroke="#0F172A" stroke-width="1.3" />
      <line x1="30.5" y1="24" x2="33.5" y2="24" stroke="#0F172A" stroke-width="1.3" />
    `;
  }

  const tieSvg = av.tie ? `<polygon points="32,40 29.8,44 32,52 34.2,44" fill="${av.accent}" />` : '';
  const vestSvg = av.vest
    ? `<rect x="22" y="43" width="20" height="2.8" fill="#FEF08A" /><rect x="23" y="48.5" width="18" height="2.4" fill="#FEF08A" />`
    : '';
  const mouthSvg = isSpeaking
    ? `<ellipse cx="32" cy="31.5" rx="3.2" ry="2.3" fill="#BE123C" /><path d="M29.6 31 Q32 33 34.4 31" fill="#FDA4AF" />`
    : `<path d="M28.8 30.8 Q32 33.8 35.2 30.8" fill="none" stroke="#9A3412" stroke-width="1.6" stroke-linecap="round" />`;

  return `
    <svg class="chibi-svg" viewBox="0 0 64 70" xmlns="http://www.w3.org/2000/svg">
      <!-- Ergonomic Office Chair Backrest & Seat Base (Seated at Desk Look!) -->
      <ellipse cx="32" cy="64.5" rx="16.5" ry="4" fill="rgba(15,23,42,0.22)" />
      <rect x="16" y="34" width="32" height="22" rx="9" fill="#E2E8F0" stroke="#64748B" stroke-width="1.3" />
      <rect x="14.5" y="48" width="35" height="9" rx="4.5" fill="#CBD5E1" stroke="#64748B" stroke-width="1.2" />
      <!-- Chair Swivel Post -->
      <rect x="30" y="57" width="4" height="6" rx="1.5" fill="#475569" />
      <!-- Back Hair -->
      ${hairBack}
      <!-- Seated Chibi Torso -->
      <path d="M19 52 C19 42, 23 37.5, 32 37.5 C41 37.5, 45 42, 45 52 Z" fill="${av.shirt}" stroke="#0F172A" stroke-width="1.35" stroke-linejoin="round" />
      <path d="M26 38 L32 43 L38 38" fill="none" stroke="${av.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      ${tieSvg}
      ${vestSvg}
      <!-- Seated Bent Knees / Lap & Cute Shoes Tucked Forward -->
      <rect x="20" y="51" width="24" height="7" rx="3.5" fill="${av.pants || '#1E293B'}" stroke="#0F172A" stroke-width="1.2" />
      <ellipse cx="24.5" cy="60.5" rx="4.2" ry="2.4" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.2" />
      <ellipse cx="39.5" cy="60.5" rx="4.2" ry="2.4" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.2" />
      <!-- Animated Typing Hands Resting Forward Toward Desk -->
      <g class="chibi-hands">
        <circle cx="22" cy="49.5" r="3.6" fill="${av.skin}" stroke="#0F172A" stroke-width="1.15" />
        <circle cx="42" cy="49.5" r="3.6" fill="${av.skin}" stroke="#0F172A" stroke-width="1.15" />
      </g>
      <!-- Ears -->
      <circle cx="17.5" cy="25" r="3" fill="${av.skin}" stroke="#0F172A" stroke-width="1.1" />
      <circle cx="46.5" cy="25" r="3" fill="${av.skin}" stroke="#0F172A" stroke-width="1.1" />
      <!-- Big Cute Chibi Head -->
      <circle cx="32" cy="23" r="14.5" fill="${av.skin}" stroke="#0F172A" stroke-width="1.5" />
      <!-- Rosy Cheeks -->
      <ellipse cx="22.5" cy="28" rx="2.6" ry="1.5" fill="#FB7185" opacity="0.48" />
      <ellipse cx="41.5" cy="28" rx="2.6" ry="1.5" fill="#FB7185" opacity="0.48" />
      <!-- Blinking Eyes -->
      <g class="chibi-eyes">
        <circle cx="26.5" cy="24" r="2.2" fill="#0F172A" />
        <circle cx="27.3" cy="23.2" r="0.85" fill="#FFFFFF" />
        <circle cx="37.5" cy="24" r="2.2" fill="#0F172A" />
        <circle cx="38.3" cy="23.2" r="0.85" fill="#FFFFFF" />
      </g>
      ${glassesSvg}
      ${mouthSvg}
      ${hairFront}
      ${hatSvg}
    </svg>
  `;
}

// ================= STATE =================
const state = {
  selectedAgentId: 'kobe',
  selectedProjectId: 'all',
  activePhase: 'all',
  showCallouts: true,
  drawerOpen: true,
  kobeMode: false,
  meetingMode: false,
  meetingSpeakerIndex: 0,
  meetingTimer: null,
  simRunning: false,
  simTimer: null,
  simIndex: 0,
  walkInRunning: false,
  walkInTimer: null,
  walkInIndex: 0,
  zoom: 1,
  panX: 0,
  panY: 0,
  statuses: {},
  bubbles: {},
  officeData: null,
  remoteSha: null,
  githubToken: '',
  remoteCommands: []
};

// ================= REAL DATA SYNC =================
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
        data = JSON.parse(decodeBase64Utf8(meta.content));
      }
    }
    if (!data) {
      const res = await fetch(`./${DATA_FILE_PATH}?t=${Date.now()}`);
      if (res.ok) data = await res.json();
    }

    if (data) {
      state.officeData = data;
      const localPending = JSON.parse(localStorage.getItem('kul_remote_cmds_local') || '[]');
      const serverCmds = Array.isArray(data.remoteCommands) ? data.remoteCommands : [];
      const mergedMap = new Map();
      [...serverCmds, ...localPending].forEach(c => mergedMap.set(c.id, c));
      state.remoteCommands = Array.from(mergedMap.values()).sort((a, b) => (b.ts || 0) - (a.ts || 0));

      populateProjectSelector();
      applyRealDataVisuals();
      renderAgents();
      renderFloatingCallouts();
      renderAgentPanel();
      renderRealFilesTab();
      renderRemoteHubTab();

      if (fromGitHubApi) {
        showToast(`☁️ Đã đồng bộ dữ liệu mới nhất (${data.summary.totalProjects} dự án · ${data.summary.totalFiles} hồ sơ)!`);
      }
    }
  } catch (err) {
    console.warn('Sync warning:', err);
    document.getElementById('syncBadgeText').textContent = 'Offline';
  } finally {
    if (spin) spin.classList.remove('spinning');
  }
}

function applyRealDataVisuals() {
  const d = state.officeData;
  if (!d) return;

  if (d.company) document.getElementById('companyTitle').textContent = d.company;
  const s = d.summary || {};
  document.getElementById('syncBadgeText').textContent = `☁️ ${s.totalProjects || 0} dự án · ${s.totalFiles || 0} hồ sơ`;
  document.getElementById('drawerFileBadge').textContent = s.totalFiles || 0;
  document.getElementById('tabFilesCount').textContent = s.totalFiles || 0;
  document.getElementById('remoteQueueCount').textContent = state.remoteCommands.length;

  const gateContainer = document.getElementById('projectGatePills');
  if (state.selectedProjectId === 'all') {
    gateContainer.innerHTML = `<span class="gate-mini approved">✔ ${s.approvedGates || 0} Cổng APPROVED</span>`;
  } else {
    const proj = (d.projects || []).find(p => p.id === state.selectedProjectId);
    if (proj) {
      gateContainer.innerHTML = `
        <span class="gate-mini ${proj.gate1.toLowerCase()}">G1: ${proj.gate1}</span>
        <span class="gate-mini ${proj.gate2.toLowerCase()}">G2: ${proj.gate2}</span>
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

// ================= FLOATING REFERENCE-STYLE CALLOUT CARDS =================
function renderFloatingCallouts() {
  const layer = document.getElementById('calloutsLayer');
  layer.classList.toggle('hidden-callouts', !state.showCallouts || state.simRunning || state.meetingMode || state.kobeMode);
  const d = state.officeData;
  if (!d || !Array.isArray(d.projects)) {
    layer.innerHTML = '';
    return;
  }

  const pDv69 = d.projects.find(p => p.id === 'dv-69');
  const pHg = d.projects.find(p => p.id === 'hg12a-49-vinhomes');
  const pMau = d.projects.find(p => p.id === 'mau-bao-gia-3-phan-khuc');

  const cards = [];
  if (pDv69) {
    cards.push({
      projectId: pDv69.id,
      agentId: 'truong-phong-thiet-ke',
      theme: 'emerald',
      ico: '✔',
      title: `Cổng 1 · DV-69: ${pDv69.gate1}`,
      sub: `${pDv69.fileCount} bản vẽ PA1 & Tối ưu`,
      x: 86.5,
      y: 23.0
    });
  }
  if (pHg) {
    cards.push({
      projectId: pHg.id,
      agentId: 'truong-phong-noi-nghiep',
      theme: 'amber',
      ico: '🔒',
      title: `Cổng 2 · HG12A-49: ${pHg.gate2}`,
      sub: `Đã chốt BOQ & Gộp báo giá`,
      x: 86.5,
      y: 86.5
    });
  }
  if (pMau) {
    cards.push({
      projectId: pMau.id,
      agentId: 'du-toan-bao-gia',
      theme: 'violet',
      ico: '💰',
      title: `Báo giá 3 Phân khúc V3 BĐHP`,
      sub: `${pMau.fileCount} hồ sơ chuẩn đồng bộ`,
      x: 14.5,
      y: 23.0
    });
  }

  layer.innerHTML = cards.map((c, i) => `
    <div class="iso-callout ${c.theme}" style="left:${c.x}%; top:${c.y}%; animation-delay:${i * 0.9}s" data-proj="${c.projectId}" data-agent="${c.agentId}">
      <span class="callout-ico">${c.ico}</span>
      <div>
        <div>${escapeHtml(c.title)}</div>
        <span class="callout-sub">${escapeHtml(c.sub)}</span>
      </div>
    </div>
  `).join('');

  layer.querySelectorAll('.iso-callout').forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();
      state.selectedProjectId = el.dataset.proj;
      state.selectedAgentId = el.dataset.agent;
      document.getElementById('projectSelect').value = state.selectedProjectId;
      applyRealDataVisuals();
      renderAgents();
      renderAgentPanel();
      renderRealFilesTab();
      openDrawer(true);
      switchTab('files');
    });
  });
}

// ================= RENDER 18 FULL-BODY CHIBI CHARACTERS =================
function renderAgents() {
  const layer = document.getElementById('agentsLayer');
  layer.innerHTML = '';

  const meetingSpeakers = AGENTS.filter(a => a.meetingSeat);
  const activeSpeaker = state.meetingMode && meetingSpeakers.length
    ? meetingSpeakers[state.meetingSpeakerIndex % meetingSpeakers.length]
    : null;

  AGENTS.forEach((agent, idx) => {
    const node = document.createElement('div');
    node.className = 'chibi-agent';
    node.dataset.id = agent.id;
    node.style.setProperty('--agent-color', agent.color);
    node.style.setProperty('--anim-delay', `${(idx * 0.29) % 2.4}s`);

    const pos = getAgentPosition(agent);
    node.style.left = `${pos.x}%`;
    node.style.top = `${pos.y}%`;
    node.style.zIndex = Math.round(pos.y) + 10;

    const status = state.statuses[agent.id] || 'idle';
    const isSpeaking = Boolean(activeSpeaker && activeSpeaker.id === agent.id);
    const isBusy = status === 'busy' || isSpeaking;

    if (isBusy) node.classList.add('busy');
    if (state.selectedAgentId === agent.id) node.classList.add('selected');
    if (shouldDimAgent(agent)) node.classList.add('dimmed');
    if (state.kobeMode && agent.isGate) node.classList.add('gate-highlight');

    const bubbleText = state.bubbles[agent.id] || (isSpeaking ? agent.meetingSeat.bubble : '');
    const fileCount = getAgentRealFileCount(agent.id);

    node.innerHTML = `
      ${bubbleText ? `<div class="agent-bubble">${escapeHtml(bubbleText)}</div>` : ''}
      <div class="chibi-figure-wrap" title="${escapeHtml(agent.fullName)}">
        ${isBusy ? `<span class="work-spark">${agent.spark}</span>` : ''}
        ${renderFullBodyChibiSVG(agent, isSpeaking || Boolean(bubbleText))}
      </div>
      <div class="hud-name-pill">
        <span class="pill-dot"></span>
        <span>${escapeHtml(agent.shortName)}</span>
        ${agent.isGate ? `<span class="pill-gate">${agent.gateLabel}</span>` : ''}
        ${fileCount > 0 ? `<span class="pill-meta">· ${fileCount}</span>` : ''}
      </div>
    `;

    node.addEventListener('click', e => {
      e.stopPropagation();
      state.selectedAgentId = agent.id;
      renderAgents();
      renderAgentPanel();
      openDrawer(true);
      switchTab('dispatch');
    });

    layer.appendChild(node);
  });
}

function getAgentPosition(agent) {
  if (state.meetingMode && agent.meetingSeat) {
    return { x: agent.meetingSeat.x, y: agent.meetingSeat.y };
  }
  return { x: agent.x, y: agent.y };
}

function shouldDimAgent(agent) {
  if (state.kobeMode) return agent.kobeStep === undefined;
  if (state.activePhase !== 'all') return !agent.phases.includes(Number(state.activePhase));
  if (state.selectedProjectId !== 'all' && state.officeData) {
    const proj = (state.officeData.projects || []).find(p => p.id === state.selectedProjectId);
    if (proj && Array.isArray(proj.agents)) return !proj.agents.includes(agent.id);
  }
  return false;
}

function getAgentRealFileCount(agentId) {
  const d = state.officeData;
  if (!d) return 0;
  if (state.selectedProjectId === 'all') {
    return d.agentWork && d.agentWork[agentId] ? d.agentWork[agentId].fileCount : 0;
  }
  const proj = (d.projects || []).find(p => p.id === state.selectedProjectId);
  return proj ? (proj.files || []).filter(f => f.agentId === agentId).length : 0;
}

function getAgentRealFiles(agentId) {
  const d = state.officeData;
  if (!d) return [];
  if (state.selectedProjectId === 'all') {
    return d.agentWork && d.agentWork[agentId] ? d.agentWork[agentId].recentFiles : [];
  }
  const proj = (d.projects || []).find(p => p.id === state.selectedProjectId);
  return proj ? (proj.files || []).filter(f => f.agentId === agentId).slice(0, 6) : [];
}

// ================= ISOMETRIC WORKFLOW PATHS =================
function drawWorkflowLinks(links = [], color = '#38BDF8') {
  const svgLayer = document.getElementById('workflowLayer');
  svgLayer.innerHTML = '';

  links.forEach(([fromId, toId]) => {
    const a = AGENTS.find(item => item.id === fromId);
    const b = AGENTS.find(item => item.id === toId);
    if (!a || !b) return;
    const p1 = getAgentPosition(a);
    const p2 = getAgentPosition(b);
    const x1 = (p1.x / 100) * 1600;
    const y1 = (p1.y / 100) * 900;
    const x2 = (p2.x / 100) * 1600;
    const y2 = (p2.y / 100) * 900;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 - 42;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`);
    path.setAttribute('class', 'workflow-path');
    path.setAttribute('stroke', color);
    path.setAttribute('filter', 'url(#studioGlow)');
    svgLayer.appendChild(path);
  });
}

// ================= PAN, ZOOM & WALK-IN CAMERA TOUR =================
function updateStageTransform() {
  const stage = document.getElementById('isoStage');
  stage.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
  document.getElementById('zoomLevel').textContent = `${Math.round(state.zoom * 100)}%`;
}

function fitStageToScreen() {
  stopWalkIn();
  const vp = document.getElementById('isoViewport');
  const rightOffset = state.drawerOpen && window.innerWidth > 1000 ? 370 : 0;
  const availW = Math.max(320, vp.clientWidth - rightOffset - 24);
  const availH = Math.max(240, vp.clientHeight - 130);
  const best = Math.min(1.12, Math.max(0.55, Math.min(availW / 1280, availH / 720)));
  state.zoom = Number(best.toFixed(2));
  state.panX = 0;
  state.panY = 8;
  updateStageTransform();
}

function toggleWalkIn() {
  if (state.walkInRunning) {
    stopWalkIn();
    fitStageToScreen();
    return;
  }
  stopSimulation();
  if (state.meetingMode) toggleMeetingMode();

  state.walkInRunning = true;
  state.walkInIndex = 0;
  document.getElementById('btnWalkIn').classList.add('active');
  document.getElementById('btnWalkInText').textContent = 'Thoát Walk in';

  runWalkInStep();
  state.walkInTimer = setInterval(() => {
    state.walkInIndex = (state.walkInIndex + 1) % WALKIN_STOPS.length;
    runWalkInStep();
  }, 3600);
}

function runWalkInStep() {
  const stop = WALKIN_STOPS[state.walkInIndex];
  state.zoom = stop.zoom;
  state.panX = stop.panX;
  state.panY = stop.panY;
  state.selectedAgentId = stop.agentId;
  updateStageTransform();
  renderAgents();
  renderAgentPanel();
  showSimBanner(`🚶 Walk-in [${state.walkInIndex + 1}/${WALKIN_STOPS.length}]: ${stop.label}`);
}

function stopWalkIn() {
  if (!state.walkInRunning) return;
  clearInterval(state.walkInTimer);
  state.walkInTimer = null;
  state.walkInRunning = false;
  document.getElementById('btnWalkIn').classList.remove('active');
  document.getElementById('btnWalkInText').textContent = 'Walk in';
  hideSimBanner();
}

function setupDragPanAndWheel() {
  const vp = document.getElementById('isoViewport');
  const stage = document.getElementById('isoStage');
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let origX = 0;
  let origY = 0;

  vp.addEventListener('pointerdown', e => {
    if (e.target.closest('.chibi-agent') || e.target.closest('.iso-callout')) return;
    stopWalkIn();
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origX = state.panX;
    origY = state.panY;
    stage.classList.add('dragging');
  });

  window.addEventListener('pointermove', e => {
    if (!dragging) return;
    state.panX = origX + (e.clientX - startX);
    state.panY = origY + (e.clientY - startY);
    updateStageTransform();
  });

  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('dragging');
  });

  vp.addEventListener('wheel', e => {
    e.preventDefault();
    stopWalkIn();
    const delta = e.deltaY < 0 ? 0.08 : -0.08;
    state.zoom = Math.max(0.55, Math.min(2.0, Number((state.zoom + delta).toFixed(2))));
    updateStageTransform();
  }, { passive: false });
}

// ================= DRAWER TABS (DISPATCH / REAL FILES / REMOTE HUB) =================
function renderAgentPanel() {
  const agent = AGENTS.find(a => a.id === state.selectedAgentId) || AGENTS[0];
  const container = document.getElementById('agentCardContainer');
  const currentStatus = state.statuses[agent.id] || 'idle';
  const realFiles = getAgentRealFiles(agent.id);

  container.innerHTML = `
    <div class="agent-profile-header">
      <div class="profile-portrait" style="--agent-color: ${agent.color}">
        ${renderFullBodyChibiSVG(agent, currentStatus === 'busy')}
      </div>
      <div class="profile-meta">
        <h2>${escapeHtml(agent.fullName)}</h2>
        <div class="profile-dept">${escapeHtml(agent.dept)} · GĐ ${agent.phases.join(', ')}</div>
        <span class="code-badge">@${agent.id}</span>
      </div>
    </div>

    ${realFiles.length ? `
    <div class="profile-section">
      <div class="section-label"><span>📁 Hồ sơ thật đã bàn giao (${getAgentRealFileCount(agent.id)})</span></div>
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
        ${agent.templates.map((tpl, idx) => `<button class="template-chip" data-tpl-idx="${idx}">⚡ ${escapeHtml(tpl)}</button>`).join('')}
      </div>
    </div>

    <div class="profile-section">
      <div class="section-label">Giao việc cho ${escapeHtml(agent.shortName)}</div>
      <textarea id="taskInput" class="task-textarea" placeholder="Nhập yêu cầu...">${escapeHtml(agent.templates[0])}</textarea>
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
      else if (nextStatus === 'review') state.bubbles[agent.id] = 'Chờ duyệt Stage-Gate!';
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
    showToast(`📋 Đã copy lệnh giao việc cho ${agent.shortName}!`);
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

    showToast(res.synced
      ? `☁️ Đã đẩy lệnh giao việc cho ${agent.shortName} lên GitHub!`
      : `💾 Đã lưu vào hàng đợi từ xa (${res.reason}).`);
  });
}

function activateAgentTask(agent, taskText) {
  state.statuses[agent.id] = 'busy';
  state.bubbles[agent.id] = taskText.length > 32 ? taskText.slice(0, 32) + '…' : taskText;
  saveLocalPrefs();
  renderAgents();
  renderAgentPanel();
}

function renderRealFilesTab() {
  const container = document.getElementById('realFilesContainer');
  const d = state.officeData;
  if (!d || !Array.isArray(d.projects) || !d.projects.length) {
    container.innerHTML = `<div class="duty-text">Bấm <strong>🔄 Đồng bộ</strong> để tải dữ liệu thật từ GitHub.</div>`;
    return;
  }

  const list = state.selectedProjectId === 'all'
    ? d.projects
    : d.projects.filter(p => p.id === state.selectedProjectId);

  container.innerHTML = list.map(p => `
    <div class="project-card">
      <div class="project-card-title">📁 ${escapeHtml(p.name)}</div>
      <div class="project-card-sub">${escapeHtml(p.client)} · ${escapeHtml(p.updatedAt)}</div>
      <div style="display:flex; gap:5px; flex-wrap:wrap; margin:6px 0 8px;">
        <span class="gate-mini ${p.gate1.toLowerCase()}">Cổng 1: ${p.gate1}</span>
        <span class="gate-mini ${p.gate2.toLowerCase()}">Cổng 2: ${p.gate2}</span>
        <span class="gate-mini pending">${p.fileCount} file</span>
      </div>
      <div class="real-file-list">
        ${p.files.slice(0, 8).map(f => `
          <div class="file-row" title="${escapeHtml(f.name)}">
            <span class="ext-pill ext-${f.ext}">${escapeHtml(f.ext)}</span>
            <span class="file-name">${escapeHtml(f.name)}</span>
            <span class="file-time">${f.sizeKB}KB</span>
          </div>
        `).join('')}
        ${p.files.length > 8 ? `<div style="font-size:10.5px;color:#94a3b8;text-align:center;padding-top:3px;">+ còn ${p.files.length - 8} file khác</div>` : ''}
      </div>
    </div>
  `).join('');
}

function renderRemoteHubTab() {
  const container = document.getElementById('remoteHubContainer');
  const d = state.officeData;
  const s = (d && d.summary) || { totalProjects: 0, totalFiles: 0, approvedGates: 0 };
  const hasToken = Boolean(state.githubToken);

  container.innerHTML = `
    <div class="remote-kpi-grid">
      <div class="kpi-box"><div class="kpi-val">${s.totalProjects}</div><div class="kpi-lbl">Dự án thật</div></div>
      <div class="kpi-box"><div class="kpi-val">${s.totalFiles}</div><div class="kpi-lbl">Hồ sơ đồng bộ</div></div>
      <div class="kpi-box"><div class="kpi-val">${s.approvedGates}</div><div class="kpi-lbl">Cổng APPROVED</div></div>
      <div class="kpi-box"><div class="kpi-val">${state.remoteCommands.length}</div><div class="kpi-lbl">Lệnh từ xa</div></div>
    </div>

    <div class="remote-card">
      <div class="section-label">
        <span>☁️ Đồng bộ 2 chiều GitHub</span>
        <span class="sync-pill ${hasToken ? '' : 'local'}">${hasToken ? 'Đã nối 2 chiều' : 'Chỉ xem'}</span>
      </div>
      <div style="font-size:11.5px; color:#475569; line-height:1.45;">
        Kho: <strong>${GITHUB_REPO}</strong> · Sync: <strong>${d ? escapeHtml(d.syncedAt) : '—'}</strong><br/>
        Dán <em>GitHub Fine-Grained Token</em> (Contents: Read &amp; Write) để gửi lệnh từ điện thoại ghi thẳng vào GitHub:
      </div>
      <input id="ghTokenInput" type="password" class="remote-input" placeholder="github_pat_..." value="${escapeHtml(state.githubToken)}" />
      <div id="tokenTestStatus" style="font-size:11px; margin-top:6px; color:#334155; font-weight:600;">${state.lastSyncMsg ? escapeHtml(state.lastSyncMsg) : ''}</div>
      <div class="dispatch-actions" style="margin-top:8px;">
        <button class="btn btn-remote" id="btnSaveToken">🔐 Lưu &amp; Test</button>
        <button class="btn btn-secondary" id="btnPullRemote">🔄 Kéo mới nhất</button>
      </div>
    </div>

    <div class="section-label">
      <span>📡 Hàng đợi Lệnh Từ Xa</span>
      ${state.remoteCommands.length ? `<button id="btnCopyAllRemote" style="border:none;background:none;color:#38bdf8;font-weight:700;cursor:pointer;font-size:11px;">📋 Copy hết</button>` : ''}
    </div>
    <div>
      ${state.remoteCommands.length ? state.remoteCommands.map(c => `
        <div class="remote-cmd-item">
          <div class="remote-cmd-top">
            <span>@${escapeHtml(c.agentId)}</span>
            <span class="sync-pill ${c.syncedToGitHub ? '' : 'local'}">${c.syncedToGitHub ? '☁️ Đã lên GitHub' : '💾 Chưa lên GitHub'}</span>
          </div>
          <div style="color:#334155; line-height:1.4;">${escapeHtml(c.task)}</div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
            <span style="font-size:9.5px; color:#64748b;">🕒 ${escapeHtml(c.time)}</span>
            ${!c.syncedToGitHub ? `<button class="retry-push-btn" data-cmd-id="${escapeHtml(c.id)}" style="border:1px solid #059669;background:rgba(16,185,129,0.12);color:#047857;border-radius:6px;padding:3px 8px;font-size:10px;font-weight:700;cursor:pointer;">☁️ Đẩy lại lên GitHub</button>` : ''}
          </div>
        </div>
      `).join('') : `<div class="duty-text" style="text-align:center;">Chọn một nhân vật chibi trên văn phòng rồi bấm <strong>☁️ Gửi từ xa</strong> để giao việc mọi lúc mọi nơi!</div>`}
    </div>
  `;

  document.getElementById('btnSaveToken').addEventListener('click', async () => {
    const val = document.getElementById('ghTokenInput').value.trim();
    state.githubToken = val;
    localStorage.setItem('kul_gh_token', val);
    if (!val) {
      state.lastSyncMsg = 'Đã xóa Token trên thiết bị này.';
      renderRemoteHubTab();
      showToast('Đã xóa Token cục bộ.');
      return;
    }
    state.lastSyncMsg = '⏳ Đang kiểm tra kết nối GitHub...';
    renderRemoteHubTab();
    try {
      const r = await fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
        headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${val}` }
      });
      if (!r.ok) {
        state.lastSyncMsg = `❌ Token lỗi (HTTP ${r.status}) — hãy kiểm tra lại mã Token!`;
      } else {
        const info = await r.json();
        state.lastSyncMsg = info.permissions && info.permissions.push
          ? '✅ Kết nối 2 chiều OK! Bạn có thể bấm ☁️ Gửi từ xa ngay.'
          : '⚠️ Đã đọc được kho nhưng thiếu quyền Ghi (Contents: Read & Write).';
      }
    } catch (e) {
      state.lastSyncMsg = `❌ Lỗi mạng: ${e.message}`;
    }
    renderRemoteHubTab();
    showToast(state.lastSyncMsg);
  });

  container.querySelectorAll('.retry-push-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const cmd = state.remoteCommands.find(c => c.id === btn.dataset.cmdId);
      if (!cmd) return;
      btn.textContent = '⏳ Đang đẩy...';
      const res = await pushRemoteDataToGitHub(cmd);
      if (res.synced) {
        cmd.syncedToGitHub = true;
        saveLocalPrefs();
        state.lastSyncMsg = `✅ Đã đẩy lệnh @${cmd.agentId} lên GitHub thành công!`;
        showToast(state.lastSyncMsg);
      } else {
        state.lastSyncMsg = `❌ Đẩy thất bại: ${res.reason}`;
        showToast(state.lastSyncMsg);
      }
      renderRemoteHubTab();
    });
  });
  document.getElementById('btnPullRemote').addEventListener('click', () => loadOfficeData(true));
  const copyBtn = document.getElementById('btnCopyAllRemote');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const text = state.remoteCommands.map((c, i) => `${i + 1}. [@${c.agentId}] ${c.task}`).join('\n');
      copyToClipboard(`Thực hiện các lệnh giao việc từ xa sau:\n${text}`);
      showToast('📋 Đã copy toàn bộ hàng đợi lệnh từ xa!');
    });
  }
}

async function pushRemoteDataToGitHub(newCommand) {
  if (!state.githubToken || !state.officeData) {
    return { synced: false, reason: 'Chưa gắn GitHub Token ở tab ☁️ Từ xa' };
  }
  try {
    const getRes = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${DATA_FILE_PATH}?t=${Date.now()}`, {
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${state.githubToken}` }
    });
    if (!getRes.ok) throw new Error(`Đọc lỗi HTTP ${getRes.status}`);
    const latestMeta = await getRes.json();
    const latestData = JSON.parse(decodeBase64Utf8(latestMeta.content));
    const cmds = Array.isArray(latestData.remoteCommands) ? latestData.remoteCommands : [];
    const cmdToSave = { ...newCommand, syncedToGitHub: true };
    cmds.unshift(cmdToSave);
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
        sha: latestMeta.sha,
        branch: 'main'
      })
    });
    if (!putRes.ok) {
      let detail = `HTTP ${putRes.status}`;
      try { const errJson = await putRes.json(); if (errJson.message) detail += `: ${errJson.message}`; } catch {}
      throw new Error(detail);
    }
    const putData = await putRes.json();
    state.remoteSha = putData.content.sha;
    state.officeData = latestData;
    state.lastSyncMsg = `✅ Đã đẩy lệnh @${newCommand.agentId} lên GitHub lúc ${formatNowVN()}`;
    return { synced: true };
  } catch (err) {
    state.lastSyncMsg = `❌ Gửi từ xa lỗi: ${err.message}`;
    return { synced: false, reason: err.message };
  }
}

// ================= MODES =================
function toggleKobeMode() {
  stopSimulation();
  stopWalkIn();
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
    ], '#A855F7');
    showSimBanner('🔒 Kobe 5 Bước: Ý tưởng → Triển khai → Cổng 1 → BOQ → Cổng 2');
  } else {
    state.bubbles = {};
    drawWorkflowLinks([]);
    hideSimBanner();
  }
  renderFloatingCallouts();
  renderAgents();
}

function toggleMeetingMode() {
  stopSimulation();
  stopWalkIn();
  if (state.kobeMode) toggleKobeMode();

  state.meetingMode = !state.meetingMode;
  document.getElementById('btnMeeting').classList.toggle('active', state.meetingMode);
  document.getElementById('btnMeetingText').textContent = state.meetingMode ? 'Tan họp' : 'Họp';

  if (state.meetingMode) {
    state.meetingSpeakerIndex = 0;
    showSimBanner('🤝 Đang họp Giao Ban tại Phòng Họp Kính War Room (8 trưởng bộ phận)');
    showToast('🤝 Các trưởng bộ phận đã đi bộ vào Phòng Họp Kính!');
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
  renderFloatingCallouts();
  renderAgents();
}

function startOrStopSimulation() {
  if (state.simRunning) { stopSimulation(); return; }
  stopWalkIn();
  if (state.kobeMode) toggleKobeMode();
  if (state.meetingMode) toggleMeetingMode();

  state.simRunning = true;
  state.simIndex = 0;
  document.getElementById('btnSimulate').classList.add('running');
  document.getElementById('btnSimulateText').textContent = 'Dừng';
  renderFloatingCallouts();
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
  AGENTS.forEach(a => { state.statuses[a.id] = step.activeIds.includes(a.id) ? 'busy' : 'idle'; });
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
  document.getElementById('btnSimulateText').textContent = '6 GĐ';
  renderFloatingCallouts();
  renderAgents();
  renderAgentPanel();
}

// ================= DRAWER & HELPERS =================
function openDrawer(open) {
  state.drawerOpen = open;
  document.getElementById('controlDrawer').classList.toggle('open', open);
  document.getElementById('isoViewport').classList.toggle('drawer-open', open);
  document.querySelector('.world-shell').classList.toggle('drawer-open-mode', open);
  if (!state.walkInRunning) {
    setTimeout(fitStageToScreen, 120);
  }
}

function switchTab(tabName) {
  document.querySelectorAll('.drawer-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabName));
  document.getElementById('tabDispatch').classList.toggle('active', tabName === 'dispatch');
  document.getElementById('tabFiles').classList.toggle('active', tabName === 'files');
  document.getElementById('tabRemote').classList.toggle('active', tabName === 'remote');
}

function updatePhasePills() {
  document.querySelectorAll('.phase-chip').forEach(p => p.classList.toggle('active', p.dataset.phase === state.activePhase));
}

function buildPromptCommand(agent, taskText) {
  const projLabel = getSelectedProjectLabel();
  if (agent.id === 'kobe') return `Kobe ơi, cho dự án "${projLabel}": ${taskText}`;
  return `Gọi nhân sự @${agent.id} (${agent.fullName}) cho dự án "${projLabel}": ${taskText}`;
}

function getSelectedProjectLabel() {
  if (state.selectedProjectId === 'all' || !state.officeData) return 'Kul Company AI (BĐHP)';
  const p = (state.officeData.projects || []).find(item => item.id === state.selectedProjectId);
  return p ? p.name : state.selectedProjectId;
}

function showSimBanner(text) {
  const el = document.getElementById('simBanner');
  el.textContent = text;
  el.classList.remove('hidden');
}

function hideSimBanner() {
  document.getElementById('simBanner').classList.add('hidden');
}

function loadLocalPrefs() {
  try {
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

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 5200);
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
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ================= INIT =================
function init() {
  loadLocalPrefs();
  // Start with full-bleed 3D isometric diorama unobstructed; clicking any chibi or button slides open the drawer
  openDrawer(false);

  renderAgents();
  renderAgentPanel();
  renderRealFilesTab();
  renderRemoteHubTab();
  setupDragPanAndWheel();
  fitStageToScreen();
  loadOfficeData(false);

  document.getElementById('projectSelect').addEventListener('change', e => {
    stopSimulation();
    if (state.kobeMode) toggleKobeMode();
    state.selectedProjectId = e.target.value;
    applyRealDataVisuals();
    renderAgents();
    renderAgentPanel();
    renderRealFilesTab();
  });

  document.getElementById('btnToggleDrawer').addEventListener('click', () => openDrawer(!state.drawerOpen));
  document.getElementById('btnCloseDrawer').addEventListener('click', () => openDrawer(false));
  const handle = document.getElementById('mobileSheetHandle');
  if (handle) handle.addEventListener('click', () => openDrawer(false));

  document.getElementById('btnHomeFit').addEventListener('click', fitStageToScreen);
  document.getElementById('btnToggleCallouts').addEventListener('click', () => {
    state.showCallouts = !state.showCallouts;
    document.getElementById('btnToggleCallouts').classList.toggle('active', state.showCallouts);
    renderFloatingCallouts();
  });
  document.getElementById('btnToggleCallouts').classList.add('active');

  document.getElementById('btnMeeting').addEventListener('click', toggleMeetingMode);
  document.getElementById('btnKobeMode').addEventListener('click', toggleKobeMode);
  document.getElementById('btnSimulate').addEventListener('click', startOrStopSimulation);
  document.getElementById('btnSyncNow').addEventListener('click', () => loadOfficeData(true));
  document.getElementById('btnWalkIn').addEventListener('click', toggleWalkIn);

  document.getElementById('btnZoomIn').addEventListener('click', () => {
    stopWalkIn();
    state.zoom = Math.min(2.0, Number((state.zoom + 0.12).toFixed(2)));
    updateStageTransform();
  });
  document.getElementById('btnZoomOut').addEventListener('click', () => {
    stopWalkIn();
    state.zoom = Math.max(0.55, Number((state.zoom - 0.12).toFixed(2)));
    updateStageTransform();
  });

  document.getElementById('phasePills').addEventListener('click', e => {
    const btn = e.target.closest('.phase-chip');
    if (!btn) return;
    stopSimulation();
    if (state.kobeMode) toggleKobeMode();
    state.activePhase = btn.dataset.phase;
    updatePhasePills();
    renderAgents();
  });

  document.querySelectorAll('.drawer-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  window.addEventListener('resize', () => {
    if (!state.walkInRunning) fitStageToScreen();
  });
}

document.addEventListener('DOMContentLoaded', init);
