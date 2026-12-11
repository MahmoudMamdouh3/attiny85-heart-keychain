import json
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

PITCH_MM = 2.54
ROW_LABELS = 'ABCDEFGHIJKLMNOPQRST'


def read(rel_path):
    with open(os.path.join(ROOT, rel_path), encoding='utf-8') as f:
        return f.read()


def mm_x(c):
    return (c - 7.5) * PITCH_MM


def mm_y(r):
    return (10.5 - r) * PITCH_MM


def dist_pt_seg(px, py, ax, ay, bx, by):
    dx, dy = bx - ax, by - ay
    l2 = dx * dx + dy * dy
    if l2 < 1e-9:
        return math.hypot(px - ax, py - ay)
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / l2))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


failures = []


def check(name, ok, detail=''):
    status = 'PASS' if ok else 'FAIL'
    msg = f'{name}: {status}' + (f' ({detail})' if detail else '')
    print(msg)
    if not ok:
        failures.append(msg)


# 1. JS syntax check via node --check on all 9 simulator files
js_ok = True
js_errs = []
for rel in EXPECTED_SCRIPTS:
    res = subprocess.run(['node', '--check', os.path.join(ROOT, rel)], capture_output=True, text=True)
    if res.returncode != 0:
        js_ok = False
        js_errs.append(f'{rel}: {res.stderr.strip()}')
check(
    f'1. JS syntax (node --check on {len(EXPECTED_SCRIPTS)} simulator/*.js)',
    js_ok,
    '; '.join(js_errs) if js_errs else f'{len(EXPECTED_SCRIPTS)}/{len(EXPECTED_SCRIPTS)} clean',
)

# 2. index.html structure, offline CSS coverage & file:// compatibility
index_html = read('index.html')
has_css = 'href="simulator/styles.css"' in index_html and 'href="simulator/tailwind.css"' in index_html
has_module = 'type="module"' in index_html
script_matches = re.findall(r'<script\s+src="(simulator/[^"]+)"', index_html)
scripts_in_order = script_matches == EXPECTED_SCRIPTS
external_urls = []
for rel in ['index.html', 'simulator/styles.css', 'simulator/tailwind.css'] + EXPECTED_SCRIPTS:
    for u in re.findall(r'https?://[^\s\'"<>)]+', read(rel)):
        if u != 'http://www.w3.org/2000/svg':
            external_urls.append(f'{rel}:{u}')
check(
    '2. index.html & offline file:// compatibility',
    has_css and not has_module and scripts_in_order and len(external_urls) == 0,
    f'css={has_css}, no_module={not has_module}, scripts={len(script_matches)}/{len(EXPECTED_SCRIPTS)}, external_urls={len(external_urls)}',
)

# 3. DOM ID integrity & offline CSS class coverage
html_ids = set(re.findall(r'\bid="([^"]+)"', index_html))
missing_ids = []
checked_ids = set()
for rel in EXPECTED_SCRIPTS:
    src = read(rel)
    for m in re.findall(r"getElementById\('([^']+)'\)", src):
        checked_ids.add(m)
        if m not in html_ids:
            missing_ids.append(f'{rel}:{m}')

css_all = read('simulator/tailwind.css') + '\n' + read('simulator/styles.css')
defined_classes = set()
for block in re.findall(r'([^{}]+)\{', css_all):
    if '@' in block:
        block = block.split('\n')[-1]
    for m in re.finditer(r'\.((?:\\.|[A-Za-z0-9_-])+)', block):
        defined_classes.add(re.sub(r'\\(.)', r'\1', m.group(1)))

hook_classes = {
    'density-btn', 'view-btn', 'lab-tab', 'tab-panel', 'pattern-btn',
    'order-btn', 'world-cam-btn', 'front-led-group', 'dark', 'tut-header',
    'tut-footer', 'tut-step-instr', 'tut-open', 'tutorial-active',
    'tutorial-minimized',
}
used_classes = set()
for rel in ['index.html'] + EXPECTED_SCRIPTS:
    src = read(rel)
    for m in re.finditer(r'(?:class=|className\s*=\s*)[\'"`]([^\'"`$]+?)[\'"`]', src):
        for tok in m.group(1).split():
            if tok and '${' not in tok and not tok.startswith('<') and not tok.endswith(':'):
                used_classes.add(tok)
missing_css = [
    c for c in sorted(used_classes)
    if c not in defined_classes and c not in hook_classes and not c.startswith('tutorial-') and c not in css_all
]
check(
    '3. DOM ID integrity & offline CSS coverage',
    len(missing_ids) == 0 and len(missing_css) == 0,
    f'ids={len(checked_ids)}/{len(checked_ids)}, missing_css={missing_css}',
)

# 4. Strict Graph-Theory DRC, Chirality, Socket & Foreign-Pad Clearance (loaded live via Node)
extract_js = f"""
const fs = require('fs');
global.window = {{}};
eval(fs.readFileSync({json.dumps(os.path.join(ROOT, 'simulator/config.js'))}, 'utf8'));
eval(fs.readFileSync({json.dumps(os.path.join(ROOT, 'simulator/traces.js'))}, 'utf8'));
eval(fs.readFileSync({json.dumps(os.path.join(ROOT, 'simulator/sketch.js'))}, 'utf8'));
const S = window.HeartSim;
S.state.density = 12;
const t12 = S.getTraceSets();
S.state.density = 10;
const t10 = S.getTraceSets();
console.log(JSON.stringify({{
  LEDS_12: S.LEDS_12,
  LEDS_10: S.LEDS_10,
  FRONT_BRIDGES: S.FRONT_BRIDGES,
  COMPONENTS: S.COMPONENTS,
  MODE_SAFE_PCT: S.MODE_SAFE_PCT,
  PATTERNS: S.PATTERNS,
  ALL_CYCLE_COLORS: S.ALL_CYCLE_COLORS,
  MCU_IDLE_MA: S.MCU_IDLE_MA,
  LED_IDLE_MA: S.LED_IDLE_MA,
  t12, t10,
  genIno12: S.generateSketch(12, 255, 15, 115, 'NEO_RGB'),
}}));
"""
sim_data = json.loads(subprocess.check_output(['node', '-e', extract_js], text=True))


def run_strict_drc(density, leds, traces):
    comps = sim_data['COMPONENTS']
    bridges = sim_data['FRONT_BRIDGES']

    # 4.1 Pad collisions
    used = defaultdict(list)
    for l in leds:
        for pk, coord in l['pins'].items():
            used[tuple(coord)].append(f"LED{l['idx']}.{pk}")
    for ck, comp in comps.items():
        if ck == 'backBatteryPack':
            continue
        for p in comp['pins']:
            used[tuple(p['coord'])].append(f"{ck}.{p['label']}")
    for br in bridges:
        if br['to'][1] == 8:
            used[tuple(br['to'])].append(f"BR.{br['id']}")
    collisions = {k: v for k, v in used.items() if len(v) > 1}

    # 4.2 LED bend chirality (all must be CW: DIN -> GND -> DOUT -> VDD from Front) & spacing
    chirality_ok = True
    for l in leds:
        c0, r0 = l['col'], l['row']
        p2n = {tuple(v): k for k, v in l['pins'].items()}
        cw = [p2n[(c0, r0)], p2n[(c0 + 1, r0)], p2n[(c0 + 1, r0 + 1)], p2n[(c0, r0 + 1)]]
        i_din = cw.index('DIN')
        if cw[i_din:] + cw[:i_din] != ['DIN', 'GND', 'DOUT', 'VDD']:
            chirality_ok = False
    min_dist = min(
        math.hypot((leds[i]['col'] - leds[j]['col']) * PITCH_MM, (leds[i]['row'] - leds[j]['row']) * PITCH_MM)
        for i in range(len(leds)) for j in range(i + 1, len(leds))
    )

    # 4.3 Expected net per occupied pad
    expected_net = {}
    for l in leds:
        expected_net[tuple(l['pins']['VDD'])] = 'VCC'
        expected_net[tuple(l['pins']['GND'])] = 'GND'
        expected_net[tuple(l['pins']['DIN'])] = f"DATA_{l['idx']}"
        expected_net[tuple(l['pins']['DOUT'])] = f"DATA_{l['idx'] + 1}" if l['idx'] < density - 1 else 'NC_LAST_DOUT'
    expected_net.update({
        (6, 9): 'NC_RST', (7, 9): 'MODE_SIG', (7, 8): 'MODE_SIG',
        (8, 9): 'COLOR_SIG', (8, 8): 'COLOR_SIG', (9, 9): 'GND', (9, 8): 'GND',
        (9, 12): 'PB0_PRE_R', (8, 12): 'NC_PB1', (7, 12): 'NC_PB2', (6, 12): 'VCC',
        (5, 10): 'GND', (5, 12): 'VCC', (10, 9): 'DATA_0', (10, 12): 'PB0_PRE_R',
        (2, 14): 'VCC', (2, 17): 'SW_6V', (14, 15): 'VCC', (14, 16): 'GND',
        (7, 20): 'RAW_6V', (10, 20): 'GND',
        (1, 18): 'MODE_SIG', (4, 18): 'MODE_SIG', (1, 20): 'GND', (4, 20): 'GND',
        (6, 19): 'NC_SW_OFF', (7, 19): 'RAW_6V', (8, 19): 'SW_6V',
        (11, 18): 'COLOR_SIG', (14, 18): 'COLOR_SIG', (11, 20): 'GND', (14, 20): 'GND',
    })

    adj = defaultdict(set)
    for br in bridges:
        a, b = tuple(br['from']), tuple(br['to'])
        adj[a].add(b)
        adj[b].add(a)
    for a, b in [((1, 18), (4, 18)), ((1, 20), (4, 20)), ((11, 18), (14, 18)), ((11, 20), (14, 20))]:
        adj[a].add(b)
        adj[b].add(a)

    sock_x0, sock_x1 = mm_x(7.5) - 5.08, mm_x(7.5) + 5.08
    sock_y0, sock_y1 = mm_y(10.5) - 5.08, mm_y(10.5) + 5.08
    mid_air = 0
    sock_touches = 0
    fpad_hits = 0
    for polys in traces.values():
        for poly in polys:
            if tuple(poly[0]) not in expected_net or tuple(poly[-1]) not in expected_net:
                mid_air += 1
            seg_net = expected_net.get(tuple(poly[0]))
            poly_set = {tuple(v) for v in poly}
            for a, b in zip(poly, poly[1:]):
                ta, tb = (a[0], a[1]), (b[0], b[1])
                adj[ta].add(tb)
                adj[tb].add(ta)
                ax, ay, bx, by = mm_x(a[0]), mm_y(a[1]), mm_x(b[0]), mm_y(b[1])
                for k in range(41):
                    t = k / 40.0
                    px, py = ax + (bx - ax) * t, ay + (by - ay) * t
                    if sock_x0 - 0.275 <= px <= sock_x1 + 0.275 and sock_y0 - 0.275 <= py <= sock_y1 + 0.275:
                        sock_touches += 1
                        break
                for pad_coord, pad_net in expected_net.items():
                    if pad_coord == ta or pad_coord == tb:
                        continue
                    if pad_net == seg_net and pad_coord in poly_set:
                        continue
                    if dist_pt_seg(mm_x(pad_coord[0]), mm_y(pad_coord[1]), ax, ay, bx, by) < 1.125:
                        fpad_hits += 1

    seen = set()
    net_comps = defaultdict(int)
    shorts = 0
    for node in expected_net:
        if node in seen:
            continue
        q = deque([node])
        seen.add(node)
        comp = set()
        while q:
            u = q.popleft()
            if u in expected_net:
                comp.add(u)
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    q.append(v)
        nets_here = {expected_net[n] for n in comp}
        if len(nets_here) > 1:
            shorts += 1
        for net in nets_here:
            net_comps[net] += 1
    opens = sum(1 for c in net_comps.values() if c > 1)
    ok = (
        len(collisions) == 0 and chirality_ok and shorts == 0 and opens == 0
        and mid_air == 0 and sock_touches == 0 and fpad_hits == 0
    )
    detail = f'min={min_dist:.2f} mm, col={len(collisions)}, shorts={shorts}, opens={opens}, sock={sock_touches}, fpad={fpad_hits}, chiral={chirality_ok}'
    return ok, min_dist, detail


ok12, min12, det12 = run_strict_drc(12, sim_data['LEDS_12'], sim_data['t12'])
ok10, min10, det10 = run_strict_drc(10, sim_data['LEDS_10'], sim_data['t10'])
check('4a. Strict DRC LEDS_12', ok12 and abs(min12 - 7.18) < 0.02, det12)
check('4b. Strict DRC LEDS_10', ok10 and abs(min10 - 9.16) < 0.02, det10)

# 5. Firmware pure-integer, byte-for-byte sketch.js parity & 108-combo CR2032 physics check
sketch_js = read('simulator/sketch.js')
ino_code = read('firmware/heart_keychain_12led/heart_keychain_12led.ino')
fw_tokens = ['SIN16', '>> 16', 'NEO_RGB', 'NEO_GRB', 'MODE_CAP', 'MODE_BTN_PIN', 'COLOR_BTN_PIN', 'B.O.D. Enabled (2.7V)']
sketch_ok = all(t in sketch_js for t in fw_tokens) and 'sinf(' not in sketch_js and 'float' not in sketch_js
ino_ok = all(t in ino_code for t in fw_tokens) and 'sinf(' not in ino_code and 'float' not in ino_code
parity_ok = ino_code.replace('\r\n', '\n').rstrip('\n') == sim_data['genIno12'].replace('\r\n', '\n').rstrip('\n')

SIN16 = [0, 50, 98, 142, 180, 212, 236, 250, 255, 250, 236, 212, 180, 142, 98, 50]
worst_avg = 0.0
min_vfr_pk = 9.0
min_vmid_pk = 9.0
for n in (12, 10):
    idle = n * sim_data['LED_IDLE_MA'] + sim_data['MCU_IDLE_MA']
    half = n // 2
    caps = [round(sim_data['MODE_SAFE_PCT'][str(n)][p] / 100.0 * 255) for p in sim_data['PATTERNS']]
    for mi in range(6):
        period = {0: 1350, 1: 64 * 45, 2: n * 90, 3: n * 95, 4: (half + 6) * 130, 5: 100}[mi]
        for col in sim_data['ALL_CYCLE_COLORS']:
            R, G, B = col['r'], col['g'], col['b']
            frames = []
            for ms in range(0, period, 20):
                tr = tg = tb = 0
                for i in range(n):
                    sym = i if i <= half else (n - i)
                    if mi == 0:
                        p = ms % 1350
                        if p < 180:
                            lvl = 32 + ((SIN16[(p * 16) // 180] * 223) >> 8)
                        elif 260 <= p < 460:
                            lvl = 32 + ((SIN16[((p - 260) * 16) // 200] * 170) >> 8)
                        else:
                            lvl = 32
                    elif mi == 1:
                        idx = (((ms // 45) & 0xFF) + i * 19) & 0x3F
                        if idx < 16:
                            w = SIN16[idx]
                            sq = (w * w) >> 8
                            lvl = 10 + ((((sq * sq) >> 8) * 245) >> 8)
                        else:
                            lvl = 10
                    elif mi == 2:
                        h = (ms // 90) % n
                        d = (h + n - i) % n
                        lvl = (255 - d * 85) if d < 3 else 10
                    elif mi == 3:
                        h1 = (ms // 95) % n
                        h2 = (h1 + half) % n
                        d1 = (h1 + n - i) % n
                        d2 = (h2 + n - i) % n
                        lvl = max((255 - d1 * 85) if d1 < 3 else 14, (255 - d2 * 85) if d2 < 3 else 14)
                    elif mi == 4:
                        step = (ms // 130) % (half + 6)
                        lvl = 255 if (sym <= step <= half + 3) else 20
                    else:
                        lvl = 255
                    prod = lvl * caps[mi]
                    tr += (R * prod + 32768) >> 16
                    tg += (G * prod + 32768) >> 16
                    tb += (B * prod + 32768) >> 16
                frames.append(idle + ((tr + tg + tb) / 255.0) * 20.0)
            avg_ma = sum(frames) / len(frames)
            pk_ma = max(frames)
            worst_avg = max(worst_avg, avg_ma)
            min_vfr_pk = min(min_vfr_pk, 6.0 - 0.72 - pk_ma * 0.030)
            min_vmid_pk = min(min_vmid_pk, 5.8 - 0.71 - pk_ma * 0.050)
physics_ok = worst_avg <= 32.0 and min_vfr_pk >= 3.90 and min_vmid_pk >= 2.75
check(
    '5. Firmware pure-integer, sketch.js parity & 108-combo CR2032 physics',
    sketch_ok and ino_ok and parity_ok and physics_ok,
    f'parity={parity_ok}, max_avg={worst_avg:.2f} mA, min_Vfr_pk={min_vfr_pk:.2f} V, min_Vmid_pk={min_vmid_pk:.2f} V',
)

# 6. Tutorial correctness (21 steps, bounds, back-print math, zero stale coords)
tut_js = read('simulator/tutorial.js')
tut_steps = re.findall(r'^\s+id:\s*(\d+),', tut_js, re.MULTILINE)
no_hardcoded = ('BOARD_X' not in tut_js) and ('PITCH = 37' not in tut_js) and ('Sim.holePos' in tut_js)
no_bad_text = (
    'left in Back view' not in tut_js
    and '06S (Battery +)' not in tut_js
    and '01R–03T' not in tut_js
    and '12R–14T' not in tut_js
)
pin_coords = [(int(c), int(r)) for c, r in re.findall(r'pinItem\((\d+),\s*(\d+)', tut_js)]
bounds_ok = all(1 <= c <= 14 and 1 <= r <= 20 for c, r in pin_coords) and len(pin_coords) > 0

pair_pat = re.compile(r'\b((?:0[1-9]|1[0-4])[A-T])\b(?:(?!(?:0[1-9]|1[0-4])[A-T])[^.\n;]){0,20}?[\(\[]Back(?:\s+print)?[:\s]+`?((?:0[1-9]|1[0-4])[A-T])`?(?!\s*,)', re.IGNORECASE)
back_print_errs = []
for rel in ['README.md', 'docs/electrical.md', 'docs/assembly.md', 'simulator/config.js', 'simulator/tutorial.js']:
    for ln, line in enumerate(read(rel).splitlines(), 1):
        for m in pair_pat.finditer(line):
            fc, bc = m.group(1), m.group(2)
            exp = fc[:2] + ROW_LABELS[19 - ROW_LABELS.index(fc[2])]
            if bc != exp:
                back_print_errs.append(f'{rel}:{ln} {fc}!={bc}(exp {exp})')

check(
    '6. Tutorial & coordinate Back-print consistency (21 steps)',
    len(tut_steps) == 21 and no_hardcoded and no_bad_text and bounds_ok and len(back_print_errs) == 0,
    f'steps={len(tut_steps)}, coords={len(pin_coords)}, back_print_errs={back_print_errs}',
)

# 7. Archive, repo hygiene, cross-doc sync, BOM arithmetic, LF line endings & zero PII
arch_path = os.path.join(ROOT, 'archive', '18_led_max_density_heart_keychain_perfboard_simulator.html')
arch_size = os.path.getsize(arch_path) if os.path.exists(arch_path) else -1
hygiene_ok = all(
    os.path.exists(os.path.join(ROOT, f))
    for f in ['.editorconfig', '.gitignore', 'LICENSE', 'docs/bom.md', 'docs/electrical.md', 'docs/firmware.md', 'docs/assembly.md']
)

readme = read('README.md')
electrical = read('docs/electrical.md')
bom = read('docs/bom.md')
fw_doc = read('docs/firmware.md')
asm_doc = read('docs/assembly.md')

req_coords = ['06I–09L', '05J–05L', '10I–10L', '02N–02Q', '14O', '14P', '01R–04T', '06S–08S', '11R–14T', '07T', '10T', '07H', '08H', '09H']
stale_doc_hits = []
for rel, txt in [('README.md', readme), ('docs/bom.md', bom), ('docs/electrical.md', electrical), ('docs/firmware.md', fw_doc), ('docs/assembly.md', asm_doc)]:
    for bad in ['01R–03T', '12R–14T', '41/255', '180 ms debounce', 'Tilted flat', 'Bend flat inside the center bay']:
        if bad in txt:
            stale_doc_hits.append(f'{rel}:{bad}')

# BOM Section 2 arithmetic check (Owned - Allocated = Spare)
sec2 = bom.split('## 2.')[1].split('## 3.')[0]
bom_math_errs = []
for line in sec2.splitlines():
    if line.startswith('|') and not line.startswith('| ---') and not line.startswith('| Component'):
        cols = [c.strip() for c in line.strip('|').split('|')]
        if abs((float(cols[1]) - float(cols[2])) - float(cols[3])) > 1e-6:
            bom_math_errs.append(cols[0])

docs_ok = (
    'heart_keychain_max_safe_simulator.html' not in readme
    and 'index.html' in readme
    and 'firmware/heart_keychain_12led/heart_keychain_12led.ino' in readme
    and all(rc in electrical for rc in req_coords)
    and 'ATtiny85-20U' in bom
    and 'B.O.D. Enabled (2.7V)' in fw_doc
    and 'NEO_RGB' in fw_doc
    and '01R–04T' in asm_doc
    and '11R–14T' in asm_doc
    and len(stale_doc_hits) == 0
    and len(bom_math_errs) == 0
)

pii_patterns = [r'\b01[0125]\d{8}\b', r'[A-Za-z0-9._%+-]+@(?:gmail|yahoo|outlook|hotmail)\.[A-Za-z]{2,}', r'[\u0600-\u06FF]']
pii_hits = []
crlf_hits = []
for dirpath, _, filenames in os.walk(ROOT):
    if '.git' in dirpath or 'Drafts' in dirpath:
        continue
    for fn in filenames:
        if fn == 'verify.py':
            continue
        fp = os.path.join(dirpath, fn)
        raw = open(fp, 'rb').read()
        if b'\r\n' in raw and 'archive' not in dirpath:
            crlf_hits.append(os.path.relpath(fp, ROOT))
        try:
            content = raw.decode('utf-8')
        except Exception:
            continue
        for pat in pii_patterns:
            if re.search(pat, content):
                pii_hits.append(f'{fn}:{pat}')

check(
    '7. Archive (121675 B), hygiene, cross-doc sync, BOM math, LF & zero PII',
    arch_size == 121675 and hygiene_ok and docs_ok and len(pii_hits) == 0 and len(crlf_hits) == 0,
    f'arch={arch_size}, docs={docs_ok}, stale={stale_doc_hits}, bom_math_errs={bom_math_errs}, crlf={crlf_hits}, pii={pii_hits}',
)

if failures:
    print(f'\nFAILED ({len(failures)} check(s))')
    sys.exit(1)
print('\nALL 7 VERIFICATION SUITES PASSED!')
