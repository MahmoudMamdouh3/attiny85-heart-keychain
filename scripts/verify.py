#!/usr/bin/env python3
"""Hardware Lab umbrella verification entry point.

Runs:
  1. Offline file:// compatibility & zero-CDN check across index.html, engine/, projects/
  2. Project sync + generic zero-trust DRC across ALL registered projects (tools/verify_project.py --all)
  3. Optional JS syntax check (node --check) when node is installed
  4. ATtiny85 firmware sketch sanity check (firmware/heart_keychain_12led/heart_keychain_12led.ino)
"""

from __future__ import annotations

import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
failures: list[str] = []


def check(name: str, ok: bool, detail: str = "") -> None:
    status = "PASS" if ok else "FAIL"
    msg = f"{name}: {status}" + (f" ({detail})" if detail else "")
    print(msg)
    if not ok:
        failures.append(msg)


# 1. Offline file:// compatibility & zero external URLs
html = (ROOT / "index.html").read_text(encoding="utf-8")
has_css = 'href="engine/styles.css"' in html and 'href="engine/tailwind.css"' in html
has_module = 'type="module"' in html
js_files = sorted(list((ROOT / "engine").rglob("*.js")) + list((ROOT / "projects").rglob("*.js")))
ext_urls: list[str] = []
for f in [ROOT / "index.html", ROOT / "engine/styles.css", ROOT / "engine/tailwind.css", *js_files]:
    for u in re.findall(r"https?://[^\s'\"<>)]+", f.read_text(encoding="utf-8")):
        if u != "http://www.w3.org/2000/svg":
            ext_urls.append(f"{f.relative_to(ROOT)}:{u}")

check(
    "1. Offline file:// & zero-CDN integrity",
    has_css and not has_module and len(ext_urls) == 0,
    f"css={has_css}, no_module={not has_module}, js_files={len(js_files)}, external_urls={len(ext_urls)}",
)

# 2. JS syntax check via node --check (if node available)
node_bin = shutil.which("node")
if node_bin:
    js_errs = []
    for jf in js_files:
        res = subprocess.run([node_bin, "--check", str(jf)], capture_output=True, text=True)
        if res.returncode != 0:
            js_errs.append(f"{jf.relative_to(ROOT)}: {res.stderr.strip()}")
    check(
        f"2. JS syntax check ({len(js_files)} engine + project scripts)",
        len(js_errs) == 0,
        "; ".join(js_errs) if js_errs else f"{len(js_files)}/{len(js_files)} clean",
    )
else:
    print("2. JS syntax check: SKIP (node not on PATH)")

# 3. Generic zero-trust DRC & sync check across all registered projects
res = subprocess.run([sys.executable, str(ROOT / "tools" / "verify_project.py"), "--all"], capture_output=True, text=True)
print(res.stdout.rstrip())
if res.stderr.strip():
    print(res.stderr.rstrip())
check("3. Hardware Lab multi-project DRC & sync", res.returncode == 0)

# 4. ATtiny85 firmware sketch alignment check
ino_path = ROOT / "firmware" / "heart_keychain_12led" / "heart_keychain_12led.ino"
if ino_path.exists():
    ino = ino_path.read_text(encoding="utf-8")
    ok_ino = ("NEO_RGB" in ino) and ("MODE_CAP[6] = {20, 77, 48, 28, 15, 10}" in ino)
    check("4. ATtiny85 firmware MODE_CAP & NEO_RGB alignment", ok_ino)

sys.exit(1 if failures else 0)
