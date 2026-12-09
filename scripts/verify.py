import ast
import math
import os
import re
import subprocess
import sys
from collections import defaultdict, deque

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

EXPECTED_SCRIPTS = [
    'simulator/config.js',
    'simulator/traces.js',
    'simulator/sketch.js',
    'simulator/inspector.js',
    'simulator/animation.js',
    'simulator/renderer.js',
    'simulator/world3d.js',
    'simulator/tutorial.js',
    'simulator/ui.js',
]

def read(rel_path):
    with open(os.path.join(ROOT, rel_path), encoding='utf-8') as f:
        return f.read()

failures = []

def check(name, ok, detail=''):
    status = 'PASS' if ok else 'FAIL'
    msg = f'{name}: {status}' + (f' ({detail})' if detail else '')
    print(msg)
    if not ok:
        failures.append(msg)

# 1. JS syntax check via node --check on all 8 simulator files
js_ok = True
js_errs = []
for rel in EXPECTED_SCRIPTS:
    res = subprocess.run(['node', '--check', os.path.join(ROOT, rel)], capture_output=True, text=True)
    if res.returncode != 0:
        js_ok = False
        js_errs.append(f'{rel}: {res.stderr.strip()}')
check(f'1. JS syntax (node --check on {len(EXPECTED_SCRIPTS)} simulator/*.js)', js_ok, '; '.join(js_errs) if js_errs else f'{len(EXPECTED_SCRIPTS)}/{len(EXPECTED_SCRIPTS)} clean')

# 2. index.html structure & file:// compatibility
index_html = read('index.html')
has_css = 'href="simulator/styles.css"' in index_html
has_module = 'type="module"' in index_html
script_matches = re.findall(r'<script\s+src="(simulator/[^"]+)"', index_html)
scripts_in_order = script_matches == EXPECTED_SCRIPTS
check(
    '2. index.html & file:// compatibility',
    has_css and not has_module and scripts_in_order,
    f'css={has_css}, no_module={not has_module}, scripts={len(script_matches)}/{len(EXPECTED_SCRIPTS)}'
)

# 3. DOM ID integrity across all simulator/*.js -> index.html
html_ids = set(re.findall(r'\bid="([^"]+)"', index_html))
missing_ids = []
checked_ids = set()
for rel in EXPECTED_SCRIPTS:
    src = read(rel)
    for m in re.findall(r"getElementById\('([^']+)'\)", src):
        checked_ids.add(m)
        if m not in html_ids:
            missing_ids.append(f'{rel}:{m}')
check(
    '3. DOM ID integrity',
    len(missing_ids) == 0,
    f'{len(checked_ids)}/{len(checked_ids)} found' if not missing_ids else f'missing={missing_ids}'
)

# 4. DRC verification for LEDS_12 and LEDS_10
config_js = read('simulator/config.js')
traces_js = read('simulator/traces.js')

def parse_leds(var_name):
    m = re.search(rf'const {var_name} = \[(.*?)\];', config_js, re.DOTALL)
    assert m, f'Could not find {var_name}'
    leds = []
    for line in m.group(1).splitlines():
        if 'idx:' not in line:
            continue
        idx = int(re.search(r'idx:\s*(\d+)', line).group(1))
        col = int(re.search(r'col:\s*(\d+)', line).group(1))
        row = int(re.search(r'row:\s*(\d+)', line).group(1))
        pins = {}
        for k in ('VDD', 'DIN', 'GND', 'DOUT'):
            pm = re.search(rf'{k}:\[(\d+),(\d+)\]', line)
            pins[k] = (int(pm.group(1)), int(pm.group(2)))
        leds.append({'idx': idx, 'col': col, 'row': row, 'pins': pins})
    return leds

def parse_comp_pins():
    m = re.search(r'const COMPONENTS = \{(.*?)\n  \};', config_js, re.DOTALL)
    block = m.group(1).split('backBatteryPack:')[0]
    coords = re.findall(r'coord:\s*\[(\d+),\s*(\d+)\]', block)
    return [(int(c), int(r)) for c, r in coords]

def parse_traces(is_12):
    m = re.search(r'if \(Sim\.state\.density === 12\) \{(.*?)\} else \{(.*?)\n    \}', traces_js, re.DOTALL)
    body = m.group(1) if is_12 else m.group(2)
    nets = {}
    for net in ('vcc', 'gnd', 'data', 'ctrl'):
        nm = re.search(rf'{net} = (\[.*?\]);', body, re.DOTALL)
        nets[net] = ast.literal_eval(nm.group(1))
    return nets

def run_drc(leds, comp_pins, traces):
    used = defaultdict(list)
    for l in leds:
        for pk, coord in l['pins'].items():
            used[coord].append(f'LED{l["idx"]}.{pk}')
    for c, r in comp_pins:
        used[(c, r)].append('COMP')
    collisions = {k: v for k, v in used.items() if len(v) > 1}

    min_dist = min(
        math.hypot((leds[i]['col'] - leds[j]['col']) * 2.54, (leds[i]['row'] - leds[j]['row']) * 2.54)
        for i in range(len(leds)) for j in range(i + 1, len(leds))
    )

    def connected(polylines, endpoints):
        adj = defaultdict(set)
        for poly in polylines:
            for a, b in zip(poly, poly[1:]):
                ta, tb = (a[0], a[1]), (b[0], b[1])
                adj[ta].add(tb)
                adj[tb].add(ta)
        start = endpoints[0]
        seen = {start}
        q = deque([start])
        while q:
            cur = q.popleft()
            for nxt in adj[cur]:
                if nxt not in seen:
                    seen.add(nxt)
                    q.append(nxt)
        return all(ep in seen for ep in endpoints)

    vcc_pts = [l['pins']['VDD'] for l in leds] + [(2, 14), (5, 12), (6, 12), (14, 15)]
    gnd_pts = [l['pins']['GND'] for l in leds] + [(10, 20), (12, 20), (14, 20), (14, 16), (3, 20), (5, 10), (9, 9)]
    vcc_ok = connected(traces['vcc'], vcc_pts)
    gnd_ok = connected(traces['gnd'], gnd_pts)
    data_ok = connected([traces['data'][0]], [(9, 12), (10, 12)]) and connected([traces['data'][1]], [(10, 9), leds[0]['pins']['DIN']])
    ctrl_ok = (
        connected([traces['ctrl'][0]], [(7, 20), (7, 19)]) and
        connected([traces['ctrl'][1]], [(8, 19), (2, 17)]) and
        connected([traces['ctrl'][2]], [(3, 18), (7, 9)]) and
        connected([traces['ctrl'][3]], [(12, 18), (8, 9)])
    )
    # Ensure ZERO back wires pass through the interior of the already-soldered DIP-8 socket (Cols 6..9, Rows 9..12)
    socket_cross = False
    for net_polys in traces.values():
        for poly in net_polys:
            for a, b in zip(poly, poly[1:]):
                for k in range(1, 10):
                    t = k / 10.0
                    c = a[0] + (b[0] - a[0]) * t
                    r = a[1] + (b[1] - a[1]) * t
                    if 5.8 <= c <= 9.2 and 9.2 <= r <= 11.8:
                        socket_cross = True
    return len(collisions) == 0, min_dist, vcc_ok and gnd_ok and data_ok and ctrl_ok and (not socket_cross)

comp_pins = parse_comp_pins()
leds_12 = parse_leds('LEDS_12')
leds_10 = parse_leds('LEDS_10')
ok12_col, min12, net12 = run_drc(leds_12, comp_pins, parse_traces(True))
ok10_col, min10, net10 = run_drc(leds_10, comp_pins, parse_traces(False))
check('4a. DRC LEDS_12', len(leds_12) == 12 and ok12_col and net12 and abs(min12 - 7.18) < 0.02, f'min={min12:.2f} mm, nets={net12}')
check('4b. DRC LEDS_10', len(leds_10) == 10 and ok10_col and net10 and abs(min10 - 9.16) < 0.02, f'min={min10:.2f} mm, nets={net10}')

# 5. Firmware check (simulator/sketch.js and firmware/heart_keychain_12led/heart_keychain_12led.ino)
sketch_js = read('simulator/sketch.js')
ino_rel = os.path.join('firmware', 'heart_keychain_12led', 'heart_keychain_12led.ino')
ino_code = read(ino_rel)
fw_tokens = ['SIN16', '>> 8', 'NEO_RGB', 'NEO_GRB', 'MODE_CAP', 'MODE_BTN_PIN', 'COLOR_BTN_PIN']
sketch_ok = all(t in sketch_js for t in fw_tokens) and 'sinf(' not in sketch_js and 'float' not in sketch_js
ino_ok = all(t in ino_code for t in fw_tokens) and 'sinf(' not in ino_code and 'float' not in ino_code
check('5. Firmware pure-integer checks (sketch.js + .ino)', sketch_ok and ino_ok, f'sketch={sketch_ok}, ino={ino_ok}')

# 6. Tutorial correctness checks
tut_js = read('simulator/tutorial.js')
tut_steps = re.findall(r'^\s+id:\s*(\d+),', tut_js, re.MULTILINE)
no_hardcoded = ('BOARD_X' not in tut_js) and ('PITCH = 37' not in tut_js) and ('Sim.holePos' in tut_js)
no_bad_text = ('left in Back view' not in tut_js) and ('06S (Battery +)' not in tut_js)
pin_coords = [(int(c), int(r)) for c, r in re.findall(r'pinItem\((\d+),\s*(\d+)', tut_js)]
bounds_ok = all(1 <= c <= 14 and 1 <= r <= 20 for c, r in pin_coords) and len(pin_coords) > 0
check(
    '6. Tutorial correctness (21 steps, holePos, orientation/pinout fixes)',
    len(tut_steps) == 21 and no_hardcoded and no_bad_text and bounds_ok,
    f'steps={len(tut_steps)}, no_hardcoded={no_hardcoded}, no_bad_text={no_bad_text}, bounds={bounds_ok} ({len(pin_coords)} coords)'
)

# 7. Archive, repo hygiene, docs & zero-PII check
arch_path = os.path.join(ROOT, 'archive', '18_led_max_density_heart_keychain_perfboard_simulator.html')
arch_size = os.path.getsize(arch_path) if os.path.exists(arch_path) else -1
hygiene_ok = all(os.path.exists(os.path.join(ROOT, f)) for f in ['.editorconfig', '.gitignore', 'LICENSE', 'docs/bom.md', 'docs/electrical.md', 'docs/firmware.md', 'docs/assembly.md'])

readme = read('README.md')
electrical = read('docs/electrical.md')
bom = read('docs/bom.md')
req_coords = ['06I–09L', '05J–05L', '10I–10L', '02N–02Q', '14O', '14P', '01R–03T', '06S–08S', '12R–14T', '07T', '10T']
docs_ok = (
    'heart_keychain_max_safe_simulator.html' not in readme
    and 'index.html' in readme
    and 'firmware/heart_keychain_12led/heart_keychain_12led.ino' in readme
    and all(rc in electrical for rc in req_coords)
    and 'ATtiny85-20U' in bom
)

pii_patterns = [r'\b01[0125]\d{8}\b', r'[A-Za-z0-9._%+-]+@(?:gmail|yahoo|outlook|hotmail)\.[A-Za-z]{2,}', r'[\u0600-\u06FF]']
pii_hits = []
for dirpath, _, filenames in os.walk(ROOT):
    if '.git' in dirpath:
        continue
    for fn in filenames:
        if fn == 'verify.py':
            continue
        fp = os.path.join(dirpath, fn)
        try:
            content = open(fp, encoding='utf-8').read()
        except Exception:
            continue
        for pat in pii_patterns:
            if re.search(pat, content):
                pii_hits.append(f'{fn}:{pat}')

check(
    '7. Archive (121675 B), hygiene, docs & zero PII',
    arch_size == 121675 and hygiene_ok and docs_ok and len(pii_hits) == 0,
    f'arch_size={arch_size}, hygiene={hygiene_ok}, docs={docs_ok}, pii_hits={pii_hits}'
)

if failures:
    print(f'\nFAILED ({len(failures)} check(s))')
    sys.exit(1)
print('\nALL 7 VERIFICATION SUITES PASSED!')
