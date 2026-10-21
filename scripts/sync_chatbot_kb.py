"""Convert the editable chatbot workbook into the JSON bundled by the site."""

from __future__ import annotations

import json
import re
import sys
import zipfile
from pathlib import Path, PurePosixPath
from xml.etree import ElementTree as ET


ROOT = Path(__file__).resolve().parents[1]
WORKBOOK = ROOT / "src" / "data" / "chatbot-knowledge.xlsx"
OUTPUT = ROOT / "src" / "data" / "chatbot-knowledge.json"
MAIN_NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
DOC_REL_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PKG_REL_NS = "http://schemas.openxmlformats.org/package/2006/relationships"


def column_index(cell_ref: str) -> int:
    letters = re.match(r"[A-Z]+", cell_ref).group(0)  # type: ignore[union-attr]
    value = 0
    for letter in letters:
        value = value * 26 + ord(letter) - ord("A") + 1
    return value - 1


def load_shared_strings(archive: zipfile.ZipFile) -> list[str]:
    try:
        root = ET.fromstring(archive.read("xl/sharedStrings.xml"))
    except KeyError:
        return []
    return ["".join(node.itertext()) for node in root.findall(f"{{{MAIN_NS}}}si")]


def cell_text(cell: ET.Element, shared_strings: list[str]) -> str:
    cell_type = cell.attrib.get("t")
    if cell_type == "inlineStr":
        inline = cell.find(f"{{{MAIN_NS}}}is")
        return "".join(inline.itertext()).strip() if inline is not None else ""
    value = cell.find(f"{{{MAIN_NS}}}v")
    if value is None or value.text is None:
        return ""
    if cell_type == "s":
        return shared_strings[int(value.text)]
    return value.text.strip()


def find_sheet(archive: zipfile.ZipFile, name: str) -> str:
    workbook = ET.fromstring(archive.read("xl/workbook.xml"))
    rels = ET.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
    targets = {
        rel.attrib["Id"]: rel.attrib["Target"]
        for rel in rels.findall(f"{{{PKG_REL_NS}}}Relationship")
    }
    sheets = workbook.find(f"{{{MAIN_NS}}}sheets")
    if sheets is None:
        raise ValueError("Workbook has no worksheets.")
    for sheet in sheets:
        if sheet.attrib.get("name") == name:
            target = targets[sheet.attrib[f"{{{DOC_REL_NS}}}id"]]
            if target.startswith("/"):
                return target.lstrip("/")
            return str(PurePosixPath("xl") / target)
    raise ValueError(f'Workbook is missing the "{name}" worksheet.')


def read_rows(archive: zipfile.ZipFile, sheet_path: str) -> list[list[str]]:
    shared_strings = load_shared_strings(archive)
    root = ET.fromstring(archive.read(sheet_path))
    sheet_data = root.find(f"{{{MAIN_NS}}}sheetData")
    if sheet_data is None:
        return []
    rows: list[list[str]] = []
    for row in sheet_data.findall(f"{{{MAIN_NS}}}row"):
        cells: dict[int, str] = {}
        for cell in row.findall(f"{{{MAIN_NS}}}c"):
            cells[column_index(cell.attrib["r"])] = cell_text(cell, shared_strings)
        if cells:
            rows.append([cells.get(index, "") for index in range(max(cells) + 1)])
    return rows


def yes(value: str) -> bool:
    return value.strip().lower() in {"yes", "y", "true", "1", "active"}


def main() -> None:
    if not WORKBOOK.exists():
        raise FileNotFoundError(f"Chatbot workbook not found: {WORKBOOK}")

    with zipfile.ZipFile(WORKBOOK) as archive:
        rows = read_rows(archive, find_sheet(archive, "Answers"))

    if not rows:
        raise ValueError("The Answers worksheet is empty.")
    headers = [value.strip().lower() for value in rows[0]]
    required = ["category", "question", "answer", "keywords", "link label", "link url", "suggested", "active"]
    missing = [name for name in required if name not in headers]
    if missing:
        raise ValueError("Missing column(s) in Answers worksheet: " + ", ".join(missing))
    columns = {name: headers.index(name) for name in required}

    def get(row: list[str], name: str) -> str:
        index = columns[name]
        return row[index].strip() if index < len(row) else ""

    entries: list[dict[str, object]] = []
    fallback: dict[str, str] | None = None
    for row_number, row in enumerate(rows[1:], start=2):
        category = get(row, "category")
        question = get(row, "question")
        answer = get(row, "answer")
        if not yes(get(row, "active")):
            continue
        if category.lower() == "fallback":
            if answer:
                fallback = {
                    "answer": answer,
                    "linkLabel": get(row, "link label"),
                    "linkUrl": get(row, "link url"),
                }
            continue
        if not question or not answer:
            raise ValueError(f"Answers row {row_number} needs both a question and an answer.")
        keywords = [word.strip() for word in re.split(r"[,;\n]", get(row, "keywords")) if word.strip()]
        entries.append({
            "category": category or "General",
            "question": question,
            "answer": answer,
            "keywords": keywords,
            "linkLabel": get(row, "link label"),
            "linkUrl": get(row, "link url"),
            "suggested": yes(get(row, "suggested")),
        })

    if not entries:
        raise ValueError("No active Q&A entries found in the Answers worksheet.")
    if fallback is None:
        raise ValueError('Add an active row with category "Fallback" so unmatched questions get a helpful response.')

    OUTPUT.write_text(
        json.dumps({"fallback": fallback, "entries": entries}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Synced {len(entries)} answers from {WORKBOOK.name} to {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        print(f"Chatbot knowledge sync failed: {error}", file=sys.stderr)
        raise SystemExit(1)
