"""drive_sync.py: bookkeeping for keeping a module folder in sync with its Google Drive folder.

Google Drive is the source of truth for module output (see PIPELINE.md, "Where output lives"). The local
`module*/` folders are a gitignored working copy. The Drive connector can only be called by Claude, so this script does
the deterministic part (what to push, what changed, which Drive IDs go with which file) and Claude does the transfers.

    python drive_sync.py status module5          # local files vs the manifest: new / changed / unchanged / missing
    python drive_sync.py push module5            # JSON work list: folders to create, files to create or update
    python drive_sync.py folder module5/animated-video <drive-id>      # record a Drive folder (use "" for the root)
    python drive_sync.py record module5/animated-video/plan/x.md <drive-id>   # record an uploaded file (stores its sha256)
    python drive_sync.py pull module5            # list the recorded Drive files, to re-download before editing

Manifest: drive-manifest.json at the repo root (gitignored). If it is lost, rebuild it by listing the Drive folders.
"""
import fnmatch
import hashlib
import json
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent.parent
CONFIG = ROOT / "drive.yaml"
MANIFEST = ROOT / "drive-manifest.json"


def config():
    return yaml.safe_load(CONFIG.read_text(encoding="utf-8"))


def manifest():
    if MANIFEST.is_file():
        return json.loads(MANIFEST.read_text(encoding="utf-8"))
    return {"folders": {"": config()["root_folder_id"]}, "files": {}}


def save(m):
    MANIFEST.write_text(json.dumps(m, indent=1, sort_keys=True), encoding="utf-8")


def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def ignored(rel, patterns):
    return any(fnmatch.fnmatch(part, pat) for part in rel.parts for pat in patterns)


def local_files(module):
    base = ROOT / module
    if not base.is_dir():
        sys.exit(f"no such module folder: {module}")
    pats = config()["ignore"]
    out = []
    for p in sorted(base.rglob("*")):
        rel = p.relative_to(ROOT)
        if p.is_file() and not ignored(rel, pats):
            out.append(rel.as_posix())
    return out


def classify(module):
    m = manifest()
    res = {"new": [], "changed": [], "unchanged": [], "missing_locally": []}
    here = set(local_files(module))
    for rel in sorted(here):
        rec = m["files"].get(rel)
        if not rec:
            res["new"].append(rel)
        elif rec["sha256"] != sha(ROOT / rel):
            res["changed"].append(rel)
        else:
            res["unchanged"].append(rel)
    res["missing_locally"] = sorted(k for k in m["files"] if k.startswith(module + "/") and k not in here)
    return m, res


def cmd_status(module):
    _, r = classify(module)
    for k, v in r.items():
        print(f"{k:16}{len(v)}")
        if k != "unchanged":
            for rel in v:
                print("   ", rel)


def cmd_push(module):
    m, r = classify(module)
    todo = r["new"] + r["changed"]
    folders = []
    for rel in todo:
        parts = Path(rel).parent.parts
        for i in range(1, len(parts) + 1):
            f = "/".join(parts[:i])
            if f not in m["folders"] and f not in folders:
                folders.append(f)
    files = []
    for rel in todo:
        parent = Path(rel).parent.as_posix()
        rec = m["files"].get(rel)
        files.append({"path": rel, "title": Path(rel).name, "parent": parent, "parent_id": m["folders"].get(parent),
                      "action": "update" if rec else "create", "drive_id": rec["id"] if rec else None,
                      "sha256": sha(ROOT / rel), "size": (ROOT / rel).stat().st_size})
    print(json.dumps({"folders_to_create": sorted(folders, key=lambda s: s.count("/")), "files": files}, indent=1))


def cmd_folder(path, drive_id):
    m = manifest()
    m["folders"][path] = drive_id
    save(m)


def cmd_record(path, drive_id):
    m = manifest()
    m["files"][path] = {"id": drive_id, "sha256": sha(ROOT / path)}
    save(m)


def cmd_pull(module):
    m = manifest()
    for rel, rec in sorted(m["files"].items()):
        if rel.startswith(module + "/"):
            print(rec["id"], rel)


if __name__ == "__main__":
    a = sys.argv[1:]
    try:
        {"status": cmd_status, "push": cmd_push, "pull": cmd_pull, "folder": cmd_folder, "record": cmd_record}[a[0]](*a[1:])
    except (KeyError, IndexError, TypeError):
        sys.exit(__doc__)
