"""
检查 docs/ 下所有 Markdown 的 frontmatter 日期
createdDate / lastUpdated 只要写了，就必须是真实存在的 YYYY-MM-DD 日期；缺少字段不算错
只用标准库，在仓库根目录运行：python scripts/check_frontmatter_dates.py
"""

import re
import sys
from datetime import date
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
DOCS_DIR = REPO_ROOT / "docs"

# 给 agent 读的说明文件，不是站点页面，没有 frontmatter
SKIP_NAMES = {"CLAUDE.md", "AGENTS.md"}

DATE_FIELD = re.compile(r"^(createdDate|lastUpdated):(.*)$")


def is_valid_date(value: str) -> bool:
    # fromisoformat 也接受 20260609 这类写法，所以先限定格式
    if not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", value):
        return False
    try:
        date.fromisoformat(value)
        return True
    except ValueError:
        return False


def check_file(path: Path) -> list[tuple[int, str]]:
    """返回 [(行号, 错误说明)]，只看 frontmatter，不看正文"""
    lines = path.read_text(encoding="utf-8").splitlines()
    if not lines or lines[0].rstrip() != "---":
        return []

    errors = []
    for number, line in enumerate(lines[1:], start=2):
        if line.rstrip() == "---":
            break
        field = DATE_FIELD.match(line)
        if field and not is_valid_date(field.group(2).strip()):
            value = field.group(2).strip() or "空"
            errors.append((number, f"{field.group(1)} 应为 YYYY-MM-DD，现在是：{value}"))
    return errors


def main() -> int:
    count = 0
    for path in sorted(DOCS_DIR.rglob("*.md")):
        if path.name in SKIP_NAMES:
            continue
        for number, message in check_file(path):
            count += 1
            file = path.relative_to(REPO_ROOT).as_posix()
            # GitHub Actions 的标注格式，会显示在 PR 对应的行上
            print(f"::error file={file},line={number}::{file}:{number} {message}")

    if count:
        print(f"共 {count} 处日期错误")
        return 1
    print("日期检查通过")
    return 0


if __name__ == "__main__":
    sys.exit(main())