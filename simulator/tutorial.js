(function (Sim) {
  'use strict';

  // =========================================================================
  // INTERACTIVE 21-STEP BEGINNER-PROOF BUILD TUTORIAL ENGINE
  // =========================================================================
  const COLOR_HEX = {
    red:     '#ef4444',
    sky:     '#38bdf8',
    amber:   '#f59e0b',
    yellow:  '#fbbf24',
    purple:  '#c084fc',
    cyan:    '#22d3ee',
    emerald: '#34d399',
    slate:   '#94a3b8',
  };

  function pinItem(col, row, tag, color = 'cyan', face = null) {
    const item = {
      coord: [col, row],
      tag: tag || '',
      label: `${Sim.fmtCoord(col, row)}${tag ? ' ' + tag : ''}`,
      color,
    };
    if (face) item.face = face;
    return item;
  }

  function fmtDual(col, row) {
    return `<code>${Sim.fmtCoord(col, row)}</code> <span class="text-amber-300/90 font-mono text-[10.5px]">(Back print ${Sim.fmtBackCoord(col, row)})</span>`;
  }

  // Build the 21 ordered steps dynamically so LED count (12 or 10) always stays exact!
  function buildTutorialSteps() {
    const leds = Sim.activeLeds();
    const n = leds.length;
    const ledChainSummary = leds.slice(0, -1).map((l, i) => {
      const a = l.pins.DOUT;
      const b = leds[i + 1].pins.DIN;
      return `${Sim.fmtCoord(...a)}[${Sim.fmtBackCoord(...a)}]→${Sim.fmtCoord(...b)}[${Sim.fmtBackCoord(...b)}]`;
    }).join(', ');
    const ledVddList = leds.map(l =>
      `L${l.idx}:${Sim.fmtCoord(...l.pins.VDD)}[${Sim.fmtBackCoord(...l.pins.VDD)}]`
    ).join(', ');
    const ledGndList = leds.map(l =>
      `L${l.idx}:${Sim.fmtCoord(...l.pins.GND)}[${Sim.fmtBackCoord(...l.pins.GND)}]`
    ).join(', ');
    const led1Gnd = leds[1].pins.GND;
    const lastVdd = leds[n - 1].pins.VDD;
    const lastDout = leds[n - 1].pins.DOUT;
    const is12 = n === 12;
    const cap104NeighborNote = is12
      ? 'buries <code>LED 2</code>\'s Back pads (<code>04K</code>/<code>04L</code>) before Step 12'
      : 'crowds the left wiring channel in Col 04';
    const modeRouteCol = is12 ? '4.55' : '3.2';
    const colorRouteCol = is12 ? '10.5' : '11.6';
    const step18SketchRef = is12
      ? '<code>firmware/heart_keychain_12led/heart_keychain_12led.ino</code>'
      : 'the <strong>10-LED sketch copied from the ATtiny85 Sketch tab</strong> (do NOT upload the 12-LED standalone file!)';

    return [
      // ── STEP 1 ──
      {
        id: 1,
        title: 'Step 1 — Orient Your Blank 4×6 cm Perfboard & Bench Setup',
        side: 'front',
        stage: 'blank',
        hasPracticeRamp: true,
        tools: 'RELIFE 936 (320–335 °C) · Iron Stand (128×85×110 mm) · 35×50 + 55×55 mm Sponges · 60/40 0.8 mm Solder · Spare 3×7 or 2×8 cm FR-4 Board · Spare 330Ω Resistors & 30 AWG Wire · Goot CP-2515 Wick · Pro\'sKit DP-366D Pump · MECHANIC AD-223 Flux · Safety Glasses',
        holes: [],
        instr: `<p>Hold one of your <code>14×20</code> green <code>4×6 cm</code> FR-4 perfboards (<code>PY-4cm*6cm 22402A-18</code>) <strong>vertically (portrait)</strong> with the keychain coil &amp; split-ring at the <strong>TOP-LEFT corner (<code>01A</code>)</strong>.</p>
<p>This side facing you is the <strong>Front (Clean Showcase Face)</strong>: columns read left-to-right <code>01 → 14</code>, and rows read top-to-bottom <code>A → T</code> along both left and right edges.</p>
<p><strong>Factory Silkscreen Quirk:</strong> On your physical green PCB's Front Face, <strong>Column <code>06</code> is factory-misprinted upside-down as <code>90</code></strong> (right between <code>05</code> and <code>07</code> — right where ATtiny85 Pin 1/8 and PWR OFF sit! The simulator renders it upright as <code>06</code> on screen for readability). Count <code>05 → 06 ("90") → 07</code> carefully.</p>
<p><strong>First-Time Soldering Setup:</strong> Place your <code>RELIFE 936</code> in the weighted <code>128×85×110 mm</code> iron stand, dampen both sponges (<code>35×50 mm</code> in stand + <code>55×55 mm</code> on bench — damp, not dripping), set iron to <strong><code>320–335 °C</code></strong> for <code>60/40 0.8 mm</code> leaded solder, and tin the tip shiny silver.</p>`,
        tip: 'Rule for every shiny joint (~2s): touch iron to BOTH pad + leg (1s), feed 60/40 solder into the junction, pull solder away first, then iron, hold still 1s. Use the optional 20-minute confidence ramp below on a spare 3×7 / 2×8 cm board (or click Skip Warm-Up to jump straight into the build).',
        expect: 'Board held portrait, keychain coil at TOP-LEFT, columns 01→14 (noting Col 06 printed as "90"), rows A→T down both sides, all 280 pads clean and empty.',
        checkItems: [
          'Board is vertical (4×6 cm) with keychain coil at TOP-LEFT (01A corner)',
          'Noted factory print quirk: Front Col 06 is printed upside-down as "90"',
          'RELIFE 936 in stand at 320–335 °C, damp sponges ready (optional 20-min warm-up completed or skipped)',
        ],
      },
      // ── STEP 2 ──
      {
        id: 2,
        title: 'Step 2 — Flip to Back Face (Read the Real Silkscreen Quirks!)',
        side: 'back',
        stage: 'blank',
        tools: 'Visual Inspection Only (Board + Simulator Back View)',
        holes: [],
        instr: `<p>Flip the perfboard horizontally like turning a book page so the <strong>Back Face</strong> faces up:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li>The keychain coil is now at the <strong>TOP-RIGHT corner</strong>.</li>
  <li>The factory text <code>PY-4cm*6cm 2.54MM 22402A-18 dx</code> runs down the <strong>RIGHT edge</strong>.</li>
  <li>Columns are mirrored left-to-right: <code>14 → 01</code> (<strong>printed 180° upside-down</strong> along the top &amp; bottom edges; Col <code>01</code> is next to the keychain at TOP-RIGHT).</li>
  <li><strong>CRITICAL FACTORY SILKSCREEN NOTE:</strong> On your physical board's Back Face, columns <code>14→01</code> are printed upside-down and left-edge row letters are <strong>rotated 90° sideways AND run upside-down (<code>T</code> at top → <code>A</code> at bottom)</strong>! The simulator renders text upright on screen for clarity and shows <strong>BOTH</strong>: yellow <code>PRT</code> (matching your board's letter order <code>T→A</code>) and cyan <code>REF</code> (matching Front rows <code>A→T</code>). Every Back step below lists both!</li>
</ul>`,
        tip: 'Never flip the board vertically! Always verify: Keychain coil = TOP-RIGHT, "PY-4cm*6cm" = RIGHT edge, Col 14 = LEFT, Col 01 = RIGHT. Always double-check the yellow "Back print" coordinate before inserting or soldering!',
        expect: 'Keychain coil at TOP-RIGHT, "PY-4cm*6cm" on the RIGHT edge, physical columns 14→01 (upside-down print), and Back row "T" at top → "A" at bottom matching the yellow PRT column.',
        checkItems: [
          'Board flipped horizontally: keychain coil is at TOP-RIGHT',
          'Factory text "PY-4cm*6cm 2.54MM 22402A-18 dx" is on the RIGHT edge',
          'Verified Back columns 14→01 (upside-down print) and Back rows T (top) → A (bottom) match yellow PRT on screen',
        ],
      },
      // ── STEP 3 ──
      {
        id: 3,
        title: 'Step 3 — Back: 8-Pin DIP IC Socket (06I–09L, Horizontal)',
        side: 'back',
        stage: 'back-parts',
        tools: 'RELIFE 936 + Stand + 60/40 Solder · Masking Tape · Safety Glasses',
        holes: [
          pinItem(6, 9, 'P1·RST', 'slate'),
          pinItem(7, 9, 'P2·PB3', 'purple'),
          pinItem(8, 9, 'P3·PB4', 'purple'),
          pinItem(9, 9, 'P4·GND', 'sky'),
          pinItem(9, 12, 'P5·PB0', 'amber'),
          pinItem(8, 12, 'P6·PB1', 'slate'),
          pinItem(7, 12, 'P7·PB2', 'slate'),
          pinItem(6, 12, 'P8·VCC', 'red'),
        ],
        instr: `<p>Place the <strong>empty 8-pin DIP IC socket</strong> on the <strong>Back Face</strong> in the center bay (<code>06I–09L</code>), lying <strong>horizontally</strong> (4 cols × 2 rows):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>UPPER row — Front Row I (<span class="text-amber-300">printed Back row L</span>):</strong> <code>06</code> (Pin 1 RST), <code>07</code> (Pin 2 PB3/MODE), <code>08</code> (Pin 3 PB4/COLOR), <code>09</code> (Pin 4 GND)</li>
  <li><strong>LOWER row — Front Row L (<span class="text-amber-300">printed Back row I</span>):</strong> <code>06</code> (Pin 8 VCC), <code>07</code> (Pin 7 PB2), <code>08</code> (Pin 6 PB1), <code>09</code> (Pin 5 PB0/DATA)</li>
  <li><strong>Half-moon notch MUST point RIGHT in Back View</strong> (toward <code>Col 06</code> / the <code>PY-4cm*6cm</code> right edge)!</li>
</ul>
<p>Tape it flat with masking tape, flip to the empty Front Face, <strong>tack ONLY 1 corner pin first</strong>, check the socket sits dead flat and dead-straight against the Back (so it never crowds tight neighbors <code>0.1µF</code> at Col <code>05</code> or <code>330Ω</code> at Col <code>10</code>!), then solder all 8 pins cleanly from the Front.</p>
<p><strong>Why Front Breakout Bridges Matter:</strong> A real <code>10.16 × 10.16 mm</code> DIP-8 socket completely covers all 8 Back copper pads! In Steps 4, 5, and 8 we bridge all 5 active pins on the <strong>exposed Front Face</strong> to adjacent open pads (<code>05L</code>, <code>10L</code>, <code>07H</code>, <code>08H</code>, <code>09H</code>) so you NEVER have to touch your hot iron near the socket plastic in Phase 3!</p>`,
        tip: 'Keep the ATtiny85 chip OUT of the socket until Step 18! Checking flatness after just 1 corner pin makes it trivial to straighten if tilted.',
        expect: '8-pin socket sits dead flat horizontally on the Back between printed Back rows L (top) and I (bottom), notch pointing RIGHT toward Col 06. Front shows 8 tiny shiny silver dots.',
        checkItems: [
          'Socket placed horizontally in Cols 06–09, printed Back rows L (upper) & I (lower)',
          'Socket half-moon notch points RIGHT in Back View (Col 06 / PY-4cm*6cm side)',
          'Tacked 1 pin, verified flat, then soldered all 8 pins from Front with zero bridges',
          'ATtiny85 chip is still kept safely off the board',
        ],
      },
      // ── STEP 4 ──
      {
        id: 4,
        title: 'Step 4 — Back: 0.1µF (104) Ceramic Cap Upright + Front Bridge 05L↔06L',
        side: 'back',
        stage: 'back-parts',
        tools: 'Sunshine ST-14S Tweezers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses',
        holes: [
          pinItem(5, 10, 'GND', 'sky'),
          pinItem(5, 12, 'VCC', 'red'),
          pinItem(6, 12, 'P8↔05L', 'red'),
        ],
        instr: `<p>Take one <strong>0.1µF (100nF) ceramic disc capacitor</strong> marked <code>104</code> (orange/tan disc, non-polarized). Position it with <code>Sunshine ST-14S</code> tweezers from the <strong>Back Face</strong> in Column <code>05</code>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li>${fmtDual(5, 10)} → GND leg (will connect to Pin 4 breakout <code>09H</code> in Step 15)</li>
  <li>${fmtDual(5, 12)} → VCC leg (1 hole beside ATtiny Pin 8 VCC at <code>06L</code> / Back <code>06I</code>)</li>
</ul>
<p><strong>CRITICAL — LEAVE STANDING UPRIGHT!</strong> Do <strong>NOT</strong> bend this disc flat: bending inward collides into the DIP-8 socket wall, and bending outward toward Col 04 ${cap104NeighborNote}! Standing upright (~5.5 mm tall, 2.5 mm thick — a snug <code>~0.02 mm</code> kiss beside the DIP-8 wall and <code>+0.44 mm</code> clear of Col 04) clears BOTH the DIP-8 socket AND neighbors cleanly and stays well under the 7.5 mm ATtiny85.</p>
<p><strong>Front-Side VCC Bridge (<code>05L ↔ 06L</code>):</strong> Tape upright, flip to Front, solder <code>05J</code> and <code>05L</code>. <strong>BEFORE trimming the <code>05L</code> leg</strong>, bend its Front tail flat 1 hole sideways onto <code>06L</code> (DIP-8 Pin 8 VCC), solder flush onto <code>06L</code>, then trim both leads flush with your <code>Model 170</code> cutters (wear safety glasses — save the clipped lead off-cut for Step 8!).</p>`,
        tip: 'Bridging 05L↔06L on the Front Face creates the shortest possible decoupling path AND lets you solder the Back Red VCC wire cleanly to open pad 05L in Step 14 without ever melting the DIP-8 socket!',
        expect: '0.1µF disc stands straight upright at Col 05 (Back 05K & 05I) clearing both DIP-8 and Col 04; Front shows a neat flush silver bridge from 05L to 06L.',
        checkItems: [
          'Legs inserted into 05J (Back print 05K) and 05L (Back print 05I)',
          'Cap body left STANDING UPRIGHT (not bent toward DIP-8 or Col 04)',
          'Bridged Front tail of 05L flush onto 06L (Pin 8 VCC), soldered cleanly, trimmed flush & saved lead off-cut',
        ],
      },
      // ── STEP 5 ──
      {
        id: 5,
        title: 'Step 5 — Back: 330Ω 1/4W Resistor + Front Bridge 10L↔09L',
        side: 'back',
        stage: 'back-parts',
        tools: 'DT9205A Multimeter · TNI-U TU-506 Pliers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses',
        holes: [
          pinItem(10, 9, 'OUT→DIN', 'amber'),
          pinItem(10, 12, 'IN←PB0', 'amber'),
          pinItem(9, 12, 'P5↔10L', 'amber'),
        ],
        instr: `<p>Take one <strong>330Ω 1/4W blue 5-band metal-film resistor</strong> (<code>orange-orange-black-black-brown</code>, non-polarized). Verify on your <code>DT9205A</code> in the <code>2kΩ</code> range: it displays <strong><code>.325–.335</code></strong> (in kΩ! If your <code>DT9205A</code> variant omits a Hold button, read live while probing).</p>
<p>Because the <code>6.3 mm</code> resistor body is snug inside a 3-hole (<code>7.62 mm</code>) span (<code>0.66 mm</code> per side), use <code>TU-506</code> pliers to bend both leads 90° tightly right against the blue end caps, and insert from the <strong>Back Face</strong> into Column <code>10</code>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li>${fmtDual(10, 9)} → Data OUT side (routes to LED 0 DIN in Step 13)</li>
  <li>${fmtDual(10, 12)} → Data IN side (1 hole beside ATtiny Pin 5 PB0 at <code>09L</code> / Back <code>09I</code>)</li>
</ul>
<p><strong>Front-Side DATA Bridge (<code>10L ↔ 09L</code>):</strong> Tape flat, flip to Front, solder <code>10I</code> &amp; <code>10L</code>. <strong>BEFORE trimming the <code>10L</code> leg</strong>, bend its Front tail flat 1 hole sideways onto <code>09L</code> (DIP-8 Pin 5 PB0), solder flush onto <code>09L</code>, then trim both leads flush (save both stiff clipped lead off-cuts for Step 8!).</p>`,
        tip: 'Now PB0 (09L) is ALREADY permanently linked to 330Ω IN (10L) via the flush Front bridge — zero Back-side soldering against the socket plastic!',
        expect: 'Blue 330Ω resistor sits flat between 10I (Back 10L) and 10L (Back 10I); Front shows a neat flush silver bridge from 10L to 09L.',
        checkItems: [
          'Confirmed ~.325–.335 kΩ (~330 Ω) live on DT9205A (2kΩ range)',
          'Bent leads tightly 90° against end caps and seated flat in 10I (Back 10L) & 10L (Back 10I)',
          'Bridged Front tail of 10L flush onto 09L (Pin 5 PB0), trimmed flush & saved lead off-cuts',
        ],
      },
      // ── STEP 6 ──
      {
        id: 6,
        title: 'Step 6 — Back: 1N4007 Voltage-Drop Diode (02N & 02Q)',
        side: 'back',
        stage: 'back-parts',
        tools: 'TNI-U TU-506 Pliers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · DT9205A · Safety Glasses',
        holes: [
          pinItem(2, 14, 'K(Band)', 'red'),
          pinItem(2, 17, 'A(Black)', 'purple'),
        ],
        instr: `<p>Take one <strong>1N4007 DO-41 axial diode</strong>. <strong>POLARITY IS CRITICAL:</strong> find the <strong>silver/grey ring (Cathode K)</strong> at one end.</p>
<p>Bend its thick leads 90° with <code>TU-506</code> pliers and insert vertically from the <strong>Back Face</strong> into Column <code>02</code> (near the <strong>RIGHT edge</strong> in Back view, right beside <code>PY-4cm*6cm</code>):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>${fmtDual(2, 14)} (UPPER hole, toward keychain/top)</strong> ← <strong>Silver Cathode Band (K)</strong> facing UP</li>
  <li><strong>${fmtDual(2, 17)} (LOWER hole, toward bottom)</strong> ← <strong>Plain Black Anode (A)</strong> facing DOWN</li>
</ul>
<p>Seat it flat against the Back board, tape it, flip to Front, solder cleanly, and trim flush with <code>Model 170</code> cutters.</p>`,
        tip: 'Verify on DT9205A in Diode mode (read live — displays millivolts!): RED probe on 02Q (Back 02D), BLACK probe on 02N (Back 02G) must read ~500–700 (mV); reversed reads "1" (OL).',
        expect: '1N4007 seated flat at Col 02 (Back 02G & 02D) with silver stripe unmistakably pointing UP toward the keychain.',
        checkItems: [
          'Silver cathode stripe points UP into 02N (Back print 02G)',
          'Plain black anode end goes DOWN into 02Q (Back print 02D)',
          'Soldered on Front, trimmed flush, and DT9205A diode test reads ~500–700 mV forward',
        ],
      },
      // ── STEP 7 ──
      {
        id: 7,
        title: 'Step 7 — Back: 470µF 10V Cap (14O & 14P — Keep Upright Until Step 19!)',
        side: 'back',
        stage: 'back-parts',
        tools: 'Sunshine ST-14S Tweezers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses',
        holes: [
          pinItem(14, 15, '+ VCC', 'red'),
          pinItem(14, 16, '− GND', 'sky'),
        ],
        instr: `<p>Take your compact black <strong>470µF 10V (6×11 mm)</strong> electrolytic capacitor — <strong>DO NOT grab the larger 100µF 100V Rubycon caps</strong> from your spare stock! <strong>POLARITY IS CRITICAL:</strong></p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>${fmtDual(14, 15)} (UPPER hole)</strong> ← <strong>Longer leg (+)</strong> positive VCC side (NO stripe)</li>
  <li><strong>${fmtDual(14, 16)} (LOWER hole)</strong> ← <strong>Shorter leg (−)</strong> marked by the pale grey stripe down the black can</li>
</ul>
<p><strong>IMPORTANT BUILD-ORDER FIX:</strong> Leave <strong><code>~2.5 mm</code> of exposed lead clearance</strong> on the Back face so it can fold cleanly later, and <strong>LEAVE IT STANDING UPRIGHT FOR NOW!</strong> Do <strong>NOT</strong> fold it flat yet — folding it flat in Step 7 covers <code>Col 13</code> and blocks your Step 14 &amp; Step 15 wiring access! We will gently fold it 90° flat UPWARD along <code>Col 14</code> at Step 19 right after Phase 3 wiring is done.</p>
<p>Tape it upright, flip to Front, solder both legs cleanly, and trim flush with <code>Model 170</code> cutters.</p>`,
        tip: 'Leaving ~2.5 mm of lead slack underneath the black rubber bung lets you solder to 14O/14P easily in Steps 14–15 AND fold the can smoothly 90° UPWARD in Step 19 without stressing the Front joints!',
        expect: 'Compact 470µF 10V black cylinder stands upright at Col 14 (Back 14F + / 14E −) with ~2.5 mm lead slack; Col 13 and COLOR pads 14R–14T stay 100% open.',
        checkItems: [
          'Confirmed part is 470µF 10V (6×11 mm) — NOT 100µF 100V Rubycon!',
          'Long (+) leg in 14O (Back 14F); (−) stripe leg in 14P (Back 14E)',
          'Left ~2.5 mm lead slack, kept STANDING UPRIGHT for now, soldered on Front & trimmed flush',
        ],
      },
      // ── STEP 8 ──
      {
        id: 8,
        title: 'Step 8 — Front: Solder 3 DIP-8 Breakout Bridges (07H/08H/09H) & Inspect All 19 Front Dots',
        side: 'front',
        stage: 'front-dots',
        tools: 'TE-801 Magnifier (3.5X/12X, needs 3× AAA) · RELIFE 936 + 60/40 · 3 Clipped Lead Off-Cuts · Sunshine ST-14S · Model 170 Cutters · Goot CP-2515 + AD-223 + DP-366D',
        holes: [
          pinItem(7, 8, 'P2→07H', 'purple'), pinItem(8, 8, 'P3→08H', 'sky'), pinItem(9, 8, 'P4→09H', 'sky'),
          pinItem(7, 9, 'P2', 'purple'), pinItem(8, 9, 'P3', 'sky'), pinItem(9, 9, 'P4', 'sky'),
          pinItem(6, 9, 'P1', 'slate'), pinItem(7, 12, 'P7', 'slate'), pinItem(8, 12, 'P6', 'slate'), pinItem(6, 12, 'P8↔05L', 'red'), pinItem(9, 12, 'P5↔10L', 'amber'),
          pinItem(5, 10, 'C1', 'sky'), pinItem(5, 12, 'C1', 'red'),
          pinItem(10, 9, 'R1', 'amber'), pinItem(10, 12, 'R1', 'amber'),
          pinItem(2, 14, 'D1', 'red'), pinItem(2, 17, 'D1', 'purple'),
          pinItem(14, 15, 'C2+', 'red'), pinItem(14, 16, 'C2−', 'sky'),
        ],
        instr: `<p>Turn to the <strong>Front Face</strong> (keychain TOP-LEFT, rows <code>A → T</code>). Before mounting any Front parts, finish the final <strong>3 flush DIP-8 breakout bridges</strong> (so you NEVER have to solder against the socket plastic on the Back!):</p>
<ol class="list-decimal ml-4 space-y-1">
  <li>Take <strong>3 short (~6 mm) clipped resistor/cap leads</strong> saved from Steps 4–6 (or stripped <code>30 AWG</code> core).</li>
  <li>Push one piece through empty hole <strong><code>07H</code></strong> from the Back (leaving ~1.5 mm poking out the Back as a clean solder post), bend the Front end 1 hole DOWN flat onto <strong><code>07I</code></strong> (Pin 2 PB3), solder both pads flush on the Front, and trim!</li>
  <li>Repeat for <strong><code>08H ↔ 08I</code></strong> (Pin 3 PB4) and <strong><code>09H ↔ 09I</code></strong> (Pin 4 GND). Notice all 3 parallel vertical bridges stay separated by a full 0.84 mm gap!</li>
</ol>
<p>Now inspect the entire Front under your <code>TE-801</code> magnifier (<code>3.5X / 12X</code> — install <code>3× AAA</code> batteries for the LED lamp): verify all <strong>19 Front solder dots</strong> (<code>16</code> back-part pins + <code>3</code> Row-H breakout posts) and all <strong>5 tiny flush bridges</strong> (<code>06L↔05L</code>, <code>09L↔10L</code>, <code>07I↔07H</code>, <code>08I↔08H</code>, <code>09I↔09H</code>) are shiny silver with zero unintended bridges!</p>`,
        tip: 'Now is the easiest moment to fix any dull joint or unwanted bridge (tiny dot of AD-223 flux + Goot CP-2515 wick or Pro\'sKit DP-366D pump) while the Front is wide open! Beep-test that 07H↔08H and 08H↔09H are OPEN (no bridge between neighbors!).',
        expect: 'Front face stays super clean and flat with 19 trimmed silver dots (16 back-part pins + 3 Row-H breakout posts) plus 5 tidy 1-hole flush DIP-8 breakout links (05L↔06L, 10L↔09L, 07H↔07I, 08H↔08I, 09H↔09I) and zero shorts.',
        checkItems: [
          'Soldered 3 vertical Front breakout bridges: 07H↔07I, 08H↔08I, and 09H↔09I (posts protruding ~1.5 mm on Back)',
          'Confirmed Steps 4–5 bridges (05L↔06L and 10L↔09L) + all 19 Front dots (16 back-part + 3 breakout) under TE-801 magnifier',
          'Verified with DT9205A: 07H↔08H and 08H↔09H are OPEN (no sideways solder bridges!)',
        ],
      },
      // ── STEP 9 ──
      {
        id: 9,
        title: 'Step 9 — Front: MODE Push Button (01R–04T · 7.62×5.08 mm Natural Fit)',
        side: 'front',
        stage: 'front-controls',
        tools: 'DT9205A Multimeter · TNI-U TU-506 Pliers · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses',
        holes: [
          pinItem(1, 18, 'SIG', 'purple'),
          pinItem(4, 18, 'SIG', 'purple'),
          pinItem(1, 20, 'GND', 'sky'),
          pinItem(4, 20, 'GND', 'sky'),
        ],
        instr: `<p>Pick one <strong>4-pin through-hole <code>6×6×5.5 mm</code> tactile switch</strong> (<strong>DO NOT</strong> grab your 2-pin, right-angle, SMD <code>TS-6029A</code>, or giant <code>12×12</code> OMRON switches!). First beep-test it on <code>DT9205A</code> to confirm which two leg pairs <strong>ALWAYS beep</strong> unpressed.</p>
<p><strong>Natural Mechanical Fit (<code>01R–04T</code>):</strong> A <code>6×6 mm</code> switch has <code>6.5 × 4.5 mm</code> leg spacing (exact breadboard trench width!). Gently nudge its legs slightly outward with <code>TU-506</code> pliers so they drop stress-free into the <strong><code>7.62 × 5.08 mm</code></strong> span at <strong>Front bottom-left (<code>01R–04T</code>)</strong>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><code>01R</code> &amp; <code>04R</code> = always-bridged SIG pair (top row)</li>
  <li><code>01T</code> &amp; <code>04T</code> = always-bridged GND pair (bottom row)</li>
</ul>
<p>Seat flat on the Front Face, flip to Back, tack 1 leg first to check squareness, solder all 4 legs, and <strong>trim <code>01T</code> dead flat</strong> with <code>Model 170</code> cutters (corner M2 hex nut sits just <code>0.35 mm</code> away in Step 21!).</p>`,
        tip: 'Rotating the button 90° permanently shorts SIG to GND! Always confirm 04R↔04T is OPEN unpressed and BEEPS only while pressed.',
        expect: 'MODE button sits dead flat and stress-free at Front bottom-left (01R–04T); 01T Back joint trimmed ultra-flat for M2 nut clearance.',
        checkItems: [
          'Confirmed part is 4-pin through-hole 6×6×5.5 mm (NOT 2-pin/SMD/right-angle/OMRON)',
          'Beep-tested: 01R↔04R & 01T↔04T always beep; 04R↔04T beeps ONLY while held',
          'Seated flat at 01R–04T, soldered on Back, trimmed flush (01T dead flat!)',
        ],
      },
      // ── STEP 10 ──
      {
        id: 10,
        title: 'Step 10 — Front: PWR ON/OFF Slide Switch (06S–08S)',
        side: 'front',
        stage: 'front-controls',
        tools: 'DT9205A Multimeter · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses',
        holes: [
          pinItem(6, 19, 'OFF(NC)', 'cyan'),
          pinItem(7, 19, 'COM', 'purple'),
          pinItem(8, 19, 'ON(+V)', 'purple'),
        ],
        instr: `<p>Insert your <strong>SS12D00G3 3-pin SPDT slide switch</strong> on the <strong>Front bottom-center (<code>06S–08S</code>)</strong> (remember Front Col <code>06</code> is misprinted as <code>90</code>!):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><code>06S</code> = Pin 1 (<strong>OFF / NC</strong> — mechanical anchor only)</li>
  <li><code>07S</code> = Pin 2 (<strong>COM</strong> — center common pin ← raw <code>BATT+</code>)</li>
  <li><code>08S</code> = Pin 3 (<strong>ON</strong> — switched <code>+V</code> output → diode <code>02Q</code>)</li>
</ul>
<p>Seat the metal shell flat and level along Row S, flip to Back, tack center pin <code>07S</code> first, verify it's straight from the Front, then solder <code>06S</code> &amp; <code>08S</code> and trim flush.</p>`,
        tip: 'Verify on DT9205A continuity: slid LEFT (toward 06S) → 07S↔08S is OPEN (PWR OFF). Slid RIGHT (toward 08S) → 07S↔08S BEEPS (PWR ON).',
        expect: 'Slide switch sits straight and centered along Row S (to the right of MODE; COLOR button mounts symmetrically on the right in Step 11) and clicks crisply left/right.',
        checkItems: [
          'Switch seated flat and level at 06S, 07S, 08S on Front Face',
          'All 3 pins soldered cleanly on Back and trimmed flush',
          'Continuity test: 07S↔08S OPEN when left (OFF), BEEPS when right (ON)',
        ],
      },
      // ── STEP 11 ──
      {
        id: 11,
        title: 'Step 11 — Front: COLOR Push Button (11R–14T · 7.62×5.08 mm Natural Fit)',
        side: 'front',
        stage: 'front-controls',
        tools: 'DT9205A Multimeter · TNI-U TU-506 Pliers · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses',
        holes: [
          pinItem(11, 18, 'SIG', 'purple'),
          pinItem(14, 18, 'SIG', 'purple'),
          pinItem(11, 20, 'GND', 'sky'),
          pinItem(14, 20, 'GND', 'sky'),
        ],
        instr: `<p>Beep-test your second <strong>4-pin through-hole <code>6×6×5.5 mm</code> tactile switch</strong> just like Step 9, and gently nudge its legs to drop stress-free into the symmetric <strong>Front bottom-right (<code>11R–14T</code>)</strong>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><code>11R</code> &amp; <code>14R</code> = always-bridged SIG pair (top row)</li>
  <li><code>11T</code> &amp; <code>14T</code> = always-bridged GND pair (bottom row — <code>11T</code> sits just 1 hole from <code>BATT− 10T</code>!)</li>
</ul>
<p>Flip to Back, tack 1 pin, verify clean symmetry with MODE &amp; PWR from the Front, solder all 4 legs, and <strong>trim <code>14T</code> dead flat</strong> with <code>Model 170</code> cutters (corner M2 hex nut sits just <code>0.35 mm</code> away in Step 21!).</p>`,
        tip: 'Look at the Front Face now: MODE (01R–04T) and COLOR (11R–14T) mirror symmetrically with PWR (06S–08S) neatly balanced in the center (centered on Col 07 on the even 14-col grid) and zero stressed switch legs!',
        expect: 'All 3 symmetric bottom controls sit dead flat and aligned on Front; 11R↔11T only beeps when pressed; 14T Back joint trimmed dead flat.',
        checkItems: [
          'Bridged pairs oriented horizontally (11R↔14R and 11T↔14T)',
          'Seated flat on Front at 11R–14T, soldered on Back, trimmed flush (14T dead flat!)',
        ],
      },
      // ── STEP 12 ──
      {
        id: 12,
        title: `Step 12 — Front: Place All ${n} WS2812D-F5 LEDs (+3.0 mm Standoff)`,
        side: 'front',
        stage: 'leds',
        tools: 'TNI-U TU-506 Pliers · 3.0 mm Cardboard Spacer · RELIFE 936 + 60/40 · Model 170 Flush Cutters · TE-801 Magnifier · Safety Glasses',
        hasLedFocus: true,
        holes: [],
        instr: `<p>Your <strong>verified 5mm RGB LED leg order</strong> (legs down, <strong>LONGEST leg on right-middle</strong>): <code>DIN (short) | GND (2nd long) | VDD +5V (LONGEST) | DOUT (short)</code>.</p>
<p><strong>ONE Identical Bend Fits All ${n} LEDs!</strong> Every LED on the heart shares the exact clockwise pin order (<code>DIN→GND→DOUT→VDD</code>), just rotated 0°/90°/180°/270°:</p>
<ol class="list-decimal ml-4 space-y-0.5">
  <li>Hold each LED the same way (longest leg <code>VDD</code> right-middle). Grip ~2 mm below the dome with <code>TU-506</code> pliers and gently stagger <code>DIN</code> &amp; <code>VDD</code> slightly toward you, and <code>GND</code> &amp; <code>DOUT</code> slightly away into a tiny <code>2×2</code> square (zero crossed legs!).</li>
  <li>Cut a uniform <strong><code>3.0 mm</code> cardboard spacer strip</strong> and slide it under each LED flange so every dome stands at the exact same height.</li>
  <li>Use the <strong>LED Focus buttons below</strong> (or click any LED on the board) to drop in LEDs <code>0 → ${n - 1}</code> one by one. <strong>Tack ONLY 1 leg first</strong>, flip to Front to verify it's laser-straight and level (re-melt that 1 leg to nudge if tilted!), then solder the other 3 pins in <strong>&lt;2 seconds each</strong> and trim flush with <code>Model 170</code> cutters.</li>
</ol>`,
        tip: 'Always double-check LONGEST leg = RED (VDD) and 2nd-longest = CYAN (GND) before soldering! Inspect Back joints under TE-801 so zero LED legs bridge adjacent holes.',
        expect: `All ${n} milky diffused LEDs stand laser-straight at an identical ~3.0 mm height above the Front Face forming a crisp symmetrical heart, with zero bridged Back pads.`,
        checkItems: [
          'Pre-bent LEDs identically ~2 mm below flange using TU-506 pliers',
          'Used a uniform 3.0 mm cardboard spacer strip under every LED flange',
          `Verified exact 4-hole orientation (Longest=VDD, 2nd=GND) for all ${n} LEDs`,
          'Tacked 1 leg → verified alignment on Front → soldered remaining 3 (<2s each) & trimmed flush',
        ],
      },
      // ── STEP 13 ──
      {
        id: 13,
        title: 'Step 13 — Back Wire 1/4: Data Chain (30 AWG Yellow)',
        side: 'back',
        wireNet: 'data',
        tools: 'TU-065A Stripper (light touch on 30 AWG PVC) · Model 170 Cutters · TE-801 (pad jaws w/ Kapton) · Sunshine ST-14S · MECHANIC AD-223 Flux · RELIFE 936 + 60/40 · DT9205A',
        holes: [
          pinItem(10, 9, '330OUT', 'amber'),
          ...leds.map(l => pinItem(l.pins.DIN[0], l.pins.DIN[1], `L${l.idx}·IN`, 'amber')),
          ...leds.slice(0, -1).map(l => pinItem(l.pins.DOUT[0], l.pins.DOUT[1], `L${l.idx}·OUT`, 'yellow')),
        ],
        instr: `<p>Flip to <strong>Back View</strong> (Keychain TOP-RIGHT, <code>PY-4cm*6cm</code> on RIGHT). Pad your <code>TE-801</code> alligator jaws with Kapton tape so they don't scratch pads. Strip 2–3 mm ends of <strong>30 AWG Yellow</strong> (<code>B-30-1000</code> PVC) using a <strong>light touch</strong> on your <code>TU-065A</code> (don't nick the 0.25 mm core!), add a tiny dot of <code>AD-223</code> flux, pre-tin, and solder in <strong>&lt;1.5 s</strong> so PVC doesn't shrink back:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Already Done on Front!</strong> ATtiny Pin 5 <code>09L</code> ↔ <code>330Ω IN 10L</code> was bridged cleanly on the Front in Step 5 — zero soldering near the socket plastic!</li>
  <li><strong>Resistor to Heart:</strong> 330Ω OUT ${fmtDual(10, 9)} → route down Col <code>10.5</code> to <strong>LED 0 DIN</strong> ${fmtDual(8, 16)}</li>
  <li><strong>Heart Daisy-Chain (<code>LED 0 → LED ${n - 1}</code> · <code>Front[Back print]</code>):</strong> wire each <code>DOUT → next DIN</code>:<br><span class="font-mono text-[10px] text-amber-300 break-words">${ledChainSummary}</span></li>
  <li>Leave the final LED's <code>DOUT</code> (${fmtDual(lastDout[0], lastDout[1])}) unconnected.</li>
</ul>`,
        tip: 'PVC Wire Guardrail: B-30-1000 has 80–105 °C PVC insulation (not high-temp Kynar). Hold the wire with Sunshine ST-14S tweezers, pre-tin the bare tip, and finish each joint in <1.5 s!',
        expect: 'Continuous insulated Yellow data chain lying flat on the Back from 330Ω OUT (10I / Back 10L) into LED 0 DIN (08P / Back 08E) and around all LEDs.',
        checkItems: [
          'Confirmed Step 5 Front bridge 09L↔10L has continuity on DT9205A',
          'Wired 330Ω OUT (10I / Back 10L) cleanly to LED 0 DIN (08P / Back 08E)',
          `All ${n - 1} DOUT → DIN hops soldered neatly in Yellow (<1.5s/joint) from LED 0 through LED ${n - 1}`,
        ],
      },
      // ── STEP 14 ──
      {
        id: 14,
        title: 'Step 14 — Back Wire 2/4: Inner VCC Bus (30 AWG Red)',
        side: 'back',
        wireNet: 'vcc',
        tools: 'TU-065A Stripper · Model 170 Cutters · TE-801 (Kapton-padded) · Sunshine ST-14S · MECHANIC AD-223 · RELIFE 936 + 60/40 · DT9205A',
        holes: [
          pinItem(2, 14, 'D1·K', 'red'),
          pinItem(5, 12, '0.1µF+P8', 'red'),
          pinItem(14, 15, '470µF+', 'red'),
          ...leds.map(l => pinItem(l.pins.VDD[0], l.pins.VDD[1], `L${l.idx}`, 'red')),
        ],
        instr: `<p>Now wire the <strong>Inner Regulated VCC (+5.3V) Bus</strong> in <strong>30 AWG Red insulated wire</strong> (same Red spool for both 7-color and 4-color kits!):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Regulated input:</strong> 1N4007 Silver Cathode ${fmtDual(2, 14)} → inner LED <code>VDD</code> ring</li>
  <li><strong>ATtiny85 + Decoupling (Zero Socket Melt!):</strong> Solder directly to open pad <code>0.1µF</code> ${fmtDual(5, 12)} (already bridged on Front to Pin 8 <code>06L</code> in Step 4!) ↔ inner VCC ring</li>
  <li><strong>Bulk Cap (Direct Pad-to-Pad!):</strong> <code>470µF (+)</code> at ${fmtDual(14, 15)} (easily reachable while cap stands upright!) → directly to nearest LED <code>VDD</code> at ${fmtDual(lastVdd[0], lastVdd[1])}</li>
  <li><strong>All LED VDD pads (<code>Front[Back print]</code>):</strong><br><span class="font-mono text-[10px] text-red-300 break-words">${ledVddList}</span></li>
</ul>`,
        tip: 'NEVER bridge Red VCC directly to Raw Battery+ (07T / Back 07A) — regulated VCC MUST begin AFTER the 1N4007 silver cathode band (02N / Back 02G) so the diode drops 6V safely!',
        expect: 'Every LED VDD pin, ATtiny Pin 8 (06L via Front bridge 05L), 0.1µF (05L), 470µF+ (14O), and 1N4007 Cathode (02N) all beep together on DT9205A.',
        checkItems: [
          '1N4007 Cathode (02N / Back 02G) tied into inner Red VCC bus',
          'Open pad 05L (Back 05I — Front-bridged to Pin 8 06L) tied into Red VCC bus',
          `470µF (+) (14O / Back 14F) wired directly to ${Sim.fmtCoord(...lastVdd)} (Back ${Sim.fmtBackCoord(...lastVdd)})`,
          `All ${n} LED VDD pins connected together & verified with DT9205A continuity`,
        ],
      },
      // ── STEP 15 ──
      {
        id: 15,
        title: 'Step 15 — Back Wire 3/4: Outer GND Bus (30 AWG Black · 4-Color: Blue)',
        side: 'back',
        wireNet: 'gnd',
        tools: 'TU-065A Stripper · Model 170 Cutters · TE-801 (Kapton-padded) · Sunshine ST-14S · MECHANIC AD-223 · RELIFE 936 + 60/40 · DT9205A',
        holes: [
          pinItem(10, 20, 'BATT−', 'sky'),
          pinItem(11, 20, 'CLR·G', 'sky'),
          pinItem(14, 20, 'CLR·G', 'sky'),
          pinItem(14, 16, '470µF−', 'sky'),
          pinItem(4, 20, 'MOD·G', 'sky'),
          pinItem(5, 10, '0.1µF', 'sky'),
          pinItem(9, 8, 'P4·BRK', 'sky'),
          ...leds.map(l => pinItem(l.pins.GND[0], l.pins.GND[1], `L${l.idx}`, 'sky')),
        ],
        instr: `<p>Wire the <strong>Outer GND (0V) Bus</strong> in <strong>30 AWG Black</strong> <span class="text-sky-300 font-semibold">(4-color spool kit: use BLUE for ALL GND wires!)</span>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Bottom Ground Tie:</strong> <code>470µF (−)</code> ${fmtDual(14, 16)} → <code>COLOR GND</code> ${fmtDual(14, 20)} / ${fmtDual(11, 20)} → 1-hole jump to <code>BATT−</code> ${fmtDual(10, 20)} → <code>LED 0 GND</code> ${fmtDual(8, 17)}</li>
  <li><strong>MODE GND Tie:</strong> <code>MODE GND</code> ${fmtDual(4, 20)} → route via Col <code>05</code> (around <code>04R</code>!) → <code>LED 1 GND</code> ${fmtDual(led1Gnd[0], led1Gnd[1])}</li>
  <li><strong>ATtiny85 Pin 4 + Decoupling (Via Open Breakout Post <code>09H</code>!):</strong> Solder to your Step 8 breakout post ${fmtDual(9, 8)} (Front-bridged to Pin 4 <code>09I</code>), route neatly <strong>above Row H (along Row G / Back Row N)</strong> clearing <code>07H/08H</code> → <code>0.1µF</code> ${fmtDual(5, 10)} → outer GND bus, then <strong>trim the <code>09H</code> Back post dead-flush (&lt;0.8 mm)</strong> so it sits flat under Step 19 Kapton!</li>
  <li><strong>Outer Heart GND Ring (<code>Front[Back print]</code>):</strong><br><span class="font-mono text-[10px] text-sky-300 break-words">${ledGndList}</span></li>
</ul>`,
        tip: 'Note for 4-color spool builders: Blue = GND throughout this build! (In Step 16 we use Green for both MODE & COLOR buttons so Blue NEVER clashes with GND.) Keep 09H → 05J routed cleanly above 07H/08H!',
        expect: '10T (BATT−), both buttons GND (04T, 11T, 14T), 470µF− (14P), 0.1µF (05J), ATtiny Pin 4 breakout (09H / Front 09I), and all LED GND pins beep together.',
        checkItems: [
          '470µF− (14P) → 14T → 11T → BATT− (10T / Back 10A) → LED 0 GND (08Q) linked in Black (4-col: Blue)',
          `MODE GND (04T / Back 04A) routed via Col 05 (clearing 04R) to LED 1 GND (${Sim.fmtCoord(...led1Gnd)} / Back ${Sim.fmtBackCoord(...led1Gnd)})`,
          'DIP-8 Pin 4 breakout post 09H (Back 09M) routed above Row H to 0.1µF (05J) & outer GND ring, then 09H post trimmed dead-flush (<0.8 mm)',
          `All ${n} LED GND pins connected around outer ring & verified with DT9205A`,
        ],
      },
      // ── STEP 16 ──
      {
        id: 16,
        title: 'Step 16 — Back Wire 4/4: 6V, Buttons & Battery Pigtails (Solder Pigtails NOW!)',
        side: 'back',
        wireNet: 'ctrl',
        tools: 'TU-065A Stripper · Model 170 Cutters · TE-801 (Kapton-padded) · Sunshine ST-14S · MECHANIC AD-223 · RELIFE 936 + 60/40 · Kapton Tape · DT9205A',
        holes: [
          pinItem(7, 20, 'BATT+', 'slate'),
          pinItem(7, 19, 'SW·COM', 'slate'),
          pinItem(8, 19, 'SW·ON', 'slate'),
          pinItem(2, 17, 'D1·A', 'slate'),
          pinItem(4, 18, 'MOD·SIG', 'purple'),
          pinItem(7, 8, 'P2·BRK', 'purple'),
          pinItem(11, 18, 'CLR·SIG', 'sky'),
          pinItem(8, 8, 'P3·BRK', 'sky'),
          pinItem(10, 20, 'BATT−', 'sky'),
        ],
        instr: `<p>Solder the final <strong>4 control / 6V wires</strong> PLUS your <strong>2 battery pigtails</strong> now <span class="text-emerald-300 font-semibold">(4-color spool kit: Red = 6V &amp; BATT+, Blue = BATT−, Green = BOTH buttons — never use Blue for COLOR!)</span>:</p>
<ol class="list-decimal ml-4 space-y-0.5">
  <li><strong>WHITE <em>(4-col: RED)</em> — Raw 6V → Switch COM:</strong> ${fmtDual(7, 20)} → ${fmtDual(7, 19)} (1-hole jump)</li>
  <li><strong>WHITE <em>(4-col: RED)</em> — Switched 6V → Diode:</strong> ${fmtDual(8, 19)} → ${fmtDual(2, 17)} (1N4007 plain black Anode, clearing <code>04R</code> &amp; <code>06S</code>)</li>
  <li><strong>PURPLE <em>(4-col: GREEN)</em> — MODE Signal:</strong> ${fmtDual(4, 18)} → route cleanly up Col <code>${modeRouteCol}</code> → breakout post ${fmtDual(7, 8)} (Front-bridged to Pin 2 <code>07I</code>)</li>
  <li><strong>BLUE <em>(4-col: GREEN)</em> — COLOR Signal:</strong> ${fmtDual(11, 18)} → route up Col <code>${colorRouteCol}</code> above Row H → breakout post ${fmtDual(8, 8)} (Front-bridged to Pin 3 <code>08I</code>)</li>
  <li><strong>TRIM <code>07H</code>/<code>08H</code>/<code>09H</code> POSTS DEAD-FLUSH NOW:</strong> Because the pushed-out Top <code>23 mm</code> CR2032 holder rim in Step 20 reaches <code>+6.57 mm</code> (overlapping the upper edge of Row H pads!), snip all three Back breakout posts (<code>07H</code>, <code>08H</code>, <code>09H</code>) <strong>dead-flush (&lt;0.8 mm)</strong> with your <code>Model 170</code> cutters right after soldering!</li>
  <li><strong>BATTERY PIGTAILS NOW (Makes Step 17 Testing 100% Safe Without Alligator Clips!):</strong> Solder two <strong>~6 cm</strong> flying leads routed out the <strong>LEFT edge (Col 14 side in Back view)</strong> and tack them down with a small strip of Kapton tape for strain-relief:
    <br>— <strong>WHITE <em>(4-col: RED)</em> ~6 cm</strong> → ${fmtDual(7, 20)} (<code>BATT+</code>)
    <br>— <strong>BLACK <em>(4-col: BLUE)</em> ~6 cm</strong> → ${fmtDual(10, 20)} (<code>BATT−</code>)</li>
</ol>`,
        tip: 'Soldering the 07T/10T pigtails right now prevents ever trying to hold bare 6V wires 7.62 mm apart during Step 17! A small Kapton strain-relief strip stops the solid 0.25 mm 30 AWG PVC cores from snapping at the solder joint.',
        expect: 'All 4 control/6V paths connected cleanly to open breakout posts 07H & 08H (zero socket touches!), plus two ~6 cm strain-relieved battery pigtails exiting the Left edge.',
        checkItems: [
          '07T (Back 07A) jumped to 07S (Back 07B) and 08S (Back 08B) wired to 02Q (Back 02D) in White (4-col: Red)',
          '04R (MODE SIG / Back 04C) wired to breakout post 07H (Back 07M) in Purple (4-col: Green)',
          '11R (COLOR SIG / Back 11C) wired to breakout post 08H (Back 08M) in Blue (4-col: Green)',
          'Trimmed all 3 Back breakout posts (07H, 08H, 09H) dead-flush (<0.8 mm) with Model 170 cutters so Top CR2032 holder sits flat',
          'Soldered ~6 cm pigtails to 07T (White / 4-col Red) & 10T (Black / 4-col Blue) with Kapton strain-relief',
        ],
      },
      // ── STEP 17 ──
      {
        id: 17,
        title: 'Step 17 — Mandatory Multimeter Safety Checks (Socket Still Empty!)',
        side: 'back',
        stage: 'back-full',
        tools: 'DT9205A Multimeter (read live; Auto Power Off ~15 min) · TE-801 Magnifier · Arduino Uno R3 (5.0V safe bench power) · Rework Kit if needed',
        holes: [
          pinItem(2, 14, 'VCC(K)', 'red', 'back'),
          pinItem(10, 20, 'BATT−', 'sky', 'back'),
          pinItem(7, 20, 'BATT+', 'purple', 'back'),
          pinItem(2, 17, 'SW→D1', 'purple', 'back'),
          pinItem(6, 12, 'Front P8', 'red', 'front'),
          pinItem(9, 9, 'Front P4', 'sky', 'front'),
        ],
        instr: `<p><strong>DO NOT skip this step!</strong> With the DIP-8 socket still empty and NO power attached, run all 4 checks on your <code>DT9205A</code> (remember: <code>DT9205A</code> auto-powers off after ~15 min — read the LCD live while holding probes!):</p>
<ol class="list-decimal ml-4 space-y-1">
  <li><strong>Zero VCC↔GND Short (Probe Polarity Matters!):</strong> Continuity/Diode mode — <strong>RED on <code>02N</code> (Back <code>02G</code>, VCC)</strong> and <strong>BLACK on <code>10T</code> (Back <code>10A</code>, GND)</strong>. After a brief &lt;0.5s chirp as <code>470µF</code> charges, it must stay <strong>SILENT</strong> (reversing probes forward-biases WS2812 ESD diodes!).</li>
  <li><strong>Switch Isolation:</strong> Probes on <code>07T</code> (Back <code>07A</code>) &amp; <code>02Q</code> (Back <code>02D</code>): <strong>OPEN / silent</strong> with PWR left (OFF); <strong>BEEPS</strong> with PWR right (ON).</li>
  <li><strong>Diode Polarity:</strong> Diode mode — RED on <code>02Q</code> (Back <code>02D</code>), BLACK on <code>02N</code> (Back <code>02G</code>) reads <strong><code>500–700</code> (mV)</strong>; reversed reads <code>1</code> (OL).</li>
  <li><strong>Safe Empty-Socket Power Test (Probe EXPOSED FRONT Dots — NEVER Jam Probes Into Socket Leaves!):</strong>
    <br>• Set <strong>PWR OFF FIRST</strong> (testing OFF <em>after</em> ON shows residual <code>0.8–1.8 V</code> while <code>470µF</code> bleeds down over several seconds!).
    <br>• <strong>Recommended safe bench power:</strong> Connect your <code>Arduino Uno R3</code> <strong><code>5V</code></strong> pin to the <code>07T</code> pigtail and <strong><code>GND</code></strong> to the <code>10T</code> pigtail (<strong>NEVER wire 4×AA alkaline directly!</strong>).
    <br>• Probe the <strong>exposed Front solder dots <code>06L</code> (Pin 8 VCC) &amp; <code>09I</code> (Pin 4 GND)</strong> on 20V DC: must read <strong><code>0.00 V</code> with PWR OFF</strong>, and <strong><code>~4.2–4.4 V</code> with PWR ON</strong>!
    <br>• <em>Fresh CR2032 Idle Note:</em> Fresh blister-pack <code>2× Energizer ECR2032</code> (<code>V_oc ≈ 6.5 V</code>) with an empty socket (~7 mA) briefly read <code>~5.4–5.7 V</code> (above WS2812D-F5 <code>5.30 V</code> &amp; ATtiny85 <code>5.50 V</code> max; up to <code>6.0 V</code> on low-Iq V6 LEDs!). Keep any empty-socket coin-cell check &lt;5 s — once the flashed MCU runs LEDs (≥20 mA), loaded <code>V_rail</code> drops immediately below <code>5.2 V</code>!</li>
</ol>`,
        tip: 'If Check #1 beeps continuously (RED on 02N, BLACK on 10T), STOP and inspect every pad under your TE-801 magnifier! Always probe Front dots 06L/09I — jamming probes into DIP-8 socket holes permanently bends the spring leaves.',
        expect: 'No VCC↔GND short, switch isolates cleanly, diode reads 500–700 mV, and Front dots 06L↔09I read 0.00 V (PWR OFF first) and ~4.2–4.4 V from Uno 5V (PWR ON).',
        checkItems: [
          'RED on 02N (Back 02G) & BLACK on 10T (Back 10A) stays SILENT after <0.5s cap chirp',
          '07T ↔ 02Q is OPEN with PWR OFF and BEEPS with PWR ON',
          'Diode forward reads 500–700 (mV) (02Q→02N), reverse reads 1 / OL',
          'Tested PWR OFF (0.00 V) FIRST, then PWR ON (~4.2–4.4 V via Arduino Uno 5V pigtails) probing Front dots 06L↔09I',
        ],
      },
      // ── STEP 18 ──
      {
        id: 18,
        title: 'Step 18 — Flash & Insert ATtiny85-20U Into Back Socket',
        side: 'back',
        stage: 'back-full',
        tools: 'Arduino Uno R3 + USB Cable · 400-pt Breadboard + Jumpers · 10µF 50V Cap (NOT 470µF/100µF!) · Flat Bench · Sunshine ST-14S (PWR OFF!)',
        holes: [
          pinItem(6, 9, 'P1(Notch)', 'cyan'),
          pinItem(7, 9, 'P2', 'purple'),
          pinItem(8, 9, 'P3', 'purple'),
          pinItem(9, 9, 'P4', 'sky'),
          pinItem(9, 12, 'P5', 'amber'),
          pinItem(8, 12, 'P6', 'slate'),
          pinItem(7, 12, 'P7', 'slate'),
          pinItem(6, 12, 'P8', 'red'),
        ],
        instr: `<p>Slide <strong>PWR OFF</strong> and disconnect test power from the pigtails.</p>
<p><strong>1. Flash on Breadboard First (Arduino as ISP):</strong> Place the <code>10µF 50V</code> cap across Uno <code>RESET (+)</code> &amp; <code>GND (−)</code> (<em>NOT</em> the 470µF or 100µF Rubycon!), select <strong>Board: <code>ATtiny25/45/85 (No bootloader)</code></strong>, <strong>Chip: <code>ATtiny85</code></strong>, <strong>Clock: <code>8 MHz (internal)</code></strong>, and <strong>B.O.D. Level: <code>B.O.D. Enabled (2.7V)</code></strong>, run <strong>Tools → Burn Bootloader</strong> ONCE, then upload ${step18SketchRef} (breadboard-verified <strong><code>NEO_RGB</code></strong> + CR2032-safe <code>MODE_CAP[6]</code>).</p>
<p><strong>2. Seat Chip Into Back Socket:</strong> Gently press the 8 legs straight against a flat table if splayed. <strong>Check the Pin 1 Dot!</strong> Real <code>ATtiny85-20U</code> packages use a <strong>circular Pin 1 dot</strong> (and may not have a deep half-moon cutout on the chip itself) — align that <strong>Pin 1 dot to <code>06I</code> (Back print <code>06L</code> — TOP-RIGHT corner of the chip in Back View, matching the socket's RIGHT notch!)</strong>, and press evenly into <code>06I–09L</code>.</p>`,
        tip: 'Sunshine ST-14S steel tweezers are CONDUCTIVE — never touch pins while powered! Before Step 19 taping, do a live bench smoke test using Arduino Uno 5V on the 07T/10T pigtails (PWR ON → ~4.3 V): confirm all LEDs pulse Hot Neon Pink and BOTH MODE & COLOR buttons cycle cleanly!',
        expect: 'ATtiny85-20U seated flush in 06I–09L with Pin 1 dot at 06I (Back 06L, TOP-RIGHT matching socket notch), zero bent legs, and quick Uno 5V bench test lights all LEDs Pink with both buttons working.',
        checkItems: [
          'Flashed ATtiny85 with Clock=8 MHz (internal), B.O.D.=Enabled (2.7V), Burn Bootloader run once, NEO_RGB verified',
          'PWR OFF and pigtails disconnected before inserting chip',
          'Chip Pin 1 dot is at 06I (Back print 06L, TOP-RIGHT in Back View matching socket notch on Col 06 side)',
          'All 8 legs seated cleanly; live Uno 5V bench test passed (all LEDs Pink + MODE & COLOR work!)',
        ],
      },
      // ── STEP 19 ──
      {
        id: 19,
        title: 'Step 19 — Fold 470µF UP, IPA Flux Cleanup & Trimmed Split Kapton',
        side: 'back',
        stage: 'kapton',
        tools: '90–99% IPA + Cotton Swabs · Kapton Tape 20 mm · Scissors + Thin Plastic Sheet (0.3 mm blister for M2×16, or gift card for M2×20)',
        holes: [
          pinItem(14, 15, 'Fold 470µF ↑', 'red'),
          pinItem(7, 20, 'BATT+ Lead', 'slate'),
          pinItem(10, 20, 'BATT− Lead', 'sky'),
        ],
        instr: `<p><strong>1. Gently Fold <code>470µF</code> Cap 90° Flat UPWARD NOW:</strong> With Phase 3 wiring complete and tested, gently bend the <code>470µF 10V</code> black cylinder <strong>90° flat UPWARD along Column 14 (Rows O → K / Back Rows F → J)</strong>! <strong>NEVER bend downward</strong> (that blocks COLOR button <code>14R–14T</code> and the bottom holder tab).</p>
<p><strong>2. Verify Pigtails &amp; Scrub Flux:</strong> Confirm both ~6 cm pigtails (<code>07T</code> White/Red, <code>10T</code> Black/Blue) are intact. Scrub all brown rosin and pale-amber <code>AD-223</code> flux off the Back (and Front) with <strong>90–99% IPA</strong> + cotton swabs; let dry completely.</p>
<p><strong>3. Trimmed Split Kapton + Thin Rigid Plastic Shields:</strong> Apply <strong>2 overlapping layers of 20 mm Kapton tape</strong> + cut rigid plastic over two zones (keeping both pigtails poking out the LEFT edge with Kapton strain-relief):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Top Zone:</strong> Full width <code>Cols 01–14</code>, Front <code>Rows A–H</code> (Back <code>T–M</code>).</li>
  <li><strong>Bottom Zone (TRIMMED NARROWER!):</strong> Trim Kapton &amp; plastic to <strong><code>Cols 03–13</code></strong> (<code>~25 mm</code> wide, Front <code>Rows M–T</code> / Back <code>H–A</code>) so it sits cleanly <strong>BETWEEN <code>1N4007</code> (Col 02) and <code>470µF</code> (Col 14)</strong> without overlapping the DIP-8 socket!</li>
  <li><strong>LEAVE CENTER BAY OPEN:</strong> Keep <code>Rows I–L</code> (Back <code>L–I</code>) completely uncovered so you can pop out the ATtiny85 anytime!</li>
</ul>`,
        tip: 'Stack Height Tip for Step 21: If you want to use your owned M2×16 mm screws for the acrylic backplate, cut the insulating shields from thin ~0.3 mm clear plastic (blister pack / binder divider) instead of a thick 0.76 mm gift card!',
        expect: '470µF folded flat UPWARD along Col 14, flux-free board, Top (A–H) & trimmed Bottom (Cols 03–13, M–T) Kapton + plastic shields in place, center socket open, and both strain-relieved pigtails emerging left.',
        checkItems: [
          'Folded 470µF cap gently 90° flat UPWARD along Col 14 (clearing 14R–14T)',
          'Scrubbed all rosin & AD-223 flux clean with 90–99% IPA and dried completely',
          'Applied 2× Kapton + thin plastic on Top (A–H) and trimmed Bottom (Cols 03–13, M–T); center socket bay (I–L) open',
          'Both ~6 cm pigtails (07T White/Red, 10T Black/Blue) emerge cleanly with Kapton strain-relief',
        ],
      },
      // ── STEP 20 ──
      {
        id: 20,
        title: 'Step 20 — Prep & Mount 23 mm CR2032 Holders, Series Wire & Live Coin-Cell Test',
        side: 'back',
        completeStep: true,
        tools: 'DT9205A · TNI-U TU-506 Pliers · TE-801 (Kapton-padded) · Sunshine ST-14S · RELIFE 936 + 60/40 + AD-223 · Kapton Tape 20 mm (MANDATORY underside!) · Double-Sided Tape',
        holes: [
          pinItem(7, 20, 'BATT+', 'red'),
          pinItem(10, 20, 'BATT−', 'sky'),
        ],
        instr: `<p><strong>1. Prep &amp; Solder Both <code>23 mm × 8.0 mm</code> CR2032 Holders BEFORE Sticking Down:</strong> Your holders have a short <code>−</code> blade pin right next to <strong>two flush metal clinch dots</strong> on the underside, plus a <code>+</code> pin under the rectangular tab:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Verify polarity first:</strong> Pop one <code>ECR2032</code> in and probe with <code>DT9205A</code> (20V DC): RED on rectangular tab pin (<code>+</code>), BLACK on recessed pin (<code>−</code>) → <code>+3.2–3.3 V</code>. <strong>Remove cells before soldering!</strong></li>
  <li><strong>Bend both pins 90° flat radially OUTWARD past the circular rim ONCE ONLY</strong> with <code>TU-506</code> pliers (never bend back and forth or twist!) so the ~0.8–1.0 mm soldered wire joints sit outside the center adhesive pad and never lift the holder off thin <code>0.3 mm</code> tape!</li>
  <li><strong>Solder wires first</strong> in your Kapton-padded <code>TE-801</code> (tiny dot of <code>AD-223</code> flux, <strong>&lt;2 s</strong> per pin so plastic doesn't soften!):
    <br>— <strong>GREEN (Series Link):</strong> Top Holder (<code>+</code>) → Bottom Holder (<code>−</code>)
    <br>— <strong>WHITE <em>(4-col: RED)</em> Pigtail (from <code>07T</code>):</strong> → Bottom Holder (<code>+</code>)
    <br>— <strong>BLACK <em>(4-col: BLUE)</em> Pigtail (from <code>10T</code>):</strong> → Top Holder (<code>−</code>) <em>(route cleanly INSIDE the <code>470µF</code> cylinder, not over it!)</em></li>
  <li><strong>MANDATORY FULL-UNDERSIDE KAPTON:</strong> Cover the <strong>ENTIRE bottom face</strong> of each holder with 20 mm Kapton tape — insulating BOTH bent pins AND the two flush <code>−</code> metal clinch dots!</li>
</ul>
<p><strong>2. Mount Pushed Right Up to PCB Edges (Creates a ~13.0–13.2 mm Center Bay!):</strong> Stick double-sided tape (~0.3 mm thin tape for <code>M2×16 mm</code> screws, or 0.8–1.0 mm foam tape if upgrading to <code>M2×20 mm</code>) to each holder and mount:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>CRITICAL ALIGNMENT:</strong> Push BOTH holders out to <strong><code>~0.5 mm</code> from the Top &amp; Bottom PCB edges</strong> (overlapping the unused oval edge pads — still <code>6.1 mm</code> clear of keyring &amp; M2 nuts!). Do <strong>NOT</strong> align Top Holder down at Row A, or it will creep onto the DIP-8 socket!</li>
  <li><strong>Top Holder:</strong> Rectangular <code>+</code> tab pointing <strong>RIGHT in Back view (Col 01 side)</strong>.</li>
  <li><strong>Bottom Holder:</strong> Rectangular <code>+</code> tab pointing <strong>LEFT in Back view (Col 14 side, safely below <code>14P</code>)</strong>.</li>
</ul>
<p><strong>3. Snap in 2× Energizer <code>ECR2032</code> cells</strong> (<code>+</code> side facing up/out), flip to Front, and slide <strong>PWR ON</strong>!</p>`,
        tip: 'Dry-fit both holders first to confirm ~1.5 mm breathing room on BOTH sides of the 10.16 mm DIP-8 socket (~13.0–13.2 mm bay)! If colors look swapped on a different LED batch, pop the ATtiny85 from the open Back socket and toggle NEO_RGB ↔ NEO_GRB in the Sketch tab.',
        expect: `Both 23 mm CR2032 holders sit pushed ~0.5 mm to Top/Bottom edges with full underside Kapton & open ~13 mm center bay; all ${n} LEDs pulse Hot Neon Pink and MODE & COLOR buttons respond crisply.`,
        checkItems: [
          'Bent both pins 90° flat radially outward past the rim ONCE ONLY, soldered <2s with AD-223, and taped Kapton across ENTIRE underside (covering flush − clinch dots!)',
          'Pushed both holders ~0.5 mm from Top & Bottom PCB edges (+ tabs RIGHT top / LEFT bottom), verifying ~13 mm open socket bay',
          'Series wiring verified: Green Top(+)→Bot(−), White/Red 07T→Bot(+), Black/Blue 10T→Top(−) routed clear of 470µF',
          'Inserted 2× Energizer ECR2032 (+ out); PWR ON → Pink Heartbeat glows & MODE + COLOR buttons work!',
        ],
      },
      // ── STEP 21 ──
      {
        id: 21,
        title: 'Step 21 — Optional Acrylic Back Armor (3× M2 Screws + 9× Nuts) & Finish!',
        side: 'back',
        completeStep: true,
        tools: 'PH0/PH1 Phillips Screwdriver · Sunshine ST-14S Tweezers or TNI-U TU-506 Pliers',
        holes: [],
        instr: `<p>Protect your Back electronics inside your pocket with a <strong><code>4×6 cm × 2 mm</code> clear laser-cut acrylic backplate</strong> using <strong>3× M2 screws + 9× M2 hex nuts</strong> (<strong>DO NOT</strong> use your <code>12mm×3mm</code> nylon standoffs — their 3 mm bore won't fit 2.2 mm holes and 12 mm is too tall!):</p>
<p><strong>Which 3 Corners?</strong> Leave the <strong>Keyring corner OPEN</strong> (Front Top-Left / Back Top-Right) and install screws on the <strong>other 3 corners</strong> (Front Top-Right, Bottom-Left, Bottom-Right).</p>
<p><strong>Exact Stack Height Check (Honest Math — 8.0 mm Holders!):</strong></p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Max rear gap on <code>M2×16 mm</code>:</strong> <code>16.0 − 1.6 (PCB) − 2.0 (acrylic) − 1.6 (Nut 3) =</code> <strong><code>10.80 mm</code></strong>.</li>
  <li><strong>Thin Stack (fits owned <code>M2×16 mm</code>):</strong> <code>1.2 mm</code> wires/Kapton + <code>0.3 mm</code> thin plastic + <code>0.3 mm</code> thin tape + <code>8.0 mm</code> holder = <strong><code>~9.8–10.0 mm</code></strong> (~1.5 threads on Nut 3).</li>
  <li><strong>Standard Stack (foam tape + gift card = <code>10.9–11.1 mm</code>):</strong> Too tall for <code>M2×16 mm</code> — upgrade to <strong><code>M2×20 mm</code></strong> screws! <em>(Note: omitting Nut 1 saves <code>0.00 mm</code> because Nut 1 sits inside the standoff gap between PCB back and Nut 2!)</em></li>
</ul>
<p><strong>3-Nut Standoff Assembly (per corner, using <code>PH0/PH1</code> screwdriver):</strong></p>
<ol class="list-decimal ml-4 space-y-0.5">
  <li>Pass an M2 pan-head screw through the corner hole from the <strong>Front Face</strong>.</li>
  <li>Thread <strong>Nut 1</strong> snug behind the perfboard — verify Nut 1 clears your dead-flat <code>01T</code>/<code>14T</code> joints (<code>0.35 mm</code> gap!).</li>
  <li>Spin <strong>Nut 2</strong> out to clear the 8.0 mm holders (<code>~10.4 mm</code> behind PCB for thin stack, or <code>~11.5 mm</code> with <code>M2×20 mm</code>).</li>
  <li>Seat the <code>4×6 cm × 2 mm</code> clear acrylic plate onto the 3 screws against Nut 2 and lock with <strong>Nut 3</strong>!</li>
</ol>
<p><strong>Flip to Front Face (or switch to 3D World Mode + Room Light 0%!)</strong> and admire your finished glowing heart keychain!</p>`,
        tip: 'Keep all 3 M2 nuts snug (don\'t over-torque acrylic or it can craze). Make sure Nut 1 does NOT touch any solder fillet at 01T, 14T, or the oval edge pads!',
        expect: 'Optically clear 2 mm acrylic backplate locked neatly on the 3 non-keyring corners (keyring stays free at Front Top-Left), protecting the entire Back with zero nut shorts.',
        checkItems: [
          'Confirmed NOT using 12mm×3mm nylon standoffs; dry-fit stack height (thin stack ≤10.0 mm for M2×16, or M2×20 for foam stack)',
          'Installed 3× M2 screws from Front with PH0/PH1 screwdriver & 9× M2 nuts; verified Nut 1 clears 01T/14T joints',
          'Verified keyring coil swings freely and PWR / MODE / COLOR all work cleanly!',
        ],
      },
    ];
  }

  // -------------------------------------------------------------------------
  // TUTORIAL STATE
  // -------------------------------------------------------------------------
  const STAGE_CLASSES = [
    'tutorial-stage-blank',
    'tutorial-stage-back-parts',
    'tutorial-stage-front-dots',
    'tutorial-stage-front-controls',
    'tutorial-stage-leds',
    'tutorial-stage-back-full',
    'tutorial-stage-kapton',
    'tutorial-wire-step',
    'tutorial-complete-step',
  ];

  const tutState = {
    open: false,
    minimized: false,
    inWireStep: false,
    stepIdx: 0,
    focusedLedIdx: null, // null = All LEDs, or 0..n-1 on Step 12
    practiceSkipped: false,
    practiceChecks: [false, false, false],
    checks: {},          // map stepId -> array of booleans
    savedLayers: null,
  };

  function getChecks(step) {
    if (!tutState.checks[step.id] || tutState.checks[step.id].length !== step.checkItems.length) {
      tutState.checks[step.id] = Array(step.checkItems.length).fill(false);
    }
    return tutState.checks[step.id];
  }

  function syncTutorialPadding() {
    const mainEl = document.querySelector('main');
    const panelEl = document.getElementById('tutorialPanel');
    const headerEl = document.querySelector('header');
    if (!mainEl) return;
    if (!tutState.open || !panelEl) {
      mainEl.style.paddingBottom = '';
      if (panelEl) {
        panelEl.style.top = '';
        panelEl.style.maxHeight = '';
      }
      return;
    }
    requestAnimationFrame(() => {
      if (window.innerWidth >= 1024) {
        mainEl.style.paddingBottom = '';
        const topOffset = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) + 12 : 84;
        panelEl.style.top = `${topOffset}px`;
        panelEl.style.maxHeight = `calc(100vh - ${topOffset + 16}px)`;
      } else {
        panelEl.style.top = '';
        panelEl.style.maxHeight = '';
        const h = Math.ceil(panelEl.getBoundingClientRect().height);
        mainEl.style.paddingBottom = `${h + 24}px`;
      }
    });
  }

  function boxesOverlap(a, b, pad = 2.5) {
    return !(
      a.x + a.w + pad <= b.x ||
      b.x + b.w + pad <= a.x ||
      a.y + a.h + pad <= b.y ||
      b.y + b.h + pad <= a.y
    );
  }

  function boxHitsCircle(box, cx, cy, r) {
    const nx = Math.max(box.x, Math.min(cx, box.x + box.w));
    const ny = Math.max(box.y, Math.min(cy, box.y + box.h));
    return Math.hypot(cx - nx, cy - ny) < r;
  }

  // Format pulsing board pill text: includes Back-print coordinate whenever viewing Back Face!
  function formatOverlayPillLabel(item, isBack, dense) {
    if (!item.coord) return item.label || '';
    const [col, row] = item.coord;
    if (!Number.isInteger(col) || !Number.isInteger(row)) return item.label || '';
    const fCoord = Sim.fmtCoord(col, row);
    const bCoord = Sim.fmtBackCoord(col, row);
    const tag = item.tag || '';
    if (isBack) {
      if (dense) return `${fCoord}[${bCoord}]`;
      return tag ? `${fCoord}[${bCoord}] ${tag}` : `${fCoord}[${bCoord}]`;
    }
    return item.label || fCoord;
  }

  function filterItemsForFace(step, items, viewingBack, showAll) {
    if (showAll) return items;
    return items.filter(it => {
      if (it.face) return (it.face === 'back') === viewingBack;
      if (step.side === 'back') return viewingBack;
      if (step.id === 8 || (step.id === 12 && tutState.focusedLedIdx === null)) return !viewingBack;
      return true;
    });
  }

  function renderStepHighlights(step) {
    const gTut = document.getElementById('layerTutorialHighlights');
    if (!gTut) return;
    while (gTut.firstChild) gTut.removeChild(gTut.firstChild);
    if (!tutState.open || !step) return;

    let items = step.holes || [];

    if (step.hasLedFocus) {
      const leds = Sim.activeLeds();
      if (tutState.focusedLedIdx !== null && leds[tutState.focusedLedIdx]) {
        const led = leds[tutState.focusedLedIdx];
        items = [
          pinItem(...led.pins.VDD,  'VDD',  'red'),
          pinItem(...led.pins.GND,  'GND',  'sky'),
          pinItem(...led.pins.DIN,  'DIN',  'amber'),
          pinItem(...led.pins.DOUT, 'DOUT', 'yellow'),
        ];
      } else {
        leds.forEach(led => {
          const pTL = Sim.holePos(led.col, led.row);
          const pBR = Sim.holePos(led.col + 1, led.row + 1);
          const cx = (pTL.x + pBR.x) / 2;
          const cy = (pTL.y + pBR.y) / 2;
          Sim.el('circle', {
            cx, cy, r: 22,
            fill: 'none', stroke: '#020617', 'stroke-width': 4.4, 'stroke-opacity': 0.80,
          }, gTut);
          Sim.el('circle', {
            cx, cy, r: 22,
            fill: 'none', stroke: '#22d3ee', 'stroke-width': 2.2,
            class: 'tut-hole-ring',
          }, gTut);
        });
        return;
      }
    }

    const isBack = Sim.state.viewMode === 'back';
    const isXray = Sim.state.viewMode === 'xray';
    items = filterItemsForFace(step, items, isBack, isXray);
    if (!items.length) return;
    const dense = items.length > 10;

    // 1. Resolve all pixel coordinates & draw high-contrast pulsing pad rings first (underneath labels)
    const resolved = items.map(item => {
      const [col, row] = item.coord;
      const stroke = COLOR_HEX[item.color] || '#22d3ee';
      const p = Sim.holePos(col, row);
      const dispLabel = formatOverlayPillLabel(item, isBack, dense);
      return { item, dispLabel, stroke, p };
    });

    resolved.forEach(({ stroke, p }) => {
      Sim.el('circle', {
        cx: p.x, cy: p.y, r: 11.5,
        fill: 'none', stroke: '#020617', 'stroke-width': 4.6, 'stroke-opacity': 0.85,
      }, gTut);
      Sim.el('circle', {
        cx: p.x, cy: p.y, r: 11.5,
        fill: 'none', stroke, 'stroke-width': 2.5,
        class: 'tut-hole-ring',
      }, gTut);
    });

    // 2. Seed static component/zone label boxes & soft avoid zones so pills NEVER collide with board text!
    const placedBoxes = [];
    const avoidZones = [];
    const PX_MM = Sim.PITCH / Sim.PITCH_MM;

    if (!isBack) {
      if (step.id >= 9) {
        const pTL = Sim.holePos(1, 18), pBR = Sim.holePos(4, 20);
        const cx = (pTL.x + pBR.x) / 2, cy = (pTL.y + pBR.y) / 2;
        const bw = 6.0 * PX_MM;
        placedBoxes.push({ x: cx - 28, y: cy - bw / 2 - 14, w: 56, h: 12 });
      }
      if (step.id >= 10) {
        const p7s = Sim.holePos(7, 19);
        const swH = 4.3 * PX_MM;
        placedBoxes.push({ x: p7s.x - 30, y: p7s.y - swH / 2 - 15, w: 60, h: 13 });
        avoidZones.push({ x: p7s.x - 50, y: p7s.y - 25, w: 100, h: 50 });
      }
      if (step.id >= 11) {
        const pTL = Sim.holePos(11, 18), pBR = Sim.holePos(14, 20);
        const cx = (pTL.x + pBR.x) / 2, cy = (pTL.y + pBR.y) / 2;
        const bw = 6.0 * PX_MM;
        placedBoxes.push({ x: cx - 30, y: cy - bw / 2 - 14, w: 60, h: 12 });
      }
    }
    if (isBack || isXray) {
      if (step.id >= 15) {
        const pN = Sim.holePos(10, 20);
        placedBoxes.push({ x: pN.x - 20, y: pN.y + 6, w: 40, h: 13 });
      }
      if (step.id >= 16) {
        const pP = Sim.holePos(7, 20);
        placedBoxes.push({ x: pP.x - 20, y: pP.y + 6, w: 40, h: 13 });
      }
      if (step.id >= 19) {
        const pTopL = Sim.holePos(1, 1), pTopR = Sim.holePos(14, 1);
        const topX = Math.min(pTopL.x, pTopR.x) - 10;
        const topZoneY1 = Sim.holePos(1, 1).y - 16;
        placedBoxes.push({ x: topX + 6, y: topZoneY1 + 1, w: 138, h: 13 });

        const pBotA = Sim.holePos(3, 13), pBotB = Sim.holePos(13, 13);
        const botX = Math.min(pBotA.x, pBotB.x) - 6;
        const botZoneY2 = Sim.holePos(1, 20).y + 12;
        placedBoxes.push({ x: botX + 6, y: botZoneY2 - 14, w: 178, h: 13 });

        const pGap = Sim.holePos(7.5, 8.38);
        placedBoxes.push({ x: pGap.x - 86, y: pGap.y - 7, w: 172, h: 13 });
      }
      if (step.id === 3 || step.id === 18) {
        const p6I = Sim.holePos(6, 9), p9L = Sim.holePos(9, 12);
        const cx = (p6I.x + p9L.x) / 2, cy = (p6I.y + p9L.y) / 2;
        avoidZones.push({ x: cx - 56, y: cy - 34, w: 112, h: 68 });
      }
    }

    const h = 15.0;
    const SVG_MIN_X = 6, SVG_MAX_X = 514, SVG_MIN_Y = 6, SVG_MAX_Y = 789;

    resolved.forEach(({ item, dispLabel, stroke, p }) => {
      if (!dispLabel) return;
      const w = Math.max(32, Math.round(dispLabel.length * 5.4 + 10));

      let hasAbove = false, hasBelow = false, hasLeft = false, hasRight = false;
      resolved.forEach(other => {
        if (other.p === p) return;
        const dx = other.p.x - p.x;
        const dy = other.p.y - p.y;
        if (Math.abs(dx) < 34 && dy < 0 && dy > -90) hasAbove = true;
        if (Math.abs(dx) < 34 && dy > 0 && dy < 90) hasBelow = true;
        if (Math.abs(dy) < 20 && dx < 0 && dx > -40) hasLeft = true;
        if (Math.abs(dy) < 20 && dx > 0 && dx < 40) hasRight = true;
      });

      const offsets = [];
      const pushAbove = (dx, dy) => offsets.push([dx, -dy - h]);
      const pushBelow = (dx, dy) => offsets.push([dx, dy]);
      const pushRight = (dx, dy) => offsets.push([dx + w / 2, dy - h / 2]);
      const pushLeft  = (dx, dy) => offsets.push([-dx - w / 2, dy - h / 2]);

      const isStep10Front = !isBack && step.id === 10;
      const preferBelow = isStep10Front || (hasAbove && !hasBelow) || (item.coord && item.coord[1] === 20);
      const xShift = isStep10Front
        ? (item.coord[0] === 6 ? -44 : (item.coord[0] === 8 ? 44 : 0))
        : (hasLeft && !hasRight ? 18 : (hasRight && !hasLeft ? -18 : 0));

      if (preferBelow) {
        if (isStep10Front) {
          pushBelow(xShift, 26);
          pushBelow(xShift, 42);
        }
        pushBelow(xShift, 15);
        pushBelow(xShift, 24);
        pushBelow(0, 15);
        pushBelow(xShift, 31);
        pushBelow(-26, 24);
        pushBelow(26, 24);
        pushBelow(-34, 34);
        pushBelow(34, 34);
        pushAbove(xShift, 15);
      } else {
        pushAbove(xShift, 15);
        pushAbove(0, 15);
        pushAbove(xShift, 31);
        pushAbove(-26, 15);
        pushAbove(26, 15);
        pushAbove(-34, 31);
        pushAbove(34, 31);
        pushBelow(xShift, 15);
      }
      pushRight(15, 0);
      pushLeft(15, 0);
      pushRight(15, -18);
      pushLeft(15, -18);
      pushRight(15, 18);
      pushLeft(15, 18);
      for (const dy of [47, 63, 79]) {
        for (const dx of [0, -32, 32, -64, 64]) {
          if (preferBelow) {
            pushBelow(dx, dy);
            pushAbove(dx, dy);
          } else {
            pushAbove(dx, dy);
            pushBelow(dx, dy);
          }
        }
      }

      let best = null;
      let bestScore = Infinity;

      for (const [ox, oy] of offsets) {
        let bx = p.x + ox - w / 2;
        let by = p.y + oy;
        bx = Math.max(SVG_MIN_X, Math.min(SVG_MAX_X - w, bx));
        by = Math.max(SVG_MIN_Y, Math.min(SVG_MAX_Y - h, by));
        const box = { x: bx, y: by, w, h };

        let score = 0;
        for (const pb of placedBoxes) {
          if (boxesOverlap(box, pb, 2.5)) score += 10000;
        }
        for (const az of avoidZones) {
          if (boxesOverlap(box, az, 1.5)) score += 2500;
        }
        for (const other of resolved) {
          if (boxHitsCircle(box, other.p.x, other.p.y, 13.5)) score += 2000;
        }
        const cx = bx + w / 2;
        const cy = by + h / 2;
        score += Math.hypot(cx - p.x, cy - p.y) * 1.4;

        if (score < bestScore) {
          bestScore = score;
          best = box;
          if (score < 42) break;
        }
      }

      placedBoxes.push(best);
      const bx = best.x;
      const by = best.y;
      const cx = bx + w / 2;
      const cy = by + h / 2;

      const nx = Math.max(bx, Math.min(p.x, bx + w));
      const ny = Math.max(by, Math.min(p.y, by + h));
      const dist = Math.hypot(nx - p.x, ny - p.y);
      if (dist > 11.5) {
        const ux = (nx - p.x) / dist;
        const uy = (ny - p.y) / dist;
        Sim.el('line', {
          x1: (p.x + ux * 11.5).toFixed(1),
          y1: (p.y + uy * 11.5).toFixed(1),
          x2: nx.toFixed(1),
          y2: ny.toFixed(1),
          stroke, 'stroke-width': 1.1, 'stroke-opacity': 0.85,
        }, gTut);
      }

      Sim.el('rect', {
        x: bx.toFixed(1), y: by.toFixed(1), width: w, height: h, rx: 4,
        fill: '#020617', 'fill-opacity': 0.96, stroke, 'stroke-width': 1.3,
      }, gTut);
      const t = Sim.el('text', {
        x: cx.toFixed(1), y: (cy + 3.1).toFixed(1), 'text-anchor': 'middle',
        fill: stroke, class: 'tut-hole-label',
      }, gTut);
      t.textContent = dispLabel;
    });
  }

  function renderPracticeRampCard(step) {
    const subEl = document.getElementById('tutSubControls');
    if (!subEl) return;
    subEl.classList.remove('hidden');

    if (tutState.practiceSkipped) {
      subEl.innerHTML = `
        <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2">
          <span class="text-[11px] font-mono text-slate-400">Optional 20-Min Confidence Ramp skipped</span>
          <button type="button" data-skip-practice="1" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 transition">
            Show Warm-Up
          </button>
        </div>
      `;
    } else {
      const items = [
        'Solder 5–10 spare 330Ω resistors (you have 49 spares!) on a spare 3×7 or 2×8 cm practice board — NOT your 4×6 cm keychain board.',
        'Solder 5 short 30 AWG wires onto the practice board (strip 2–3 mm, tiny dot of AD-223 flux, pre-tin, solder in < 1.5 s).',
        'Intentionally make a solder bridge between two adjacent pads, add a tiny dab of AD-223 flux, and wick it completely clean with Goot CP-2515 (optional: clear 1 hole with Pro\'sKit DP-366D).',
      ];
      const listHtml = items.map((txt, idx) => `
        <label class="tut-check-item flex items-start gap-2.5 cursor-pointer select-none group">
          <input type="checkbox" data-practice-idx="${idx}" ${tutState.practiceChecks[idx] ? 'checked' : ''} class="accent-emerald-500 w-3.5 h-3.5 mt-0.5 cursor-pointer shrink-0" />
          <span class="text-xs text-slate-200 leading-snug group-hover:text-white transition">${txt}</span>
        </label>
      `).join('');

      subEl.innerHTML = `
        <div class="p-3 rounded-xl bg-slate-950/90 border border-emerald-500/35 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10.5px] font-mono uppercase tracking-wider text-emerald-300 font-bold">Optional · 20-Min Confidence Ramp (Practice Board)</span>
            <button type="button" data-skip-practice="1" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition shrink-0">
              Skip Warm-Up
            </button>
          </div>
          <p class="text-[11px] text-slate-300 leading-snug">Spend 20 stress-free minutes on a spare practice board first. The moment you prove to yourself <strong class="text-emerald-300">"I can erase any mistake in 5 seconds,"</strong> most of the fear disappears.</p>
          <div class="space-y-1.5">${listHtml}</div>
        </div>
      `;

      subEl.querySelectorAll('[data-practice-idx]').forEach(cb => {
        cb.addEventListener('change', () => {
          tutState.practiceChecks[Number(cb.dataset.practiceIdx)] = cb.checked;
        });
      });
    }

    const toggleBtn = subEl.querySelector('[data-skip-practice]');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        tutState.practiceSkipped = !tutState.practiceSkipped;
        renderPracticeRampCard(step);
        syncTutorialPadding();
      });
    }
  }

  function renderLedFocusBar(step) {
    const subEl = document.getElementById('tutSubControls');
    if (!subEl) return;
    if (step.hasPracticeRamp) {
      renderPracticeRampCard(step);
      return;
    }
    if (!step.hasLedFocus) {
      subEl.classList.add('hidden');
      subEl.innerHTML = '';
      return;
    }

    const leds = Sim.activeLeds();
    if (tutState.focusedLedIdx !== null && tutState.focusedLedIdx >= leds.length) {
      tutState.focusedLedIdx = null;
    }

    subEl.classList.remove('hidden');
    const btnsHtml = [
      `<button type="button" data-led-focus="all" class="px-2 py-1 rounded-md text-[11px] font-mono font-semibold border transition ${
        tutState.focusedLedIdx === null
          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
          : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
      }">All (${leds.length})</button>`,
      ...leds.map(l => `
        <button type="button" data-led-focus="${l.idx}" class="px-2 py-1 rounded-md text-[11px] font-mono font-semibold border transition ${
          tutState.focusedLedIdx === l.idx
            ? 'bg-pink-500/25 border-pink-400 text-pink-200'
            : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
        }">L${l.idx}</button>
      `),
    ].join('');

    let focusCard = '';
    if (tutState.focusedLedIdx !== null && leds[tutState.focusedLedIdx]) {
      const l = leds[tutState.focusedLedIdx];
      focusCard = `
        <div class="mt-2 p-2.5 rounded-lg bg-slate-900/95 border border-pink-500/35 text-xs">
          <div class="font-bold text-pink-300 mb-1">${l.label} — Block ${Sim.fmtCoord(l.col, l.row)}–${Sim.fmtCoord(l.col + 1, l.row + 1)}</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 font-mono text-[11px]">
            <span class="px-1.5 py-0.5 rounded bg-red-500/15 text-red-300 border border-red-500/30">VDD → ${Sim.fmtCoord(...l.pins.VDD)}</span>
            <span class="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30">GND → ${Sim.fmtCoord(...l.pins.GND)}</span>
            <span class="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">DIN → ${Sim.fmtCoord(...l.pins.DIN)}</span>
            <span class="px-1.5 py-0.5 rounded bg-yellow-500/15 text-yellow-200 border border-yellow-500/30">DOUT → ${Sim.fmtCoord(...l.pins.DOUT)}</span>
          </div>
        </div>
      `;
    }

    subEl.innerHTML = `
      <div class="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2.5">
        <div class="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
          <div class="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-semibold mb-1.5">Your Verified 5mm RGB LED Leg Order (Left → Right, Legs Down):</div>
          <div class="grid grid-cols-4 gap-1 text-center font-mono text-[10px]">
            <div class="p-1.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300"><strong class="block">Pin 1 (Short)</strong>DIN</div>
            <div class="p-1.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-300"><strong class="block">Pin 2 (2nd Long)</strong>GND (0V)</div>
            <div class="p-1.5 rounded bg-red-500/15 border border-red-500/30 text-red-300"><strong class="block">Pin 3 (LONGEST!)</strong>VDD (+5V)</div>
            <div class="p-1.5 rounded bg-yellow-500/15 border border-yellow-500/30 text-yellow-200"><strong class="block">Pin 4 (Short)</strong>DOUT</div>
          </div>
        </div>
        <div>
          <div class="text-[10.5px] font-mono uppercase tracking-wider text-cyan-300 mb-1.5">Click Any LED Below (or Directly on the Board!) to Inspect Its 4 Holes:</div>
          <div class="flex flex-wrap gap-1">${btnsHtml}</div>
          ${focusCard}
        </div>
      </div>
    `;

    subEl.querySelectorAll('[data-led-focus]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.ledFocus;
        tutState.focusedLedIdx = val === 'all' ? null : Number(val);
        renderLedFocusBar(step);
        renderStepHighlights(step);
      });
    });
  }

  function populateStepJump(steps) {
    const jumpEl = document.getElementById('tutStepJump');
    if (!jumpEl) return;
    jumpEl.innerHTML = steps.map((s, idx) =>
      `<option value="${idx}">${idx + 1}. ${s.title.replace(/^Step \d+ — /, '')}</option>`
    ).join('');
    jumpEl.value = String(tutState.stepIdx);
  }

  function updateChecklistProgress(step) {
    const checks = getChecks(step);
    const done = checks.filter(Boolean).length;
    const total = step.checkItems.length;
    const badge = document.getElementById('tutCheckStatus');
    const nextBtn = document.getElementById('tutNextBtn');

    if (badge) {
      if (total === 0 || done === total) {
        badge.className = 'text-[10.5px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/35';
        badge.textContent = 'Verified';
      } else {
        badge.className = 'text-[10.5px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700';
        badge.textContent = `${done}/${total} checked`;
      }
    }

    const steps = buildTutorialSteps();
    const isLast = tutState.stepIdx === steps.length - 1;
    if (nextBtn) {
      nextBtn.disabled = false;
      nextBtn.textContent = isLast ? 'Finish Guide' : 'Next Step →';
    }
  }

  function getStepMeta(step) {
    const id = step.id;
    let phase = 'Phase 1 · Board Setup';
    if (id >= 3 && id <= 8) phase = 'Phase 1 · Back Parts';
    else if (id >= 9 && id <= 11) phase = 'Phase 2 · Front Controls';
    else if (id === 12) phase = 'Phase 2 · Heart LEDs';
    else if (id >= 13 && id <= 16) phase = 'Phase 3 · 30 AWG Wiring';
    else if (id >= 17 && id <= 18) phase = 'Phase 4 · Safety & MCU';
    else if (id >= 19) phase = 'Phase 5 · Insulate & Power';

    const leds = Sim.activeLeds();
    const lastVddCoord = Sim.fmtCoord(...leds[leds.length - 1].pins.VDD);
    const polarityMap = {
      3:  { label: 'Orientation Critical: Notch RIGHT (Col 06)', tone: 'amber' },
      4:  { label: 'Non-Polarized · STAND UPRIGHT · Front Bridge 05L↔06L', tone: 'emerald' },
      5:  { label: 'Non-Polarized · .330 kΩ · Front Bridge 10L↔09L', tone: 'emerald' },
      6:  { label: 'Polarity Critical: Silver Band UP (02N / Back 02G)', tone: 'red' },
      7:  { label: 'Polarity Critical: +14O · −14P · Keep Upright Until Step 19', tone: 'red' },
      8:  { label: 'Solder 3 Front Breakout Bridges (07H/08H/09H) + Check 19 Dots', tone: 'amber' },
      9:  { label: '4-Pin 6×6 Only · 01R–04T · Trim 01T Dead Flat', tone: 'amber' },
      10: { label: 'Check OFF(06S) · COM(07S) · ON(08S)', tone: 'amber' },
      11: { label: '4-Pin 6×6 Only · 11R–14T · Trim 14T Dead Flat', tone: 'amber' },
      12: { label: 'Polarity Critical + Uniform +3.0 mm Spacer', tone: 'red' },
      13: { label: '30 AWG Yellow PVC (<1.5s/joint)', tone: 'amber' },
      14: { label: `30 AWG Red PVC (Post-Diode VCC · 14O→${lastVddCoord})`, tone: 'red' },
      15: { label: '30 AWG Black (4-Col: Blue) · Solder & Trim 09H Flush', tone: 'slate' },
      16: { label: '6V: Wht(4-col Red) · Btns: Pur/Blu(4-col Grn) · Trim 07H/08H/09H Flush', tone: 'purple' },
      17: { label: 'DT9205A · Probe FRONT 06L/09I · Uno 5V First', tone: 'red' },
      18: { label: '8 MHz + B.O.D. 2.7V + NEO_RGB · Pin 1 Dot at 06I (Top-Right)', tone: 'red' },
      19: { label: 'Fold 470µF UP · IPA Clean · Trim Bot Kapton Cols 03–13', tone: 'amber' },
      20: { label: 'Pins Outward · Full Underside Kapton · Push ~0.5mm to Edges', tone: 'emerald' },
      21: { label: 'Optional Acrylic · Thin M2×16 or M2×20 · NO 12×3 Standoffs', tone: 'emerald' },
    };
    return { phase, pol: polarityMap[id] || null };
  }

  function syncTutorial3dBtn() {
    const btn = document.getElementById('tutToggle3dBtn');
    if (!btn) return;
    const is3d = Sim.state.viewMode === 'world';
    btn.textContent = is3d ? '2D Board' : '3D World';
    btn.className = is3d
      ? 'px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/45 transition'
      : 'px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 transition';
  }

  function renderStep() {
    const steps = buildTutorialSteps();
    if (tutState.stepIdx >= steps.length) tutState.stepIdx = steps.length - 1;
    const step = steps[tutState.stepIdx];
    Sim.state.tutorialStepId = step.id;
    const meta = getStepMeta(step);

    document.getElementById('tutStepCounter').textContent = `Step ${tutState.stepIdx + 1} / ${steps.length}`;
    const phaseEl = document.getElementById('tutPhaseBadge');
    if (phaseEl) phaseEl.textContent = meta.phase;
    const progEl = document.getElementById('tutProgressBar');
    if (progEl) progEl.style.width = `${Math.round(((tutState.stepIdx + 1) / steps.length) * 100)}%`;

    document.getElementById('tutStepTitle').textContent = step.title.replace(/^Step \d+ — /, '');
    const toolsBanner = step.tools
      ? `<div class="p-2 rounded-lg bg-slate-950/90 border border-slate-800 text-[10.5px] text-slate-300 leading-snug"><span class="font-mono font-bold text-cyan-300 uppercase tracking-wider">Tools Needed:</span> ${step.tools}</div>`
      : '';
    document.getElementById('tutStepInstr').innerHTML = toolsBanner + step.instr;
    populateStepJump(steps);

    // Beginner-friendly metadata strip (Side + Polarity/Wire badge)
    const metaStrip = document.getElementById('tutMetaStrip');
    if (metaStrip) {
      const sideBadge = step.side === 'back'
        ? '<span class="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/35">BACK FACE (Keyring Top-Right · 14→01 · Print T→A)</span>'
        : '<span class="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">FRONT FACE (Keyring Top-Left · 01→14 · A→T)</span>';
      const toneMap = {
        red:     'bg-red-500/15 text-red-300 border-red-500/40',
        amber:   'bg-amber-500/15 text-amber-300 border-amber-500/40',
        emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
        purple:  'bg-purple-500/20 text-purple-300 border-purple-500/40',
        slate:   'bg-slate-800 text-slate-200 border-slate-600/50',
      };
      const polBadge = meta.pol
        ? `<span class="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-semibold border ${toneMap[meta.pol.tone] || toneMap.slate}">${meta.pol.label}</span>`
        : '';
      metaStrip.innerHTML = sideBadge + polBadge;
    }

    const tipBox = document.getElementById('tutTipBox');
    if (step.tip) {
      tipBox.classList.remove('hidden');
      document.getElementById('tutTipText').textContent = step.tip;
    } else {
      tipBox.classList.add('hidden');
    }

    document.getElementById('tutExpectText').textContent = step.expect;

    // LED focus bar (Step 12 only)
    renderLedFocusBar(step);

    // Hole summary chips
    const holeBadge = document.getElementById('tutHoleBadge');
    const holeList = document.getElementById('tutHoleList');
    if (step.hasLedFocus) {
      holeBadge.classList.remove('hidden');
      holeList.innerHTML = `<span class="text-sky-200">Select L0–L${Sim.activeLeds().length - 1} above or click any LED on the board to see its 4 exact holes.</span>`;
    } else if (step.holes && step.holes.length > 0) {
      holeBadge.classList.remove('hidden');
      const chipColorMap = {
        red:     'bg-red-500/15 text-red-300 border-red-500/35',
        sky:     'bg-sky-500/15 text-sky-300 border-sky-500/35',
        amber:   'bg-amber-500/15 text-amber-300 border-amber-500/35',
        yellow:  'bg-yellow-500/15 text-yellow-200 border-yellow-500/35',
        purple:  'bg-purple-500/20 text-purple-300 border-purple-500/35',
        cyan:    'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
        emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
        slate:   'bg-slate-800 text-slate-200 border-slate-700',
      };
      holeList.innerHTML = step.holes.map(h => {
        const backTag = step.side === 'back'
          ? ` <span class="text-amber-300/90">[Back ${Sim.fmtBackCoord(h.coord[0], h.coord[1])}]</span>`
          : '';
        return `<span class="px-2 py-0.5 rounded-md border ${chipColorMap[h.color] || chipColorMap.slate}">${h.label}${backTag}</span>`;
      }).join('');
    } else {
      holeBadge.classList.add('hidden');
    }

    // Checklist items
    const checklistEl = document.getElementById('tutChecklist');
    const checks = getChecks(step);
    checklistEl.innerHTML = '';
    step.checkItems.forEach((text, ci) => {
      const wrapper = document.createElement('label');
      wrapper.className = 'tut-check-item flex items-start gap-2.5 cursor-pointer select-none group';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.id = `tut-check-${step.id}-${ci}`;
      cb.checked = checks[ci];
      cb.className = 'accent-pink-500 w-3.5 h-3.5 mt-0.5 cursor-pointer shrink-0';
      cb.addEventListener('change', () => {
        checks[ci] = cb.checked;
        updateChecklistProgress(step);
      });
      const lbl = document.createElement('span');
      lbl.className = 'text-xs text-slate-200 leading-snug group-hover:text-white transition';
      lbl.textContent = text;
      wrapper.appendChild(cb);
      wrapper.appendChild(lbl);
      checklistEl.appendChild(wrapper);
    });

    document.getElementById('tutPrevBtn').disabled = tutState.stepIdx === 0;
    updateChecklistProgress(step);

    const bodyEl = document.getElementById('tutPanel-body');
    if (bodyEl) bodyEl.scrollTop = 0;

    // Apply stage-aware body classes cleanly
    document.body.classList.remove(...STAGE_CLASSES);
    if (step.wireNet) {
      document.body.classList.add('tutorial-wire-step');
    } else if (step.completeStep) {
      document.body.classList.add('tutorial-complete-step');
    } else if (step.stage) {
      document.body.classList.add(`tutorial-stage-${step.stage}`);
    }

    // Auto-manage wire layers cleanly without double-rendering or clobbering manual non-wire toggles
    if (step.wireNet) {
      if (!tutState.inWireStep) {
        const l = Sim.state.layers;
        tutState.savedLayers = { vcc: l.vcc, gnd: l.gnd, data: l.data, ctrl: l.ctrl };
      }
      tutState.inWireStep = true;
      Sim.setLayerStates({
        vcc:  step.wireNet === 'vcc',
        gnd:  step.wireNet === 'gnd',
        data: step.wireNet === 'data',
        ctrl: step.wireNet === 'ctrl',
      }, true);
    } else if (tutState.inWireStep) {
      tutState.inWireStep = false;
      if (tutState.savedLayers) {
        Sim.setLayerStates(tutState.savedLayers, true);
      }
    }

    // Auto-switch view (or smoothly orbit 3D camera if already in World Mode)
    if (Sim.state.viewMode === 'world') {
      if (typeof Sim.setWorldCameraPreset === 'function') {
        Sim.setWorldCameraPreset(step.side === 'back' ? 'back' : 'front');
      }
      if (typeof Sim.markWorldDirty === 'function') Sim.markWorldDirty();
    } else {
      Sim.setViewMode(step.side);
    }
    syncTutorial3dBtn();
    syncTutorialPadding();
  }

  function getActiveTutorialHighlightPins(viewingBackOverride, showAll = false) {
    if (!tutState.open) return [];
    const steps = buildTutorialSteps();
    const step = steps[tutState.stepIdx];
    if (!step) return [];
    let items = step.holes || [];
    if (step.hasLedFocus) {
      const leds = Sim.activeLeds();
      if (tutState.focusedLedIdx !== null && leds[tutState.focusedLedIdx]) {
        const led = leds[tutState.focusedLedIdx];
        items = [
          pinItem(...led.pins.VDD,  'VDD',  'red'),
          pinItem(...led.pins.GND,  'GND',  'sky'),
          pinItem(...led.pins.DIN,  'DIN',  'amber'),
          pinItem(...led.pins.DOUT, 'DOUT', 'yellow'),
        ];
      } else {
        items = leds.map(l => ({ coord: [l.col + 0.5, l.row + 0.5], label: `L${l.idx}`, color: 'cyan' }));
      }
    }
    const isBack = typeof viewingBackOverride === 'boolean' ? viewingBackOverride : (step.side === 'back');
    items = filterItemsForFace(step, items, isBack, showAll);
    const dense = items.length > 10;
    return items.map(it => ({
      coord: it.coord,
      label: formatOverlayPillLabel(it, isBack, dense),
      hex: COLOR_HEX[it.color] || '#22d3ee',
    }));
  }

  function renderTutorialOverlay() {
    if (!tutState.open) return;
    const steps = buildTutorialSteps();
    const step = steps[tutState.stepIdx];
    renderStepHighlights(step);
  }

  function refreshTutorialStep() {
    if (!tutState.open) return;
    const leds = Sim.activeLeds();
    if (tutState.focusedLedIdx !== null && tutState.focusedLedIdx >= leds.length) {
      tutState.focusedLedIdx = null;
    }
    renderStep();
  }

  function onBoardLedClick(led) {
    if (!tutState.open) return false;
    const steps = buildTutorialSteps();
    const step = steps[tutState.stepIdx];
    if (!step || !step.hasLedFocus) return false;
    tutState.focusedLedIdx = tutState.focusedLedIdx === led.idx ? null : led.idx;
    renderLedFocusBar(step);
    renderStepHighlights(step);
    syncTutorialPadding();
    return true;
  }

  function setMinimized(minimized) {
    tutState.minimized = minimized;
    const panel = document.getElementById('tutorialPanel');
    const minBtn = document.getElementById('tutMinimizeBtn');
    if (panel) panel.classList.toggle('tut-minimized', minimized);
    document.body.classList.toggle('tutorial-minimized', minimized);
    if (minBtn) minBtn.textContent = minimized ? 'Expand' : 'Minimize';
    syncTutorialPadding();
  }

  function openTutorial() {
    if (typeof Sim.clearPinnedSelection === 'function') {
      Sim.clearPinnedSelection(false);
    }
    if (typeof Sim.hideHoverTooltip === 'function') {
      Sim.hideHoverTooltip();
    }
    const l = Sim.state.layers;
    tutState.savedLayers = { vcc: l.vcc, gnd: l.gnd, data: l.data, ctrl: l.ctrl };
    tutState.inWireStep = false;
    tutState.open = true;
    Sim.state.tutorialMode = true;

    const panel = document.getElementById('tutorialPanel');
    panel.classList.add('tut-open');
    panel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('tutorial-active');
    setMinimized(false);

    const btnToggle = document.getElementById('btnTutorialToggle');
    document.getElementById('btnTutorialLabel').textContent = 'Exit Guide';
    btnToggle.classList.add('bg-pink-600/20', 'border-pink-500/50', 'text-pink-300');
    btnToggle.classList.remove('bg-slate-900', 'border-slate-700', 'text-slate-300');

    renderStep();
  }

  function closeTutorial() {
    tutState.open = false;
    tutState.inWireStep = false;
    Sim.state.tutorialMode = false;
    Sim.state.tutorialStepId = 99;

    const panel = document.getElementById('tutorialPanel');
    panel.classList.remove('tut-open', 'tut-minimized');
    panel.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('tutorial-active', 'tutorial-minimized', ...STAGE_CLASSES);

    const btnToggle = document.getElementById('btnTutorialToggle');
    document.getElementById('btnTutorialLabel').textContent = 'Build Guide';
    btnToggle.classList.remove('bg-pink-600/20', 'border-pink-500/50', 'text-pink-300');
    btnToggle.classList.add('bg-slate-900', 'border-slate-700', 'text-slate-300');
    syncTutorialPadding();

    if (tutState.savedLayers) {
      Sim.setLayerStates(tutState.savedLayers, true);
      tutState.savedLayers = null;
    }
    const gTut = document.getElementById('layerTutorialHighlights');
    if (gTut) while (gTut.firstChild) gTut.removeChild(gTut.firstChild);
    Sim.renderBoard();
  }

  function initTutorial() {
    const btnToggle = document.getElementById('btnTutorialToggle');
    const btnClose  = document.getElementById('tutCloseBtn');
    const btnMin    = document.getElementById('tutMinimizeBtn');
    const btn3d     = document.getElementById('tutToggle3dBtn');
    const btnPrev   = document.getElementById('tutPrevBtn');
    const btnNext   = document.getElementById('tutNextBtn');
    const jumpEl    = document.getElementById('tutStepJump');

    btnToggle.addEventListener('click', () => {
      if (tutState.open) closeTutorial(); else openTutorial();
    });
    btnClose.addEventListener('click', closeTutorial);
    if (btnMin) {
      btnMin.addEventListener('click', () => setMinimized(!tutState.minimized));
    }
    if (btn3d) {
      btn3d.addEventListener('click', () => {
        const steps = buildTutorialSteps();
        const step = steps[tutState.stepIdx];
        if (Sim.state.viewMode === 'world') {
          Sim.setViewMode(step ? step.side : 'front');
        } else {
          Sim.setViewMode('world');
          if (typeof Sim.setWorldCameraPreset === 'function') {
            Sim.setWorldCameraPreset(step && step.side === 'back' ? 'back' : 'front');
          }
        }
        syncTutorial3dBtn();
      });
    }

    btnPrev.addEventListener('click', () => {
      if (tutState.stepIdx > 0) {
        tutState.stepIdx--;
        renderStep();
      }
    });

    btnNext.addEventListener('click', () => {
      const steps = buildTutorialSteps();
      if (tutState.stepIdx < steps.length - 1) {
        tutState.stepIdx++;
        renderStep();
      } else {
        tutState.stepIdx = 0;
        closeTutorial();
        Sim.showToast('Assembly walkthrough complete.');
      }
    });

    if (jumpEl) {
      jumpEl.addEventListener('change', () => {
        tutState.stepIdx = Number(jumpEl.value);
        renderStep();
      });
    }

    window.addEventListener('resize', () => {
      if (tutState.open) syncTutorialPadding();
    });

    document.addEventListener('keydown', (e) => {
      if (!tutState.open) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA')) {
        if (e.key === 'Escape') closeTutorial();
        return;
      }
      if (e.key === 'ArrowRight') btnNext.click();
      if (e.key === 'ArrowLeft' && !btnPrev.disabled) btnPrev.click();
      if (e.key === 'Escape') closeTutorial();
    });
  }

  Object.assign(Sim, {
    buildTutorialSteps,
    renderTutorialOverlay,
    getActiveTutorialHighlightPins,
    syncTutorial3dBtn,
    refreshTutorialStep,
    onBoardLedClick,
    openTutorial,
    closeTutorial,
    initTutorial,
  });
})(window.HeartSim = window.HeartSim || {});
