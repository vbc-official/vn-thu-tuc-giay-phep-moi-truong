import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
