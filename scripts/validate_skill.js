#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "512",
  "slug": "vn-thu-tuc-giay-phep-moi-truong",
  "title": "Lập Hồ sơ Đăng ký Môi trường và Xin Cấp Giấy phép Môi trường Doanh nghiệp",
  "description": "Hướng dẫn phân loại dự án đầu tư theo Luật Bảo vệ môi trường 2020 để lập hồ sơ Đăng ký môi trường cấp xã/phường hoặc Báo cáo đề xuất cấp Giấy phép môi trường cấp tỉnh/huyện.",
  "category": "Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Ngành nghề & Công suất",
      "detail": "Loại hình sản xuất, công suất thiết kế và quy mô vốn."
    },
    {
      "field": "Dòng thải phát sinh",
      "detail": "Lưu lượng nước thải (m3/ngày), khí thải (m3/giờ) và lượng chất thải nguy hại (kg/năm)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Sàng lọc nhóm dự án và nghĩa vụ môi trường",
      "actions": [
        "Đối chiếu tiêu chí môi trường để phân loại Nhóm I, II, III hay đối tượng Đăng ký môi trường.",
        "Kiểm tra công trình xử lý nước thải/khí thải và hợp đồng thu gom chất thải nguy hại."
      ]
    },
    {
      "stepTitle": "Lập báo cáo và nộp hồ sơ cấp phép/đăng ký",
      "actions": [
        "Soạn thảo văn bản đề nghị và báo cáo theo mẫu chuẩn A4 Nghị định 30/2020/NĐ-CP.",
        "Nộp hồ sơ tại Bộ phận Một cửa hoặc qua Cổng dịch vụ công."
      ]
    }
  ],
  "rules": [
    "Chất thải nguy hại phải có mã CTNH, khu lưu giữ đạt chuẩn và ký hợp đồng chuyển giao với đơn vị có giấy phép.",
    "Nộp báo cáo công tác bảo vệ môi trường định kỳ hằng năm trước ngày 15/01 năm sau."
  ],
  "pitfalls": [
    "Vận hành sản xuất khi chưa có Giấy phép môi trường hoặc chưa Đăng ký môi trường.",
    "Không có sổ giao nhận chất thải nguy hại theo quy định."
  ],
  "checklist": [
    "Kết quả phân loại nghĩa vụ môi trường (GPMT hay ĐKMT)",
    "Danh mục hồ sơ pháp lý và lịch báo cáo môi trường định kỳ"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
