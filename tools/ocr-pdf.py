#!/usr/bin/env python3
"""OCR a scanned PDF to a plain-text dump with page markers.

Usage: python ocr-pdf.py <input.pdf> <output.txt> [--start N] [--end N] [--scale 2.0] [--skip-existing]

Renders each page with PyMuPDF and runs RapidOCR (offline ONNX). Emits:
    ===== PAGE n =====
    <ocr text lines>
    ...
Per-page lines are joined with newlines; blank pages produce an empty block.
Existing output file is appended-to when --skip-existing is used (skips pages
whose marker is already present).
"""
from __future__ import annotations

import argparse
import os
import sys
import time
from pathlib import Path

import onnxruntime as ort

import fitz
from rapidocr_onnxruntime import RapidOCR


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("pdf")
    ap.add_argument("out")
    ap.add_argument("--start", type=int, default=0)
    ap.add_argument("--end", type=int, default=None)
    ap.add_argument("--scale", type=float, default=2.0)
    ap.add_argument("--skip-existing", action="store_true")
    ap.add_argument("--threads", type=int, default=0,
                    help="onnxruntime intra-op thread limit (0 = auto)")
    args = ap.parse_args()

    if args.threads > 0:
        os.environ["OMP_NUM_THREADS"] = str(args.threads)
        ort.set_default_logger_severity(3)

    doc = fitz.open(args.pdf)
    end = args.end if args.end is not None else doc.page_count
    end = min(end, doc.page_count)

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)

    # Existing page markers (for resume).
    done: set[int] = set()
    if args.skip_existing and out.exists():
        for line in out.read_text("utf-8", errors="ignore").splitlines():
            m = line.strip().startswith("===== PAGE ")
            if m:
                try:
                    done.add(int(line.strip().split()[2]))
                except Exception:
                    pass

    so = None
    if args.threads > 0:
        so = ort.SessionOptions()
        so.intra_op_num_threads = args.threads
        so.inter_op_num_threads = 1
        so.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL
    engine = RapidOCR(params=so) if so else RapidOCR()
    mode = "a" if args.skip_existing and out.exists() else "w"
    with open(out, mode, encoding="utf-8") as fh:
        t0 = time.time()
        n = 0
        for i in range(args.start, end):
            if i in done:
                continue
            pg = doc[i]
            pix = pg.get_pixmap(matrix=fitz.Matrix(args.scale, args.scale))
            res, _ = engine(pix.tobytes("png"))
            lines = [x[1] for x in res] if res else []
            fh.write(f"===== PAGE {i} =====\n")
            fh.write("\n".join(lines))
            fh.write("\n")
            fh.flush()
            n += 1
            if n % 20 == 0:
                el = time.time() - t0
                print(f"  {n} pages ({i+1}/{end}), {el:.0f}s", flush=True)
        print(f"done: {n} pages OCR'd -> {out}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
