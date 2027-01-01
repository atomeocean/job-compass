"""
为本次 PR 涉及的 Markdown 文件补上或修正 frontmatter 的 createdDate
新增文件：缺失、为空、格式错误都处理
修改或重命名的旧文件：只修空值和格式错误，不补缺失字段
"""

import os
import re
import subprocess
from datetime import date

# 给 agent 读的说明文件，不是站点页面，不加 createdDate / lastUpdated
SKIP_NAMES = {"CLAUDE.md", "AGENTS.md"}

FRONTMATTER = re.compile(r"\A---[ \t]*\n(.*?)\n---[ \t]*(?:\n|\Z)", re.S)
# 用 [ \t]* 而不是 \s*：\s 会匹配换行，空值时会读到下一行的字段
CREATED_DATE = re.compile(r"^createdDate:[ \t]*(.*)$", re.M)
DATE = re.compile(r"(?<!\d)(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?!\d)")


def run_git(*args: str) -> str:
    # quotepath=false：中文文件名不转义；check=True：git 出错时让 CI 失败
    result = subprocess.run(
        ["git", "-c", "core.quotepath=false", *args],
        capture_output=True, text=True, encoding="utf-8", check=True,
    )
    return result.stdout.strip()


def get_changed_md_files() -> list[tuple[str, bool]]:
    """返回 (文件路径, 是否为新增文件)"""
    output = run_git(
        "diff", "--diff-filter=AMR", "--name-status", "origin/main...HEAD", "--", "docs/"
    )
    files = []
    for line in output.splitlines():
        # 重命名的格式是 "R100\t旧路径\t新路径"，取最后一列
        status, *paths = line.split("\t")
        path = paths[-1]
        if path.endswith(".md") and os.path.basename(path) not in SKIP_NAMES:
            files.append((path, status == "A"))
    return files


def get_first_commit_date(file_path: str, is_new: bool) -> str:
    """文件首次提交的日期；旧文件跟踪重命名，用作者日期 %as，rebase 合并不会改变它"""
    follow = [] if is_new else ["--follow"]
    dates = run_git(
        "log", *follow, "--diff-filter=AR", "--format=%as", "--", file_path
    ).splitlines()
    return dates[-1] if dates else run_git("log", "-1", "--format=%as")


def normalize_date(raw: str) -> str | None:
    """2026-6-9、{2025-11-22} 等统一成 YYYY-MM-DD；为空、认不出或日期不存在时返回 None"""
    match = DATE.search(raw)
    if not match:
        return None
    try:
        return date(*map(int, match.groups())).isoformat()
    except ValueError:
        return None

def is_iso_date(value: str) -> bool:
    """是否已经是真实存在的 YYYY-MM-DD 日期"""
    if not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", value):
        return False
    try:
        date.fromisoformat(value)
        return True
    except ValueError:
        return False

def ensure_created_date(content: str, file_path: str, is_new: bool) -> str:
    frontmatter = FRONTMATTER.match(content)
    if not frontmatter:
        if not is_new:
            return content
        return f"---\ncreatedDate: {get_first_commit_date(file_path, is_new)}\n---\n\n{content}"

    block = frontmatter.group(1)
    field = CREATED_DATE.search(block)
    if field:
        raw = field.group(1).strip()
        if is_iso_date(raw):
            return content
        created = normalize_date(raw) or get_first_commit_date(file_path, is_new)
        new_block = block[:field.start()] + f"createdDate: {created}" + block[field.end():]
    elif is_new:
        new_block = block.rstrip() + f"\ncreatedDate: {get_first_commit_date(file_path, is_new)}"
    else:
        return content

    # 只替换 frontmatter 内部，正文原样保留
    return content[:frontmatter.start(1)] + new_block + content[frontmatter.end(1):]


def main():
    files = get_changed_md_files()
    if not files:
        print("没有新增或修改的 md 文件，脚本结束")
        return

    for file_path, is_new in files:
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()
        new_content = ensure_created_date(content, file_path, is_new)
        if new_content == content:
            print(f"无需修改: {file_path}")
            continue
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(new_content)
        print(f"✅ 已更新 createdDate: {file_path}")


if __name__ == "__main__":
    main()