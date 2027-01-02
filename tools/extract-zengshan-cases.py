#!/usr/bin/env python3
"""Extract structured case data from the plain-text dump of 《增删卜易》卦例初探 220 例.

Input : sources/zengshan-buyi-220.txt  (PyMuPDF text dump, one ===== PAGE n ===== marker per page)
Output: sources/zengshan-buyi-220.json

The PDF numbers examples 1..220. Six headings cover two examples at once; two of those
(203-204 and 213-214) are only introductions and the two real examples follow under their
own headings. Every example has exactly one chart, and 220 clean six-row chart blocks are
present in the source text.
"""
from __future__ import annotations

import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "sources" / "zengshan-buyi-220.txt"
OUT = ROOT / "sources" / "zengshan-buyi-220.json"

LIUSHEN = "青龙|朱雀|勾陈|螣蛇|腾蛇|白虎|玄武"
LIUQIN = "父母|兄弟|妻财|官鬼|子孙"
STEM = "甲乙丙丁戊己庚辛壬癸"
BRANCH = "子丑寅卯辰巳午未申酉戌亥"
ELEMENT = "木火土金水"

HEAD_RE = re.compile(r"^例\s*(\d+)(?:\s*[-–—~～]\s*(\d+))?(?!\d)")
ROW_RE = re.compile(rf"^({LIUSHEN})\s*(.*)$")
TOKEN_RE = re.compile(r"▅+(?:\s+▅+)*")
LINE_RE = re.compile(
    rf"(父母|兄弟|妻财|官鬼|子孙)(?P<stem>[{STEM}])?(?P<branch>[{BRANCH}])(?P<element>[{ELEMENT}])\s*(?P<pos>世|应)?"
)
DATE_RE = re.compile(
    rf"(?:(?P<year>[{STEM}]?[{BRANCH}])\s*年\s*)?"
    rf"(?:(?P<month>[{STEM}]?[{BRANCH}])\s*月\s*)?"
    rf"(?P<day>[{STEM}][{BRANCH}])\s*日"
)
KONG_RE = re.compile(rf"旬空\s*[：:]\s*([{BRANCH}]{{2}})")
HEADER_RE = re.compile(
    rf"([{BRANCH.replace(BRANCH[1:3], '')}])"
)
PALACE_CHARS = "乾兑离震巽坎艮坤"
HEX_HEADER_RE = re.compile(rf"([{PALACE_CHARS}])宫\s*[：:]\s*([^\s（(]+)(?:[（(]([^）)]*)[）)])?")
SECTION_RE = re.compile(r"^\s*(\d+)\s*[、.．]\s*(选取用神|吉凶判断|应期细节|卦理|细节)")


def clean_lines(raw_text: str):
    """Return [{page, text}] with running headers and page numbers removed."""
    out = []
    page = None
    for raw in raw_text.splitlines():
        m = re.match(r"^===== PAGE (\d+) =====$", raw.strip())
        if m:
            page = int(m.group(1))
            continue
        s = raw.strip()
        if not s:
            continue
        if s == "《增删卜易》卦例初探":
            continue
        if re.fullmatch(r"\d{1,3}", s):
            continue
        out.append({"page": page, "text": s})
    return out


def glyph_kind(token: str):
    s = re.sub(r"\s+", "", token)
    if len(s) == 5:
        return "阳"
    if len(s) == 4:
        return "阴"
    raise ValueError(f"unexpected glyph token {token!r}")


def parse_line_text(text: str):
    m = LINE_RE.search(text)
    if not m:
        raise ValueError(f"line text has no 六亲/地支/五行: {text!r}")
    return {
        "liuqin": m.group(1),
        "stem": m.group("stem"),
        "branch": m.group("branch"),
        "element": m.group("element"),
        "shiying": m.group("pos"),
    }


def parse_chart_row(line: str, top_index: int):
    m = ROW_RE.match(line)
    if not m:
        raise ValueError(f"not a chart row: {line!r}")
    liushen, rest = m.group(1), m.group(2)
    if liushen == "腾蛇":
        liushen = "螣蛇"
    toks = list(TOKEN_RE.finditer(rest))
    if len(toks) not in (1, 2):
        raise ValueError(f"chart row has {len(toks)} glyph tokens: {line!r}")
    hidden = rest[: toks[0].start()].strip() or None
    symbol = toks[0].group(0)
    yin_yang = glyph_kind(symbol)
    ben_text = rest[toks[0].end() : (toks[1].start() if len(toks) == 2 else len(rest))]
    moving = any(ch in ben_text for ch in "○×✕→X")
    ben = parse_line_text(ben_text)
    ben.update({"liushen": liushen, "yinYang": yin_yang, "symbol": re.sub(r"\s+", " ", symbol.strip())})
    if len(toks) == 2:
        # marker can sit right before the second glyph (e.g. "世○→")
        bian_text = rest[toks[1].end() :]
        bian_yy = glyph_kind(toks[1].group(0))
        bian = parse_line_text(bian_text)
        bian["yinYang"] = bian_yy
    else:
        bian = None
    return {
        "position": 6 - top_index,
        "liushen": liushen,
        "hidden": hidden,
        "ben": ben,
        "moving": moving,
        "bian": bian,
    }


def date_header_match(text):
    """A date that introduces the cast (not a day mentioned inside commentary)."""
    t = text.strip()
    stripped = re.sub(r"^干支\s*[：:]\s*", "", t)
    if stripped != t:
        return DATE_RE.match(stripped)
    # question/date line that begins with the year, month or day itself
    return DATE_RE.match(t)


def parse_date(context, fallback_context=None):
    """Nearest month/day line before the chart, plus the nearest 旬空 marker.

    The month is missing in a few examples (the book sometimes says only "丙申日").
    If a second chart follows the first on the same day without repeating the date line,
    inherit the nearest earlier date in the same example. A few examples carry no date at all.
    """
    source = context
    hit = None
    hit_idx = None
    for idx in range(len(source) - 1, -1, -1):
        m = date_header_match(source[idx]["text"])
        if m:
            hit = m
            hit_idx = idx
            break
    if not hit and fallback_context:
        source = fallback_context
        for idx in range(len(source) - 1, -1, -1):
            m = date_header_match(source[idx]["text"])
            if m:
                hit = m
                hit_idx = idx
                break
    if not hit:
        return {
            "yearGanZhi": None,
            "monthGanZhi": None,
            "monthBranch": None,
            "dayGanZhi": None,
            "dayStem": None,
            "dayBranch": None,
            "xunKong": None,
            "dateGiven": False,
        }, None
    # 旬空 is usually on the same line, but can be on the following line before the hex header.
    kong = None
    for idx in range(hit_idx, min(len(source), hit_idx + 4)):
        ms = list(KONG_RE.finditer(source[idx]["text"]))
        if ms:
            kong = list(ms[-1].group(1))
            break
    return {
        "yearGanZhi": hit.group("year"),
        "monthGanZhi": hit.group("month"),
        "monthBranch": hit.group("month")[-1] if hit.group("month") else None,
        "dayGanZhi": hit.group("day"),
        "dayStem": hit.group("day")[0],
        "dayBranch": hit.group("day")[1],
        "xunKong": kong,
        "dateGiven": True,
    }, hit


def parse_header(context):
    for item in reversed(context):
        text = item["text"]
        if "宫：" not in text and "宫:" not in text:
            continue
        matches = list(HEX_HEADER_RE.finditer(text))
        if not matches:
            continue
        headers = [
            {
                "palace": m.group(1) + "宫",
                "name": m.group(2),
                "tag": m.group(3),
            }
            for m in matches
        ]
        if 1 <= len(headers) <= 2:
            return headers, item["page"]
    raise ValueError("no hexagram header before chart")


def find_question(context, date_match, case_id):
    """Best-effort extraction of the oral question from the lines before the chart."""
    # Drop chart headers / table headers from the joined question passage.
    texts = []
    for item in context:
        t = item["text"]
        if re.match(r"^六神\b", t):
            break
        if HEX_HEADER_RE.search(t) and ("宫：" in t or "宫:" in t):
            continue
        if re.match(r"^干支\s*[：:]", t):
            continue
        if HEAD_RE.match(t):
            # keep only the part after 古筮知识 (heading has no question text)
            continue
        texts.append(t)
    joined = "".join(texts)
    # The last clause before 得 that contains an asking verb.
    best = None
    for m in re.finditer(r"([^。；;]*?(?:占|卜|问|測|测)[^。；;]*?)得\s*[“\"「]?", joined):
        best = m.group(1)
    if not best:
        # fallback: nearest line with 得
        for item in reversed(context):
            if "得" in item["text"] and not re.match(r"^干支", item["text"]):
                best = item["text"].split("得", 1)[0]
                break
    if not best:
        return {"askLine": "", "question": ""}
    ask_line = best.strip(" ，,。；;：:")
    q = DATE_RE.sub("", ask_line)
    q = re.sub(rf"^[（(]?[{STEM}][{BRANCH}]年[）)]?", "", q)
    q = re.sub(r"^[,，\s]*", "", q)
    q = re.sub(r"(?:干支[：:].*)$", "", q).strip()
    return {"askLine": ask_line, "question": q}


def parse_knowledge(seg_lines, heading_idx):
    """Heading line + wrapped continuation lines before 卦评者 / question / chart."""
    first = seg_lines[heading_idx]["text"]
    m = re.search(r"古筮知识\s*[：:]\s*(.*)$", first)
    if not m:
        return ""
    parts = [m.group(1).strip()]
    for i in range(heading_idx + 1, len(seg_lines)):
        t = seg_lines[i]["text"]
        if (
            re.match(r"^卦评者", t)
            or re.match(rf"^[{BRANCH}]月", t)
            or re.search(r"[占卜]|\d+、|古筮知识|得\s*[“\"「]", t)
            or ROW_RE.match(t)
            or "宫：" in t
            or "宫:" in t
            or t.startswith("干支")
            or t.startswith("六神")
        ):
            break
        parts.append(t)
    return "".join(parts)


def normalise_sections(seg_lines):
    """Split commentary lines into numbered sections, keeping raw text too."""
    sections = []
    cur = None
    for item in seg_lines:
        t = item["text"]
        m = SECTION_RE.match(t)
        if m:
            if cur:
                sections.append(cur)
            cur = {"no": int(m.group(1)), "name": m.group(2), "text": [t]}
        elif cur:
            cur["text"].append(t)
    if cur:
        sections.append(cur)
    return [{"no": s["no"], "name": s["name"], "text": "\n".join(s["text"])} for s in sections]


def original_notes(seg_lines):
    notes = []
    cur = None
    for item in seg_lines:
        t = item["text"]
        if t.startswith("原注：") or t.startswith("原注:"):
            if cur:
                notes.append("\n".join(cur))
            cur = [t]
        elif cur:
            if t.startswith("卦评者") or SECTION_RE.match(t):
                notes.append("\n".join(cur))
                cur = None
            else:
                cur.append(t)
    if cur:
        notes.append("\n".join(cur))
    return notes


def parse_segment(seg_lines, seg_page, a, b):
    runs = []
    cur = []
    for idx, item in enumerate(seg_lines):
        if ROW_RE.match(item["text"]) and "▅" in item["text"]:
            cur.append(idx)
        elif cur:
            runs.append(cur)
            cur = []
    if cur:
        runs.append(cur)
    if not runs:
        return [], {
            "heading": seg_lines[0]["text"],
            "page": seg_page,
            "ids": [a, b],
            "knowledge": parse_knowledge(seg_lines, 0),
            "text": "\n".join(x["text"] for x in seg_lines),
        }

    ids = list(range(a, b + 1))
    if len(runs) != len(ids):
        raise ValueError(f"example {a}-{b}: {len(runs)} chart blocks for {len(ids)} ids")
    # A wrap in the body may have split a chart row; this should not occur (checked 220x6).
    for run in runs:
        if len(run) != 6:
            raise ValueError(f"example {a}-{b}: chart block has {len(run)} rows")

    knowledge = parse_knowledge(seg_lines, 0)
    notes = original_notes(seg_lines)
    sections = normalise_sections(seg_lines)
    commentary = "\n".join(x["text"] for x in seg_lines)
    heading = seg_lines[0]["text"]
    page_first = seg_page
    prev_last = 0
    cases = []
    for k, run in enumerate(runs):
        first = run[0]
        last = run[-1]
        context = seg_lines[prev_last:first]
        # The nearest preceding chart rows of a previous cast are not part of this cast's context.
        prev_last = last + 1
        cid = ids[k]
        page = seg_lines[first]["page"]
        date_info, date_match = parse_date(context, seg_lines[:first])
        headers, header_page = parse_header(context)
        q = find_question(context, date_match, cid)
        rows = []
        for top_index, idx in enumerate(run):
            rows.append(parse_chart_row(seg_lines[idx]["text"], top_index))
        lines_bottom_up = [r["ben"]["yinYang"] for r in reversed(rows)]
        line_values = []
        for row in reversed(rows):
            yang = row["ben"]["yinYang"] == "阳"
            if row["moving"]:
                value = 9 if yang else 6
            else:
                value = 7 if yang else 8
            line_values.append(value)
        ben = headers[0]
        bian = headers[1] if len(headers) == 2 else None
        cases.append(
            {
                "id": cid,
                "entryId": f"{a}-{b}" if a != b else str(a),
                "page": page,
                "heading": heading,
                "knowledge": knowledge,
                "askLine": q["askLine"],
                "question": q["question"],
                **date_info,
                "ben": {**ben, "tag": ben.get("tag")},
                "bian": bian,
                "chartRowsTopDown": rows,
                "lines": line_values,
                "originalNotes": notes,
                "sections": sections,
                "entryText": commentary,
            }
        )
    return cases, None


def main():
    text = SRC.read_text(encoding="utf-8")
    lines = clean_lines(text)
    heads = [i for i, it in enumerate(lines) if HEAD_RE.match(it["text"])]
    if len(heads) != 218:
        raise SystemExit(f"expected 218 headings, got {len(heads)}")
    cases = []
    preambles = []
    errors = []
    boundaries = heads + [len(lines)]
    for k, start in enumerate(heads):
        end = boundaries[k + 1]
        seg_lines = lines[start:end]
        m = HEAD_RE.match(seg_lines[0]["text"])
        a = int(m.group(1))
        b = int(m.group(2)) if m.group(2) else a
        try:
            cs, pre = parse_segment(seg_lines, seg_lines[0]["page"], a, b)
            cases.extend(cs)
            if pre:
                preambles.append(pre)
        except Exception as e:  # keep going to report all extraction failures at once
            errors.append(f"{a}-{b}: {type(e).__name__}: {e}")
    if errors:
        print("ERRORS:", *errors, sep="\n")
        raise SystemExit(1)
    seen = Counter(c["id"] for c in cases)
    missing = [i for i in range(1, 221) if not seen[i]]
    dup = [i for i, n in seen.items() if n > 1]
    if len(cases) != 220 or missing or dup:
        print("cases", len(cases), "missing", missing, "dup", dup)
        raise SystemExit(1)
    cases.sort(key=lambda c: c["id"])
    out = {
        "schema": 1,
        "source": "《增删卜易》卦例初探 220 例（朱辰彬）",
        "bookFile": "zengshan-buyi-220.txt",
        "caseCount": len(cases),
        "chartCount": len(cases),
        "preambles": preambles,
        "cases": cases,
    }
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"wrote {OUT.name}: {len(cases)} cases, {len(preambles)} preambles")
    bad_date = [c["id"] for c in cases if not c["xunKong"]]
    bad_q = [c["id"] for c in cases if not c["question"]]
    print("missing xunKong:", bad_date)
    print("missing question:", bad_q)
    print("static charts:", sum(1 for c in cases if c["bian"] is None), "changed:", sum(1 for c in cases if c["bian"]))


if __name__ == "__main__":
    main()
