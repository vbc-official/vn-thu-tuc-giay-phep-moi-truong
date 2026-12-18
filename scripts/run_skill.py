#!/usr/bin/env python3
"""Python runner and input validator for vn-thu-tuc-giay-phep-moi-truong."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
