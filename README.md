# Lập Hồ sơ Đăng ký Môi trường và Xin Cấp Giấy phép Môi trường Doanh nghiệp

> **Nhóm chuyên môn:** Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính | **Kho độc lập:** `vbc-official/vn-thu-tuc-giay-phep-moi-truong` | **Giấy phép:** MIT

Hướng dẫn phân loại dự án đầu tư theo Luật Bảo vệ môi trường 2020 để lập hồ sơ Đăng ký môi trường cấp xã/phường hoặc Báo cáo đề xuất cấp Giấy phép môi trường cấp tỉnh/huyện.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Lập Hồ sơ Đăng ký Môi trường và Xin Cấp Giấy phép Môi trường Doanh nghiệp** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 2 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 2 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 2 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp sản xuất, gia công, F&B quy mô lớn, kho vận có phát sinh nước thải, khí thải hoặc chất thải nguy hại.
- Cần xác định doanh nghiệp thuộc diện phải có Giấy phép môi trường hay chỉ cần Đăng ký môi trường.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `vn-thu-tuc-giay-phep-moi-truong` để thực hiện: Lập Hồ sơ Đăng ký Môi trường và Xin Cấp Giấy phép Môi trường Doanh nghiệp."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Lập Hồ sơ Đăng ký Môi trường và Xin Cấp Giấy phép Môi trường Doanh nghiệp."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Lập Hồ sơ Đăng ký Môi trường và Xin Cấp Giấy phép Môi trường Doanh nghiệp."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Bảo vệ môi trường số 72/2020/QH14.
- Nghị định 08/2022/NĐ-CP và các văn bản sửa đổi bổ sung.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Ngành nghề & Công suất** | Loại hình sản xuất, công suất thiết kế và quy mô vốn. |
| **Dòng thải phát sinh** | Lưu lượng nước thải (m3/ngày), khí thải (m3/giờ) và lượng chất thải nguy hại (kg/năm). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Ngành nghề & Công suất": "<Loại hình sản xuất, công suất thiết kế và quy mô>",
  "Dòng thải phát sinh": "<Lưu lượng nước thải (m3/ngày), khí thải (m3/giờ)>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Sàng lọc nhóm dự án và nghĩa vụ môi trường
  - Đối chiếu tiêu chí môi trường để phân loại Nhóm I, II, III hay đối tượng Đăng ký môi trường.
  - Kiểm tra công trình xử lý nước thải/khí thải và hợp đồng thu gom chất thải nguy hại.

### Bước 2: Lập báo cáo và nộp hồ sơ cấp phép/đăng ký
  - Soạn thảo văn bản đề nghị và báo cáo theo mẫu chuẩn A4 Nghị định 30/2020/NĐ-CP.
  - Nộp hồ sơ tại Bộ phận Một cửa hoặc qua Cổng dịch vụ công.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Chất thải nguy hại phải có mã CTNH, khu lưu giữ đạt chuẩn và ký hợp đồng chuyển giao với đơn vị có giấy phép.
- Nộp báo cáo công tác bảo vệ môi trường định kỳ hằng năm trước ngày 15/01 năm sau.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Vận hành sản xuất khi chưa có Giấy phép môi trường hoặc chưa Đăng ký môi trường.
- [!] Không có sổ giao nhận chất thải nguy hại theo quy định.

### Checklist đầu ra bắt buộc
- [ ] Kết quả phân loại nghĩa vụ môi trường (GPMT hay ĐKMT)
- [ ] Danh mục hồ sơ pháp lý và lịch báo cáo môi trường định kỳ

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/vn-thu-tuc-giay-phep-moi-truong.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\vn-thu-tuc-giay-phep-moi-truong` (Windows) hoặc `~/.gemini/config/plugins/vn-thu-tuc-giay-phep-moi-truong` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/vn-thu-tuc-giay-phep-moi-truong/` vào `.agents/skills/vn-thu-tuc-giay-phep-moi-truong` hoặc `.claude/skills/vn-thu-tuc-giay-phep-moi-truong`.

### Cấu trúc tệp trong Repository
```text
vn-thu-tuc-giay-phep-moi-truong/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/vn-thu-tuc-giay-phep-moi-truong/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
