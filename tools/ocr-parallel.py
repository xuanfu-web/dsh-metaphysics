#!/usr/bin/env python3
"""Run OCR on several scanned PDFs in parallel, each split into page-range chunks.

Usage: python tools/ocr-parallel.py

Uses a fixed chunk map of book -> list of (start, end) page ranges, launching
one ocr-pdf.py subprocess per chunk with --threads so the total thread count
stays near the CPU count. --skip-existing is on so already-OCR'd pages are kept.
"""
from __future__ import annotations

import os
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PDF_BASE = Path.home() / "Downloads"
SRC = ROOT / "sources"

# book -> (pdf filename, output filename, page_count)
BOOKS = [
    ("六爻病灾秘法 (贾秉然) (z-library.sk, 1lib.sk, z-lib.sk).pdf",
     "liuyao-bingzai.txt", 500, 5),
    ("情占秘卜新论 (君紫星著) (z-library.sk, 1lib.sk, z-lib.sk).pdf",
     "qingzhan-mibu.txt", 445, 4),
    ("八字用神流年点断真诀 (八字用神流年点断真诀.pdf) (z-library.sk, 1lib.sk, z-lib.sk).pdf",
     "bazi-yongshen-liunian.txt", 197, 2),
    ("凌烟阁-八字-刘克云《八字精批流年集》 (凌烟阁-八字-刘克云《八字精批流年集》) (z-library.sk, 1lib.sk, z-lib.sk).pdf",
     "liuyunji-liuke.xml.txt", 201, 2),
]

NCPU = os.cpu_count() or 8
CHUNKS = 4  # per book
# Bounded pool: at most HALF the cores run at once, each with 2 threads,
# so total onnx threads stays <= NCPU and we don't over-subscribe / thrash.
THREADS = 2
MAX_CONCURRENT = max(1, NCPU // 2)


def chunks(page_count: int, n: int):
    step = (page_count + n - 1) // n
    out = []
    s = 0
    while s < page_count:
        out.append((s, min(s + step, page_count)))
        s += step
    return out


def main() -> int:
    # Build the full task list.
    tasks = []
    for pdf_name, out_name, pages, _par in BOOKS:
        pdf = PDF_BASE / pdf_name
        if not pdf.exists():
            print(f"[skip] missing {pdf}", flush=True)
            continue
        for s, e in chunks(pages, CHUNKS):
            tasks.append((pdf, out_name, s, e))

    t0 = time.time()
    pool = []   # list of (Popen, label)
    todo = list(reversed(tasks))  # pop from the end
    done = 0
    while todo or pool:
        # Fill the pool up to the concurrency cap.
        while len(pool) < MAX_CONCURRENT and todo:
            pdf, out_name, s, e = todo.pop()
            out = SRC / out_name
            cmd = [
                sys.executable, str(ROOT / "tools" / "ocr-pdf.py"),
                str(pdf), str(out),
                "--start", str(s), "--end", str(e),
                "--scale", "2.0", "--skip-existing", "--threads", str(THREADS),
            ]
            p = subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            pool.append((p, f"{out_name} {s}-{e}"))
            print(f"[start] {out_name} {s}-{e} pid {p.pid} (running {len(pool)}/{MAX_CONCURRENT})", flush=True)
        # Reap finished.
        still = []
        for p, label in pool:
            rc = p.poll()
            if rc is not None:
                done += 1
                print(f"[done] {label} rc={rc} ({done}/{len(tasks)} total, {time.time()-t0:.0f}s)", flush=True)
            else:
                still.append((p, label))
        pool = still
        if todo or pool:
            time.sleep(3)
    print(f"[all] {done}/{len(tasks)} chunks in {time.time()-t0:.0f}s", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
