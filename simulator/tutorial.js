(function (Sim) {
  'use strict';

  // =========================================================================
  // INTERACTIVE 20-STEP BEGINNER-PROOF BUILD TUTORIAL ENGINE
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

  function pinItem(col, row, tag, color = 'cyan') {
    return { coord: [col, row], label: `${Sim.fmtCoord(col, row)}${tag ? ' ' + tag : ''}`, color };
  }

  function fmtDual(col, row) {
    return `<code>${Sim.fmtCoord(col, row)}</code> <span class="text-amber-300/90 font-mono text-[10.5px]">(Back print ${Sim.fmtBackCoord(col, row)})</span>`;
  }

  // Build the 20 ordered steps dynamically so LED count (12 or 10) always stays exact!
  function buildTutorialSteps() {
    const leds = Sim.activeLeds();
    const n = leds.length;
    const ledChainSummary = leds.slice(0, -1).map((l, i) =>
      `${Sim.fmtCoord(...l.pins.DOUT)}→${Sim.fmtCoord(...leds[i + 1].pins.DIN)}`
    ).join(', ');
    const ledVddList = leds.map(l => `LED${l.idx}:${Sim.fmtCoord(...l.pins.VDD)}`).join(', ');
    const ledGndList = leds.map(l => `LED${l.idx}:${Sim.fmtCoord(...l.pins.GND)}`).join(', ');

    return [
      // ── STEP 1 ──
      {
        id: 1,
        title: 'Step 1 — Orient Your Blank 4×6 cm Perfboard (Keyring Top-Left)',
        side: 'front',
        stage: 'blank',
        holes: [],
        instr: `<p>Hold your <code>14×20</code> green perfboard (<code>PY-4cm*6cm 22402A-18</code>) <strong>vertically (portrait)</strong> with the keychain coil &amp; split-ring at the <strong>TOP-LEFT corner (<code>01A</code>)</strong>.</p>
<p>This side facing you is the <strong>Front (Clean Showcase Face)</strong>: columns read left-to-right <code>01 → 14</code>, and rows read top-to-bottom <code>A → T</code> along both left and right edges.</p>
<p><strong>First-Time Soldering Setup:</strong> Wet your sponge (damp, not dripping), set your <code>RELIFE 936</code> iron to <strong><code>320–335 °C</code></strong> for your <code>60/40 0.8 mm</code> rosin-core solder, and tin the tip until shiny silver.</p>`,
        tip: 'Practice 10 joints + 1 wick desolder on a SPARE perfboard first! Rule for every shiny joint (~2s total): touch iron to BOTH pad + leg (1s), feed solder into the pad/leg junction (not the iron), pull solder away first, then iron, and hold still 1s while 60/40 freezes.',
        expect: 'Board held portrait, keychain coil at TOP-LEFT, columns 01→14 across top/bottom, rows A→T down both sides, all 280 pads clean and empty.',
        checkItems: [
          'Board is vertical (4×6 cm) with keychain coil at TOP-LEFT (01A corner)',
          'Columns read 01 → 14 left-to-right and rows read A → T top-to-bottom',
          'RELIFE 936 set to 320–335 °C (60/40 solder) & practiced on spare board',
        ],
      },
      // ── STEP 2 ──
      {
        id: 2,
        title: 'Step 2 — Flip to Back Face (Read the Real Silkscreen Carefully!)',
        side: 'back',
        stage: 'blank',
        holes: [],
        instr: `<p>Flip the perfboard horizontally like turning a book page so the <strong>Back Face</strong> faces up:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li>The keychain coil is now at the <strong>TOP-RIGHT corner</strong>.</li>
  <li>The factory text <code>PY-4cm*6cm 2.54MM 22402A-18</code> runs down the <strong>RIGHT edge</strong>.</li>
  <li>Columns are mirrored left-to-right: <code>14 → 01</code> (Column <code>01</code> is right next to the keychain at TOP-RIGHT).</li>
  <li><strong>CRITICAL FACTORY SILKSCREEN NOTE:</strong> On this board's Back Face, the left-edge row letters are printed <strong>upside-down (<code>T</code> at top → <code>A</code> at bottom)</strong>! The simulator shows <strong>BOTH</strong>: yellow <code>PRT</code> (what is actually printed on your green board) and cyan <code>REF</code> (matching Front rows <code>A → T</code>). Every Back step below lists both!</li>
</ul>`,
        tip: 'Never flip the board vertically! Always verify: Keychain coil = TOP-RIGHT, "PY-4cm*6cm" = RIGHT edge, Col 14 = LEFT, Col 01 = RIGHT. When counting a hole on the Back, match the yellow "Back print" coordinate!',
        expect: 'Keychain coil at TOP-RIGHT, "PY-4cm*6cm" on the RIGHT edge, columns 14→01 left-to-right, and printed Back row "T" at the very top matching the simulator.',
        checkItems: [
          'Board flipped horizontally: keychain coil is at TOP-RIGHT',
          'Factory text "PY-4cm*6cm 2.54MM 22402A-18" is on the RIGHT edge',
          'Understood that printed Back rows run T (top) → A (bottom), matching the yellow PRT edge on screen',
        ],
      },
      // ── STEP 3 ──
      {
        id: 3,
        title: 'Step 3 — Back: 8-Pin DIP IC Socket (06I–09L, Horizontal)',
        side: 'back',
        stage: 'back-parts',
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
<p>Tape it flat with masking tape, flip to the empty Front Face, <strong>tack ONLY 1 corner pin first</strong>, check the socket sits dead flat against the Back, then solder the remaining 7 pins cleanly. Trim nothing unless a leg sticks out unevenly.</p>`,
        tip: 'Leave the ATtiny85 chip OUT of the socket until Step 18! Checking flatness after just 1 corner pin makes it trivial to straighten if it tilted.',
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
        title: 'Step 4 — Back: 0.1µF (104) Ceramic Cap (05J & 05L)',
        side: 'back',
        stage: 'back-parts',
        holes: [
          pinItem(5, 10, 'GND', 'sky'),
          pinItem(5, 12, 'VCC', 'red'),
        ],
        instr: `<p>Take one <strong>0.1µF (100nF) ceramic disc capacitor</strong> marked <code>104</code> (orange/tan disc). It has <strong>no polarity</strong>.</p>
<p>Insert its 2 legs from the <strong>Back Face</strong> right beside the RIGHT end of the DIP-8 socket in Column <code>05</code>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li>${fmtDual(5, 10)} → GND leg (sits beside Pin 1 <code>06I</code>; will route above the socket to Pin 4 <code>09I</code> in Step 15)</li>
  <li>${fmtDual(5, 12)} → VCC leg (1-hole jump from ATtiny Pin 8 VCC at <code>06L</code> / Back <code>06I</code>)</li>
</ul>
<p>Gently tilt the ceramic disc flat inside the center bay so it stays low-profile, tape it, flip to Front, solder both legs, and trim flush (wear safety glasses!).</p>`,
        tip: 'Trim the legs on the Front Face flush right above the shiny solder fillet so the Front stays completely smooth and jewelry-clean.',
        expect: '0.1µF orange/tan disc tucked flat on Back at Col 05 (printed Back 05K & 05I) right beside the socket; two clean flush silver dots on Front.',
        checkItems: [
          'Legs inserted into 05J (Back print 05K) and 05L (Back print 05I)',
          'Cap body tucked flat inside center bay (does not hang over Rows H or M)',
          'Soldered cleanly on Front and trimmed flush',
        ],
      },
      // ── STEP 5 ──
      {
        id: 5,
        title: 'Step 5 — Back: 330Ω 1/4W Data Resistor (10I & 10L)',
        side: 'back',
        stage: 'back-parts',
        holes: [
          pinItem(10, 9, 'OUT→DIN', 'amber'),
          pinItem(10, 12, 'IN←PB0', 'amber'),
        ],
        instr: `<p>Take one <strong>330Ω 1/4W axial resistor</strong> — your blue 5-band metal-film resistor (<code>orange-orange-black-black-brown</code>) or a tan 4-band (<code>orange-orange-brown-gold</code>). Resistors have <strong>no polarity</strong>.</p>
<p>Use your pliers to bend both leads 90° tightly right next to the resistor body so they span 3 holes (<code>7.62 mm</code>), and insert from the <strong>Back Face</strong> beside the LEFT end of the DIP socket in Column <code>10</code>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li>${fmtDual(10, 9)} → Data OUT side (routes down to LED 0 DIN)</li>
  <li>${fmtDual(10, 12)} → Data IN side (1-hole jump from ATtiny Pin 5 PB0 at <code>09L</code> / Back <code>09I</code>)</li>
</ul>
<p>Tape flat against the Back board, flip to Front, solder both legs, and trim flush.</p>`,
        tip: 'Always double-check with your DT9205A multimeter in resistance mode (2kΩ range): must read ~325–335 Ω so you never accidentally install a 330 kΩ or 33 Ω part.',
        expect: 'Blue 330Ω resistor sits flat between 10I (Back 10L) and 10L (Back 10I) beside the socket; two clean flush silver dots on the Front.',
        checkItems: [
          'Confirmed ~330 Ω on DT9205A multimeter',
          'Inserted flat into 10I (Back print 10L) and 10L (Back print 10I)',
          'Soldered on Front and trimmed flush',
        ],
      },
      // ── STEP 6 ──
      {
        id: 6,
        title: 'Step 6 — Back: 1N4007 Voltage-Drop Diode (02N & 02Q)',
        side: 'back',
        stage: 'back-parts',
        holes: [
          pinItem(2, 14, 'K(Band)', 'red'),
          pinItem(2, 17, 'A(Black)', 'purple'),
        ],
        instr: `<p>Take one <strong>1N4007 DO-41 axial diode</strong>. <strong>POLARITY IS CRITICAL:</strong> find the <strong>silver/grey ring (Cathode K)</strong> at one end.</p>
<p>Bend its leads 90° and insert vertically from the <strong>Back Face</strong> into Column <code>02</code> (near the <strong>RIGHT edge</strong> in Back view, right beside the <code>PY-4cm*6cm</code> text):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>${fmtDual(2, 14)} (UPPER hole, toward keychain/top)</strong> ← <strong>Silver Cathode Band (K)</strong> facing UP</li>
  <li><strong>${fmtDual(2, 17)} (LOWER hole, toward bottom)</strong> ← <strong>Plain Black Anode (A)</strong> facing DOWN</li>
</ul>
<p>Seat it flat against the Back board, flip to Front, solder cleanly, and trim flush.</p>`,
        tip: 'Remember: Silver Band UP toward the keychain! Check with DT9205A diode mode after soldering: Red probe on 02Q (Back 02D), Black probe on 02N (Back 02G) must read ~0.5–0.7 V.',
        expect: '1N4007 seated flat at Col 02 (Back 02G & 02D) with silver stripe unmistakably pointing UP toward the keychain.',
        checkItems: [
          'Silver cathode stripe points UP into 02N (Back print 02G)',
          'Plain black anode end goes DOWN into 02Q (Back print 02D)',
          'Soldered on Front, trimmed flush, and diode test reads ~0.5–0.7 V',
        ],
      },
      // ── STEP 7 ──
      {
        id: 7,
        title: 'Step 7 — Back: 470µF 10V Cap Bent Flat UPWARD (14O & 14P)',
        side: 'back',
        stage: 'back-parts',
        holes: [
          pinItem(14, 15, '+ VCC', 'red'),
          pinItem(14, 16, '− GND', 'sky'),
        ],
        instr: `<p>Take your compact <strong>470µF 10V (6×11 mm)</strong> electrolytic capacitor. <strong>POLARITY &amp; BEND DIRECTION ARE BOTH CRITICAL:</strong></p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>${fmtDual(14, 15)} (UPPER hole)</strong> ← <strong>Longer leg (+)</strong> positive VCC side (NO stripe)</li>
  <li><strong>${fmtDual(14, 16)} (LOWER hole)</strong> ← <strong>Shorter leg (−)</strong> marked by the pale grey stripe down the black can</li>
</ul>
<p>Leave ~1.5 mm of lead sticking out on the Back so you can reach pads <code>14O/14P</code> for wiring later, and gently <strong>bend the black cylinder 90° flat UPWARD along Column 14 (pointing UP toward the top / Row K, Back Row J)</strong>!</p>
<p><strong>NEVER bend it downward</strong> — bending down covers pads <code>14R–14T</code> and blocks the COLOR push button in Step 11!</p>
<p>Tape it flat, flip to Front, solder both legs, and trim flush.</p>`,
        tip: 'Bending the 470µF cap UPWARD along Col 14 keeps COLOR button pads (14R–14T) 100% open AND leaves clear room below 14P for the bottom CR2032 holder (+) tab!',
        expect: 'Black 470µF cylinder lies flat along the LEFT edge (Col 14 in Back view) pointing UPWARD from Back 14F/14E toward Back Row J; + leg in 14O (14F), − stripe leg in 14P (14E).',
        checkItems: [
          'Long (+) leg confirmed in 14O (Back print 14F); (−) stripe leg in 14P (Back print 14E)',
          'Cap body bent 90° flat UPWARD toward Row K (Back Row J) — NOT downward!',
          'Left ~1.5 mm lead clearance at 14O/14P; soldered on Front and trimmed flush',
        ],
      },
      // ── STEP 8 ──
      {
        id: 8,
        title: 'Step 8 — Inspect Clean Front: 5 Back Parts (16 Silver Dots)',
        side: 'front',
        stage: 'front-dots',
        holes: [
          pinItem(6, 9, 'P1', 'slate'), pinItem(7, 9, '', 'slate'), pinItem(8, 9, '', 'slate'), pinItem(9, 9, 'P4', 'slate'),
          pinItem(6, 12, 'P8', 'slate'), pinItem(7, 12, '', 'slate'), pinItem(8, 12, '', 'slate'), pinItem(9, 12, 'P5', 'slate'),
          pinItem(5, 10, 'C1', 'sky'), pinItem(5, 12, 'C1', 'red'),
          pinItem(10, 9, 'R1', 'amber'), pinItem(10, 12, 'R1', 'amber'),
          pinItem(2, 14, 'D1', 'red'), pinItem(2, 17, 'D1', 'purple'),
          pinItem(14, 15, 'C2+', 'red'), pinItem(14, 16, 'C2−', 'sky'),
        ],
        instr: `<p>Turn the board back to the <strong>Front Face</strong> (keychain coil at TOP-LEFT, rows <code>A → T</code> top-to-bottom)! All <strong>5 back-mounted parts (16 solder joints total)</strong> should show ONLY tiny flat silver dots on the Front:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>8 pins:</strong> DIP-8 Socket (<code>06I–09L</code>)</li>
  <li><strong>2 pins:</strong> 0.1µF Cap (<code>05J</code>, <code>05L</code>)</li>
  <li><strong>2 pins:</strong> 330Ω Resistor (<code>10I</code>, <code>10L</code>)</li>
  <li><strong>2 pins:</strong> 1N4007 Diode (<code>02N</code>, <code>02Q</code>)</li>
  <li><strong>2 pins:</strong> 470µF Cap (<code>14O</code>, <code>14P</code>)</li>
</ul>
<p>Inspect under your <code>TE-801</code> magnifier light: every dot should be shiny silver, trimmed completely flush, with zero solder bridges touching neighboring pads.</p>`,
        tip: 'Now is the easiest moment to touch up any dull joint or wick away a bridge (flux + Goot CP-2515 wick) — before the Front LEDs cover the board!',
        expect: 'Front face looks super clean and flat with 16 tiny shiny silver dots in the highlighted holes and zero bulky components on the Front.',
        checkItems: [
          'Counted all 16 trimmed silver dots across the 5 back parts',
          'Zero cold/grainy joints and zero accidental pad bridges',
          'Front surface is completely open for controls and LEDs',
        ],
      },
      // ── STEP 9 ──
      {
        id: 9,
        title: 'Step 9 — Front: MODE Push Button (01R–03T)',
        side: 'front',
        stage: 'front-controls',
        holes: [
          pinItem(1, 18, 'SIG', 'purple'),
          pinItem(3, 18, 'SIG', 'purple'),
          pinItem(1, 20, 'GND', 'sky'),
          pinItem(3, 20, 'GND', 'sky'),
        ],
        instr: `<p>First, test your <strong>6×6 mm 4-pin tactile button</strong> with your <code>DT9205A</code> in continuity beep mode: find the two pairs of legs that <strong>ALWAYS beep</strong> even unpressed.</p>
<p>With your <code>TU-506</code> pliers, gently <strong>straighten the slight outward kink</strong> on the 4 legs so the 6.5 mm wide side drops smoothly into the <code>5.08 × 5.08 mm</code> square on the <strong>Front bottom-left (<code>01R–03T</code>)</strong>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><code>01R</code> &amp; <code>03R</code> = always-bridged SIG pair (top)</li>
  <li><code>01T</code> &amp; <code>03T</code> = always-bridged GND pair (bottom)</li>
</ul>
<p>Press flat onto the Front Face, flip to Back, tack 1 leg first to verify it's square and flush, solder all 4 legs, and trim flush.</p>`,
        tip: 'If you rotate a 4-pin tactile button 90°, the internal bridge shorts SIG straight to GND permanently! Always beep-test unpressed first.',
        expect: 'MODE button sits dead flat and square at Front bottom-left (01R–03T). Unpressed: 03R↔03T is OPEN; pressed: 03R↔03T BEEPS.',
        checkItems: [
          'Beep-tested: 01R↔03R and 01T↔03T always beep; 03R↔03T only beeps when pressed',
          'Gently straightened legs, seated flat at 01R–03T, soldered on Back, trimmed flush',
        ],
      },
      // ── STEP 10 ──
      {
        id: 10,
        title: 'Step 10 — Front: PWR ON/OFF Slide Switch (06S–08S)',
        side: 'front',
        stage: 'front-controls',
        holes: [
          pinItem(6, 19, 'OFF(NC)', 'slate'),
          pinItem(7, 19, 'COM', 'purple'),
          pinItem(8, 19, 'ON(+V)', 'purple'),
        ],
        instr: `<p>Insert the <strong>SS12D00G3 3-pin slide switch</strong> on the <strong>Front bottom-center (<code>06S–08S</code>)</strong>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><code>06S</code> = Pin 1 (<strong>OFF / NC</strong> — mechanical anchor only)</li>
  <li><code>07S</code> = Pin 2 (<strong>COM</strong> — center common pin ← raw <code>BATT+</code>)</li>
  <li><code>08S</code> = Pin 3 (<strong>ON</strong> — switched <code>+V</code> output → diode <code>02Q</code>)</li>
</ul>
<p>Sit the body flat and straight along Row S, flip to Back, tack the center pin <code>07S</code> first, verify it's perfectly level from the Front, then solder <code>06S</code> &amp; <code>08S</code> and trim flush.</p>`,
        tip: 'Check with DT9205A continuity: slid LEFT (toward 06S) → 07S↔08S is OPEN (PWR OFF). Slid RIGHT (toward 08S) → 07S↔08S BEEPS (PWR ON).',
        expect: 'Slide switch sits straight and centered along Row S between MODE and COLOR buttons; clicks crisply left/right.',
        checkItems: [
          'Switch seated flat and level at 06S, 07S, 08S on the Front Face',
          'All 3 pins soldered cleanly on Back and trimmed flush',
          'Continuity test: 07S↔08S OPEN when left (OFF), BEEPS when right (ON)',
        ],
      },
      // ── STEP 11 ──
      {
        id: 11,
        title: 'Step 11 — Front: COLOR Push Button (12R–14T)',
        side: 'front',
        stage: 'front-controls',
        holes: [
          pinItem(12, 18, 'SIG', 'purple'),
          pinItem(14, 18, 'SIG', 'purple'),
          pinItem(12, 20, 'GND', 'sky'),
          pinItem(14, 20, 'GND', 'sky'),
        ],
        instr: `<p>Beep-test and gently straighten the 4 legs of your second <strong>6×6 mm 4-pin tactile button</strong> just like Step 9.</p>
<p>Mount it symmetrically on the <strong>Front bottom-right (<code>12R–14T</code>)</strong>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><code>12R</code> &amp; <code>14R</code> = always-bridged SIG pair (top)</li>
  <li><code>12T</code> &amp; <code>14T</code> = always-bridged GND pair (bottom)</li>
</ul>
<p>Flip to Back (notice pads <code>14R/14T</code> are completely clear because you bent the 470µF cap UPWARD in Step 7!), tack 1 pin, check symmetry, solder all 4 legs, and trim flush.</p>`,
        tip: 'Look at the Front Face now: MODE (left), PWR (center), and COLOR (right) form a crisp, symmetric control row along the bottom!',
        expect: 'All 3 symmetric bottom controls sit dead flat and aligned on Front; 12R↔12T only beeps when pressed.',
        checkItems: [
          'Bridged pairs oriented horizontally (12R↔14R and 12T↔14T)',
          'Seated flat on Front at 12R–14T, soldered on Back, trimmed flush',
        ],
      },
      // ── STEP 12 ──
      {
        id: 12,
        title: `Step 12 — Front: Place All ${n} WS2812D-F5 LEDs (+3 mm Standoff)`,
        side: 'front',
        stage: 'leds',
        hasLedFocus: true,
        holes: [], // dynamically supplied by focusedLedIdx or all LEDs!
        instr: `<p>Your <strong>verified 5mm RGB LED leg lengths</strong> (legs down, <strong>LONGEST leg on right-middle</strong>): <code>DIN (short) | GND (2nd long) | VDD +5V (LONGEST) | DOUT (short)</code>.</p>
<p><strong>Secret — ONE Identical Bend Fits All ${n} LEDs!</strong> Every LED on the heart uses the exact same clockwise pin order (<code>DIN→GND→DOUT→VDD</code>), just rotated 0°/90°/180°/270°:</p>
<ol class="list-decimal ml-4 space-y-0.5">
  <li>Hold each LED the same way (longest leg <code>VDD</code> right-middle). Grip ~2 mm below the dome with <code>TU-506</code> pliers and gently stagger <code>DIN</code> &amp; <code>VDD</code> slightly toward you, and <code>GND</code> &amp; <code>DOUT</code> slightly away from you into a tiny <code>2×2</code> square (zero crossing legs!).</li>
  <li>Cut a uniform <strong><code>3.0 mm</code> cardboard spacer strip</strong> and slide it under the LED flange so every bulb stands at the exact same height.</li>
  <li>Use the <strong>LED Focus buttons below</strong> (or click any LED on the board) to drop in LEDs <code>0 → ${n - 1}</code> one by one. <strong>Pro Alignment Trick:</strong> solder ONLY <strong>1 leg</strong> first, flip to Front to check it's laser-straight and level with its neighbors (re-melt that 1 leg to nudge if tilted!), then solder the remaining 3 legs in <strong>&lt;2 seconds each</strong>.</li>
</ol>`,
        tip: 'Always double-check the LONGEST leg goes into the RED (VDD) hole and the 2nd-longest leg goes into the CYAN (GND) hole before soldering! Never solder a tilted LED — fix it while only 1 leg is tacked.',
        expect: `All ${n} milky diffused LEDs stand laser-straight at an identical ~3.0 mm height above the Front Face forming a crisp symmetrical heart, with zero bridged Back pads.`,
        checkItems: [
          'Pre-bent LEDs cleanly using the single zigzag template (~2 mm below flange)',
          'Used a uniform 3.0 mm cardboard spacer strip under every LED',
          `Verified exact 4-hole pin orientation (Longest=VDD, 2nd=GND) for all ${n} LEDs`,
          'Tacked 1 leg -> checked vertical alignment on Front -> soldered remaining 3 legs (<2s each) & trimmed flush',
        ],
      },
      // ── STEP 13 ──
      {
        id: 13,
        title: 'Step 13 — Back Wire 1/4: Data Chain (30 AWG Yellow)',
        side: 'back',
        wireNet: 'data',
        holes: [
          pinItem(9, 12, 'PB0', 'amber'),
          pinItem(10, 12, '330IN', 'amber'),
          pinItem(10, 9, '330OUT', 'amber'),
          pinItem(8, 16, 'L0·DIN', 'amber'),
        ],
        instr: `<p>Flip to <strong>Back View</strong> (Keychain TOP-RIGHT, <code>PY-4cm*6cm</code> on RIGHT). Only the <strong>Yellow Data Chain</strong> is lit. Strip 2–3 mm ends with <code>TU-065A</code> and pre-tin each bare tip before tacking (1–1.5s per joint):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>1-hole jump:</strong> ATtiny Pin 5 ${fmtDual(9, 12)} → 330Ω IN ${fmtDual(10, 12)}</li>
  <li><strong>Resistor to Heart:</strong> 330Ω OUT ${fmtDual(10, 9)} → route down around center bay to <strong>LED 0 DIN</strong> ${fmtDual(8, 16)}</li>
  <li><strong>Heart Daisy-Chain (<code>LED 0 → LED ${n - 1}</code>):</strong> wire each <code>DOUT → next DIN</code>:<br><span class="font-mono text-[10.5px] text-amber-300">${ledChainSummary}</span></li>
  <li>Leave the final LED's <code>DOUT</code> (<code>${Sim.fmtCoord(...leds[n - 1].pins.DOUT)}</code> / Back <code>${Sim.fmtBackCoord(...leds[n - 1].pins.DOUT)}</code>) unconnected.</li>
</ul>`,
        tip: 'DIP-8 Socket Tip: when soldering to socket pad 09L (Back 09I), touch ONLY the outer silver pad rim with the iron angled AWAY from the black plastic socket so you never melt the plastic!',
        expect: 'Continuous insulated Yellow data chain lying flat on the Back from ATtiny 09L through 330Ω (10L→10I) into LED 0 DIN (08P) and around all LEDs.',
        checkItems: [
          'ATtiny Pin 5 (09L / Back 09I) connected cleanly to 330Ω IN (10L / Back 10I)',
          '330Ω OUT (10I / Back 10L) wired cleanly to LED 0 DIN (08P / Back 08E)',
          `All ${n - 1} DOUT → DIN hops soldered from LED 0 through LED ${n - 1}`,
        ],
      },
      // ── STEP 14 ──
      {
        id: 14,
        title: 'Step 14 — Back Wire 2/4: Inner VCC Bus (30 AWG Red)',
        side: 'back',
        wireNet: 'vcc',
        holes: [
          pinItem(2, 14, 'D1·K', 'red'),
          pinItem(5, 12, '0.1µF', 'red'),
          pinItem(6, 12, 'P8·VCC', 'red'),
          pinItem(14, 15, '470µF+', 'red'),
          ...leds.map(l => pinItem(l.pins.VDD[0], l.pins.VDD[1], `L${l.idx}`, 'red')),
        ],
        instr: `<p>Now wire the <strong>Inner Regulated VCC (+5.3V) Bus</strong> in <strong>30 AWG Red insulated wire</strong> (every highlighted Red pad ties together):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Regulated input:</strong> 1N4007 Silver Cathode ${fmtDual(2, 14)} → inner LED <code>VDD</code> ring</li>
  <li><strong>ATtiny85 + Decoupling:</strong> ATtiny Pin 8 ${fmtDual(6, 12)} ↔ <code>0.1µF</code> leg ${fmtDual(5, 12)} ↔ inner VCC ring</li>
  <li><strong>Bulk Cap:</strong> <code>470µF (+)</code> at ${fmtDual(14, 15)} → nearest <strong>left-side (in Back view)</strong> LED <code>VDD</code> (<code>${Sim.fmtCoord(...leds[n - 1].pins.VDD)}</code> / Back <code>${Sim.fmtBackCoord(...leds[n - 1].pins.VDD)}</code>)</li>
  <li><strong>All LED VDD pads:</strong> <span class="font-mono text-[10.5px] text-red-300">${ledVddList}</span></li>
</ul>`,
        tip: 'NEVER bridge Red VCC directly to Raw Battery+ (07T / Back 07A) — regulated VCC MUST begin AFTER the 1N4007 silver cathode band (02N / Back 02G) so the diode drops 6V safely to ~5.3V!',
        expect: 'Every LED VDD pin, ATtiny Pin 8 (06L), 0.1µF (05L), 470µF+ (14O), and 1N4007 Cathode (02N) all beep together in continuity test.',
        checkItems: [
          '1N4007 Cathode (02N / Back 02G) tied into inner VCC bus',
          'ATtiny Pin 8 (06L / Back 06I) and 0.1µF (05L / Back 05I) tied into VCC bus',
          '470µF (+) (14O / Back 14F) tied into VCC bus',
          `All ${n} LED VDD pins connected together`,
        ],
      },
      // ── STEP 15 ──
      {
        id: 15,
        title: 'Step 15 — Back Wire 3/4: Outer GND Bus (30 AWG Black / Blue)',
        side: 'back',
        wireNet: 'gnd',
        holes: [
          pinItem(10, 20, 'BATT−', 'sky'),
          pinItem(12, 20, 'CLR·G', 'sky'),
          pinItem(14, 20, 'CLR·G', 'sky'),
          pinItem(14, 16, '470µF−', 'sky'),
          pinItem(3, 20, 'MOD·G', 'sky'),
          pinItem(5, 10, '0.1µF', 'sky'),
          pinItem(9, 9, 'P4·GND', 'sky'),
          ...leds.map(l => pinItem(l.pins.GND[0], l.pins.GND[1], `L${l.idx}`, 'sky')),
        ],
        instr: `<p>Wire the <strong>Outer GND (0V) Bus</strong> in <strong>30 AWG Black wire</strong> <span class="text-slate-400">(or Blue if using a 4-color spool set)</span>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Bottom Ground Tie:</strong> <code>BATT−</code> ${fmtDual(10, 20)} → <code>COLOR GND</code> (<code>12T/14T</code>, Back <code>12A/14A</code>) → <code>470µF (−)</code> ${fmtDual(14, 16)} → <code>LED 0 GND</code> ${fmtDual(8, 17)}</li>
  <li><strong>MODE GND Tie:</strong> <code>MODE GND</code> ${fmtDual(3, 20)} → <code>LED 1 GND</code> (<code>${Sim.fmtCoord(...leds[1].pins.GND)}</code> / Back <code>${Sim.fmtBackCoord(...leds[1].pins.GND)}</code>)</li>
  <li><strong>ATtiny85 + Decoupling (AROUND SOCKET!):</strong> Route ATtiny Pin 4 ${fmtDual(9, 9)} <strong>UP and AROUND the outside of the DIP-8 socket (along Row H / Back Row M)</strong> to <code>0.1µF</code> ${fmtDual(5, 10)} → outer GND bus. <strong>Never run a wire across the middle of the DIP-8 socket!</strong></li>
  <li><strong>Outer Heart GND Ring:</strong> <span class="font-mono text-[10.5px] text-sky-300">${ledGndList}</span></li>
</ul>`,
        tip: 'Routing 09I → 05J neatly above Row I (along Row H / Back Row M) keeps the DIP-8 socket completely unobstructed when you plug in the ATtiny85 in Step 18!',
        expect: '10T (BATT−), both buttons GND (03T, 12T, 14T), 470µF− (14P), 0.1µF (05J), ATtiny Pin 4 (09I), and all LED GND pins beep together.',
        checkItems: [
          'BATT− pad (10T / Back 10A), 12T, 14T, 470µF− (14P), and LED 0 GND (08Q) linked',
          'MODE GND (03T / Back 03A) linked into outer GND loop',
          'ATtiny Pin 4 (09I) routed OUTSIDE above socket (Row H) to 0.1µF (05J) and GND loop',
          `All ${n} LED GND pins connected around outer ring`,
        ],
      },
      // ── STEP 16 ──
      {
        id: 16,
        title: 'Step 16 — Back Wire 4/4: Pre-Diode 6V & Buttons (Wht / Pur / Blu)',
        side: 'back',
        wireNet: 'ctrl',
        holes: [
          pinItem(7, 20, 'BATT+', 'slate'),
          pinItem(7, 19, 'SW·COM', 'slate'),
          pinItem(8, 19, 'SW·ON', 'slate'),
          pinItem(2, 17, 'D1·A', 'slate'),
          pinItem(3, 18, 'MOD·SIG', 'purple'),
          pinItem(7, 9, 'P2·PB3', 'purple'),
          pinItem(12, 18, 'CLR·SIG', 'sky'),
          pinItem(8, 9, 'P3·PB4', 'sky'),
        ],
        instr: `<p>Solder the final <strong>4 control &amp; pre-diode 6V wires</strong> on the Back <span class="text-slate-400">(if using 4-color spools: Red for 6V, Green for both buttons)</span>:</p>
<ol class="list-decimal ml-4 space-y-0.5">
  <li><strong>WHITE (Raw 6V → Switch COM):</strong> ${fmtDual(7, 20)} → ${fmtDual(7, 19)} (1-hole jump)</li>
  <li><strong>WHITE (Switched 6V → Diode):</strong> ${fmtDual(8, 19)} → ${fmtDual(2, 17)} (1N4007 plain black Anode)</li>
  <li><strong>PURPLE (MODE Signal):</strong> ${fmtDual(3, 18)} → route outside along Col 04–05 up to Row H → ${fmtDual(7, 9)} (ATtiny Pin 2 PB3)</li>
  <li><strong>BLUE (COLOR Signal — AROUND SOCKET!):</strong> ${fmtDual(12, 18)} → route up beside 330Ω (Col 10.5) and <strong>around the OUTSIDE above Row I (Row H / Back Row M)</strong> → ${fmtDual(8, 9)} (ATtiny Pin 3 PB4)</li>
</ol>`,
        tip: 'Keep BOTH button signal wires routed neatly around the OUTSIDE of the DIP-8 socket (never across the middle!), and touch only the outer pad rims of 07I & 08I.',
        expect: 'All 4 paths connected cleanly with zero wires crossing the DIP-8 socket: 07T→07S, 08S→02Q, 03R→07I, and 12R→08I.',
        checkItems: [
          '07T (BATT+ / Back 07A) jumped cleanly to 07S (PWR Switch COM / Back 07B)',
          '08S (PWR Switch ON / Back 08B) wired to 02Q (1N4007 Anode / Back 02D)',
          '03R (MODE SIG / Back 03C) wired outside socket to 07I (Pin 2 PB3 / Back 07L)',
          '12R (COLOR SIG / Back 12C) wired outside socket to 08I (Pin 3 PB4 / Back 08L)',
        ],
      },
      // ── STEP 17 ──
      {
        id: 17,
        title: 'Step 17 — Mandatory Multimeter Safety Checks (Socket Still Empty!)',
        side: 'back',
        stage: 'back-full',
        holes: [
          pinItem(2, 14, 'VCC(K)', 'red'),
          pinItem(10, 20, 'BATT−', 'sky'),
          pinItem(7, 20, 'BATT+', 'purple'),
          pinItem(2, 17, 'SW→D1', 'purple'),
          pinItem(6, 12, 'P8·VCC', 'red'),
          pinItem(9, 9, 'P4·GND', 'sky'),
        ],
        instr: `<p><strong>DO NOT skip this step!</strong> With the DIP-8 socket still empty and NO batteries attached, run all 4 checks on your <code>DT9205A</code> multimeter:</p>
<ol class="list-decimal ml-4 space-y-1">
  <li><strong>Zero VCC↔GND Short (Probe Polarity Matters!):</strong> Continuity/Diode mode — put <strong>RED probe on <code>02N</code> (Back <code>02G</code>, VCC)</strong> and <strong>BLACK probe on <code>10T</code> (Back <code>10A</code>, GND)</strong>. After a brief &lt;0.5s chirp as 470µF charges, it must stay <strong>SILENT</strong> (reversing probes can trigger WS2812 ESD diodes!).</li>
  <li><strong>Switch Isolation:</strong> Probes on <code>07T</code> (Back <code>07A</code>) &amp; <code>02Q</code> (Back <code>02D</code>): <strong>OPEN / silent</strong> with PWR left (OFF); <strong>BEEPS</strong> with PWR right (ON).</li>
  <li><strong>Diode Polarity:</strong> Diode mode — RED on <code>02Q</code> (Back <code>02D</code>), BLACK on <code>02N</code> (Back <code>02G</code>) reads <code>0.5–0.7 V</code>; reversed reads <code>1 / OL</code>.</li>
  <li><strong>Empty-Socket Power Test:</strong> Temporarily touch 2× CR2032 6V pack (+ to <code>07T</code>, − to <code>10T</code>). Measure DC Volts across socket Pin 8 (<code>06L</code> / Back <code>06I</code>) and Pin 4 (<code>09I</code> / Back <code>09L</code>): <strong>0.00 V when OFF</strong>, and <strong>~4.7–5.6 V when ON</strong>! (Fresh 3.25V Energizers with dark LEDs normally read ~5.4–5.6 V; a random LED flash with empty socket is harmless.)</li>
</ol>`,
        tip: 'If Check #1 beeps continuously (with RED on 02N and BLACK on 10T), STOP and find the solder bridge under your TE-801 magnifier before inserting the ATtiny85!',
        expect: 'No VCC↔GND short, switch isolates cleanly, diode reads ~0.6 V forward, and empty socket reads ~4.7–5.6 V ONLY when PWR is ON.',
        checkItems: [
          'RED on 02N (Back 02G) & BLACK on 10T (Back 10A) stays SILENT (no short)',
          '07T ↔ 02Q isolates cleanly with PWR OFF and beeps with PWR ON',
          'Diode forward 0.5–0.7 V (02Q→02N), reverse OL / 1',
          'Empty socket 06L ↔ 09I reads 4.7–5.6 V with PWR ON and 0.00 V with PWR OFF',
        ],
      },
      // ── STEP 18 ──
      {
        id: 18,
        title: 'Step 18 — Insert Flashed ATtiny85-20PU Into Back Socket',
        side: 'back',
        stage: 'back-full',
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
        instr: `<p>Slide <strong>PWR OFF</strong> and disconnect any test batteries.</p>
<p>Ensure your <strong>ATtiny85</strong> was flashed on your breadboard at <strong><code>8 MHz (internal)</code></strong> with <strong>Tools → Burn Bootloader</strong> executed once, using your breadboard-verified <strong><code>NEO_GRB</code></strong> color order (see <code>firmware/heart_keychain_12led/heart_keychain_12led.ino</code> or the Sketch tab).</p>
<p>Gently press the 8 legs straight against a flat table if splayed, align the chip's <strong>half-moon notch &amp; Pin 1 dot to the RIGHT in Back View (<code>Col 06</code> / <code>PY-4cm*6cm</code> edge — matching the socket notch!)</strong>, and press it evenly into <code>06I–09L</code>.</p>`,
        tip: 'Now is a great moment for a quick live smoke test before taping up the Back: touch your test 6V pack (+ to 07T, − to 10T) and slide PWR ON — verify all LEDs light up Pink and both MODE & COLOR buttons respond!',
        expect: 'ATtiny85 sits flush inside the 06I–09L DIP socket with chip notch pointing RIGHT (Col 06 side), zero bent pins, and quick test powers all LEDs cleanly.',
        checkItems: [
          'ATtiny85 flashed at 8 MHz internal (Burn Bootloader run once, NEO_GRB)',
          'PWR OFF and test leads disconnected before insertion',
          'Chip notch & Pin 1 dot point RIGHT in Back View (Col 06 / PY-4cm*6cm side)',
          'All 8 legs seated cleanly inside socket holes; quick live bench test passed!',
        ],
      },
      // ── STEP 19 ──
      {
        id: 19,
        title: 'Step 19 — Solder Battery Pigtails FIRST, IPA Clean & Split Kapton',
        side: 'back',
        stage: 'kapton',
        holes: [
          pinItem(7, 20, 'BATT+ Lead', 'slate'),
          pinItem(10, 20, 'BATT− Lead', 'sky'),
        ],
        instr: `<p><strong>1. Solder the 2 Battery Pigtails FIRST (BEFORE taping!):</strong> Because the bottom CR2032 holder will completely cover pads <code>07T</code> &amp; <code>10T</code> once stuck down, solder two ~6 cm insulated flying leads right now and route both neatly out to the <strong>LEFT edge (Col 14 side in Back view)</strong>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>WHITE (or Red) ~6 cm pigtail</strong> → ${fmtDual(7, 20)} (<code>BATT+</code>)</li>
  <li><strong>BLACK (or Blue) ~6 cm pigtail</strong> → ${fmtDual(10, 20)} (<code>BATT−</code>)</li>
</ul>
<p><strong>2. Flux Cleanup:</strong> Dip cotton swabs in <strong>90–99% Isopropyl Alcohol</strong> and scrub sticky brown rosin flux off all Back joints (and any spots on Front). Let dry completely.</p>
<p><strong>3. Split Kapton + Plastic Shield:</strong> Apply <strong>2 overlapping layers of 20 mm Kapton tape</strong> + a thin piece of rigid plastic (cut from an old gift card) over two separate zones, keeping both pigtails poking cleanly out the left edge:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Top Zone:</strong> covers Front <code>Rows A–H</code> (Back print <code>T–M</code>)</li>
  <li><strong>Bottom Zone:</strong> covers Front <code>Rows M–T</code> (Back print <code>H–A</code>)</li>
  <li><strong>LEAVE CENTER BAY OPEN:</strong> keep <code>Rows I–L</code> (Back print <code>L–I</code>) uncovered so you can pop out the ATtiny85 to reprogram anytime!</li>
</ul>`,
        tip: 'Double-check you didn\'t tape over the center DIP-8 socket bay (Rows I–L) and that both battery pigtails (~6 cm) emerge cleanly past the edge before Step 20!',
        expect: 'Two ~6 cm battery pigtails soldered to 07T (Back 07A) & 10T (Back 10A), flux-free board, 2 layers of Kapton + rigid plastic on Top & Bottom zones, and open center socket bay.',
        checkItems: [
          'Soldered ~6 cm White (07T / Back 07A) and Black (10T / Back 10A) battery pigtails BEFORE taping',
          'All brown flux scrubbed clean with 90–99% IPA and completely dry',
          'Top (A–H) & Bottom (M–T) zones covered in 2 layers of Kapton + thin plastic; center socket (I–L) open',
        ],
      },
      // ── STEP 20 ──
      {
        id: 20,
        title: 'Step 20 — Prep & Mount CR2032 Holders, Series Wire & Live Test',
        side: 'back',
        completeStep: true,
        holes: [
          pinItem(7, 20, 'BATT+', 'red'),
          pinItem(10, 20, 'BATT−', 'sky'),
        ],
        instr: `<p><strong>1. Prep &amp; Solder Your PCB-Mount CR2032 Holders BEFORE Sticking Them Down (CRITICAL!):</strong> Your holders have <strong>2 vertical metal pins coming out the bottom</strong> — <strong>DO NOT twist them</strong> (twisting can snap them off!). Instead:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Verify polarity first:</strong> Pop a coin cell in and probe with <code>DT9205A</code> (20V DC): RED on the pin under the <strong>rectangular side housing (+)</strong>, BLACK on the <strong>recessed pin ~3 mm inside the opposite rim (−)</strong> → reads <code>+3.2 V</code>. Remove the cells before soldering!</li>
  <li><strong>Bend both pins 90° flat outward</strong> (away from the center of the holder) using <code>TU-506</code> pliers: the <code>+</code> pin folds flat out past the rectangular tab; the recessed <code>−</code> pin folds flat <strong>underneath the bottom base</strong> reaching near the rim.</li>
  <li><strong>Solder the wires onto those bent-flat pins FIRST</strong> (in your helping hand, &lt;2 s per pin so you don't melt the plastic!), with each insulated wire exiting cleanly sideways out past the rim:
    <br>— <strong>GREEN (Series Link):</strong> Top Holder (<code>+</code>) → Bottom Holder (<code>−</code>)
    <br>— <strong>WHITE Pigtail (from <code>07T</code>):</strong> → Bottom Holder (<code>+</code>)
    <br>— <strong>BLACK Pigtail (from <code>10T</code>):</strong> → Top Holder (<code>−</code>)</li>
  <li><strong>Insulate underside:</strong> Stick 1 strip of Kapton tape flat across the bottom of each holder covering both bent pins &amp; solder joints!</li>
</ul>
<p><strong>2. Mount Both Holders on the Plastic Pads (double-sided foam tape):</strong> Stick a ~0.8–1 mm double-sided foam tape pad across the flat center of each holder base (absorbs the flat-bent pin thickness so it sits rock-solid!):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Top Holder (<code>Rows A–H</code>):</strong> Rectangular <code>+</code> tab pointing <strong>RIGHT in Back view (Col 01 side)</strong>.</li>
  <li><strong>Bottom Holder (<code>Rows M–T</code>):</strong> Rectangular <code>+</code> tab pointing <strong>LEFT in Back view (Col 14 side, safely below <code>14P</code> — clears both <code>1N4007</code> and the DIP-8 socket!)</strong>.</li>
</ul>
<p><strong>3. Snap in 2× Energizer <code>ECR2032</code> cells</strong> (<code>+</code> side facing up/out), flip to the <strong>Front Face</strong>, and slide <strong>PWR ON</strong> to test before closing up the back!</p>`,
        tip: 'Verify all LEDs pulse Hot Neon Pink and both MODE & COLOR buttons respond BEFORE bolting on the acrylic backplate in Step 21! If colors ever look swapped on a different LED batch, pop the ATtiny85 from the open Back socket and toggle NEO_GRB ↔ NEO_RGB in the Sketch tab.',
        expect: `Both CR2032 holders sit flat & insulated with center socket open; all ${n} diffused LEDs pulse in Hot Neon Pink Heartbeat mode and both MODE & COLOR buttons work.`,
        checkItems: [
          'Bent both bottom PCB pins 90° flat outward (never twisted!) & insulated underside with Kapton',
          'Mounted Top Holder (+ tab RIGHT) and Bottom Holder (+ tab LEFT below 14P), socket bay open',
          'Series wiring verified: Green Top(+)→Bot(−), White 07T→Bot(+), Black 10T→Top(−)',
          'Inserted 2× Energizer ECR2032 cells (+ facing out); PWR slid ON → Pink Heartbeat glows & both buttons work!',
        ],
      },
      // ── STEP 21 ──
      {
        id: 21,
        title: 'Step 21 — Optional Acrylic Back Armor (3× M2×16 mm + 9× Nuts) & Finish!',
        side: 'back',
        completeStep: true,
        holes: [],
        instr: `<p>Protect the Back electronics, wires, and CR2032 holders inside your pocket with a <strong><code>4×6 cm × 2 mm</code> clear laser-cut acrylic backplate</strong> using <strong>3× <code>M2×16 mm</code> screws + 9× <code>M2</code> hex nuts</strong>:</p>
<p><strong>Which 3 Corners?</strong> Leave the <strong>Keyring corner OPEN</strong> (Front Top-Left / Back Top-Right) and install screws on the <strong>other 3 corners</strong>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Corner 1:</strong> Front Top-Right (Back Top-Left)</li>
  <li><strong>Corner 2:</strong> Front Bottom-Left (Back Bottom-Right)</li>
  <li><strong>Corner 3:</strong> Front Bottom-Right (Back Bottom-Left)</li>
</ul>
<p><strong>Exact 3-Nut Standoff Stack (per corner):</strong></p>
<ol class="list-decimal ml-4 space-y-0.5">
  <li>Pass an <code>M2×16 mm</code> pan-head screw through the corner hole from the <strong>Front Face</strong>.</li>
  <li>Thread <strong>Nut 1</strong> snug behind the green perfboard (locks the screw rigidly).</li>
  <li>Spin <strong>Nut 2</strong> out to <strong><code>~10.4 mm</code> behind the perfboard</strong> (clears the 7.6 mm CR2032 holders + foam/plastic stack cleanly!).</li>
  <li>Seat the <strong><code>4×6 cm × 2 mm</code> clear acrylic plate</strong> onto the 3 screws resting against Nut 2.</li>
  <li>Tighten <strong>Nut 3</strong> behind the acrylic plate to lock the sandwich solid!</li>
</ol>
<p><strong>Flip to Front Face (or switch to 3D World Mode + Room Light 0%!)</strong> and admire your finished glowing heart keychain!</p>`,
        tip: 'Dry-fit the height before tightening Nut 3: M2×16 mm gives ~15.6 mm total stack (1.6 PCB + 10.4 gap + 2.0 acrylic + 1.6 Nut 3). If your foam tape is extra thick, either use thin double-sided tape or skip Nut 1 on the back of the PCB!',
        expect: 'Optically clear 2 mm acrylic backplate locked neatly on the 3 non-keyring corners (keyring stays free at Front Top-Left), protecting the entire Back while showing off your clean wiring.',
        checkItems: [
          'Dry-fit 4×6 cm × 2 mm clear acrylic plate over the 3 non-keyring corners (keyring corner open)',
          'Installed 3× M2×16 mm screws from Front with 3-nut spacing (Nut 1 lock, Nut 2 spacer ~10.4 mm, Nut 3 back lock)',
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
            fill: 'none', stroke: '#22d3ee', 'stroke-width': 2.2,
            class: 'tut-hole-ring',
          }, gTut);
        });
        return;
      }
    }

    // 1. Resolve all pixel coordinates & draw pulsing pad rings first (underneath labels)
    const resolved = items.map(item => {
      const [col, row] = item.coord;
      const stroke = COLOR_HEX[item.color] || '#22d3ee';
      const p = Sim.holePos(col, row);
      return { item, stroke, p };
    });

    resolved.forEach(({ stroke, p }) => {
      Sim.el('circle', {
        cx: p.x, cy: p.y, r: 11.5,
        fill: 'none', stroke, 'stroke-width': 2.5,
        class: 'tut-hole-ring',
      }, gTut);
    });

    // 2. Place every label pill using collision-free candidate scoring + leader line
    const placedBoxes = [];
    const h = 15.0;
    const SVG_MIN_X = 6, SVG_MAX_X = 514, SVG_MIN_Y = 6, SVG_MAX_Y = 789;

    resolved.forEach(({ item, stroke, p }) => {
      if (!item.label) return;
      const w = Math.max(32, Math.round(item.label.length * 5.6 + 10));

      // Detect nearby highlighted pads above/below/left/right to bias preferred side away from neighbors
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

      const preferBelow = hasAbove && !hasBelow;
      const xShift = hasLeft && !hasRight ? 18 : (hasRight && !hasLeft ? -18 : 0);

      if (preferBelow) {
        pushBelow(xShift, 15);
        pushBelow(0, 15);
        pushBelow(xShift, 31);
        pushBelow(-26, 15);
        pushBelow(26, 15);
        pushBelow(-34, 31);
        pushBelow(34, 31);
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

      // Subtle leader line from pad ring edge to nearest point on label pill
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
      t.textContent = item.label;
    });
  }

  function renderLedFocusBar(step) {
    const subEl = document.getElementById('tutSubControls');
    if (!subEl) return;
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

    const polarityMap = {
      3:  { label: 'Orientation Critical: Notch RIGHT (Col 06)', tone: 'amber' },
      4:  { label: 'Non-Polarized (Either Way OK)', tone: 'emerald' },
      5:  { label: 'Non-Polarized (Either Way OK)', tone: 'emerald' },
      6:  { label: 'Polarity Critical: Silver Band UP (02N / Back 02G)', tone: 'red' },
      7:  { label: 'Polarity + Bend UPWARD: +14O (14F) · −14P (14E)', tone: 'red' },
      9:  { label: 'Beep-Test Bridged Pairs First', tone: 'amber' },
      10: { label: 'Check OFF(06S) · COM(07S) · ON(08S)', tone: 'amber' },
      11: { label: 'Beep-Test Bridged Pairs First', tone: 'amber' },
      12: { label: 'Polarity Critical + Uniform +3 mm Spacer', tone: 'red' },
      13: { label: '30 AWG Yellow Wire', tone: 'amber' },
      14: { label: '30 AWG Red Wire (Post-Diode 5.3V)', tone: 'red' },
      15: { label: '30 AWG Black (or Blue) · Route OUTSIDE Socket', tone: 'slate' },
      16: { label: 'White 6V · Purple MODE · Blue COLOR (OUTSIDE Socket)', tone: 'purple' },
      17: { label: 'DT9205A Checks (RED=02N, BLK=10T · Empty Socket)', tone: 'red' },
      18: { label: 'Orientation Critical: Notch RIGHT (Col 06)', tone: 'red' },
      19: { label: 'Solder 07T/10T Pigtails FIRST · Then IPA & Kapton', tone: 'amber' },
      20: { label: 'Bend Holder Pins Flat · Green Series · White+ / Black−', tone: 'emerald' },
      21: { label: 'Optional Back Armor · 3 Non-Keyring Corners (M2×16)', tone: 'emerald' },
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
    document.getElementById('tutStepInstr').innerHTML = step.instr;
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

    // Scroll step body smoothly to top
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

  function getActiveTutorialHighlightPins() {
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
    return items.map(it => ({ coord: it.coord, label: it.label, hex: COLOR_HEX[it.color] || '#22d3ee' }));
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
