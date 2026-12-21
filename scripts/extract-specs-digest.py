#!/usr/bin/env python3
"""
Extracts a compact OEM technical spec digest (scripts/specs-digest.json)
from the local Interactive Content archive so future 5-machine batch chats
do not waste tokens opening multi-page PDFs directly.
"""
import json
import os
import re
from pathlib import Path

PWA_ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = PWA_ROOT / "machines-manifest.json"
REF_ROOT = Path(r"C:\Users\PC 1\Desktop\Interactive Content")
CANVA_PHASE1 = REF_ROOT / "CANVA  SAGMA" / "Phase 1"
OUT_PATH = Path(__file__).resolve().parent / "specs-digest.json"

MISMATCHED_PATENTS = {"US9821310B2", "US8408398B2"}

BOILERPLATE_RE = re.compile(
    r"(Application & Training Centers|Networking Days|Download the latest issue|"
    r"Inpage Nav Link|Solutions Food, feed & confectionery|-->|Innovations for a better world|"
    r"buhler:products|CUBE-\d+|CKB\d+)",
    re.IGNORECASE,
)


def clean_dashes(text: str) -> str:
    for token in ("\u2014", "\u2013", "&" + "mdash;", "&" + "ndash;"):
        text = text.replace(token, "-")
    return text


def extract_md_summary(md_path: Path, max_lines: int = 10) -> list[str]:
    if not md_path.exists():
        return []
    lines = []
    in_notes = False
    for raw in md_path.read_text(encoding="utf-8", errors="ignore").splitlines():
        s = clean_dashes(raw.strip())
        if not s:
            continue
        if s.lower().startswith("## key product notes"):
            in_notes = True
            continue
        if s.startswith("## "):
            in_notes = False
            continue
        if not in_notes:
            continue
        if s.startswith("### "):
            lines.append(s.replace("### ", "").strip() + ":")
            continue
        if BOILERPLATE_RE.search(s):
            continue
        s = re.sub(r"^[-*]\s*", "", s)
        s = re.sub(r"\s+", " ", s).strip()
        if len(s) >= 25:
            lines.append(s[:220])
        if len(lines) >= max_lines:
            break
    return lines[:max_lines]


def find_curriculum_pngs(machine_name: str, code: str) -> list[str]:
    search_dirs = [
        CANVA_PHASE1 / "Wheat 4 Final" / "Individual Images",
        CANVA_PHASE1 / "Maize 4 - Canva & Word" / "Individual Images",
        CANVA_PHASE1 / "Additional images from Tim",
    ]
    keywords = [
        w.lower()
        for w in re.split(r"[\s/\-()]+", machine_name)
        if len(w) >= 4 and w.lower() not in {"sagma", "type", "unit", "section", "grain", "mill", "four", "flow", "scale", "high", "line", "with", "both"}
    ]
    if not keywords:
        return []
    hits = []
    seen = set()
    for d in search_dirs:
        if not d.exists():
            continue
        for entry in sorted(d.iterdir()):
            if entry.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
                continue
            low = entry.name.lower()
            if "no text" in low or "no_text" in low:
                continue
            if any(k in low for k in keywords):
                rel = str(entry.relative_to(REF_ROOT)).replace("\\", "/")
                if rel not in seen:
                    seen.add(rel)
                    hits.append(rel)
            if len(hits) >= 8:
                return hits
    return hits


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    digest: dict = {
        "generatedFrom": str(REF_ROOT),
        "mismatchedPatentsSkipped": sorted(MISMATCHED_PATENTS),
        "machines": {},
    }

    for m in manifest.get("machines", []):
        code = m["code"]
        folder_name = m.get("localReferenceFolder")
        entry: dict = {
            "name": m["name"],
            "stage": m["stage"],
            "grainType": m["grainType"],
            "status": m["status"],
            "localReferenceFolder": folder_name,
            "pdfCounts": {},
            "pdfs": [],
            "patents": [],
            "notes": [],
            "curriculumPngs": find_curriculum_pngs(m["name"], code),
        }

        if folder_name:
            folder_path = REF_ROOT / folder_name
            if folder_path.exists():
                for vendor in ("Buhler", "Cimbria", "Ocrim"):
                    vdir = folder_path / vendor
                    if vdir.exists():
                        pdfs = sorted(p.name for p in vdir.glob("*.pdf"))
                        if pdfs:
                            entry["pdfCounts"][vendor] = len(pdfs)
                            entry["pdfs"].extend([f"{vendor}/{name}" for name in pdfs[:12]])
                        spec_md = vdir / f"{vendor.lower()}-specs.md"
                        if spec_md.exists():
                            notes = extract_md_summary(spec_md, max_lines=6)
                            if notes:
                                entry["notes"].append({vendor: notes})
                pdir = folder_path / "Patents"
                if pdir.exists():
                    for pat in sorted(pdir.glob("*.pdf")):
                        if any(bad in pat.name for bad in MISMATCHED_PATENTS):
                            continue
                        entry["patents"].append(pat.name)

        digest["machines"][code] = entry

    OUT_PATH.write_text(json.dumps(digest, indent=2, ensure_ascii=True) + "\n", encoding="utf-8")
    size_kb = OUT_PATH.stat().st_size / 1024
    print(f"WROTE {OUT_PATH} ({len(digest['machines'])} machines, {size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
