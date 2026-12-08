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
        title: 'Step 1 — Orient Your Blank 4×6 cm Perfboard',
        side: 'front',
        stage: 'blank',
        holes: [],
        instr: `<p>Hold your <code>14×20</code> green perfboard <strong>vertically (portrait)</strong> with the corner keychain split-ring hole at the <strong>top-right</strong>.</p>
<p>This side facing you is the <strong>Front (Clean Face)</strong>: columns run left-to-right <code>01 → 14</code>, and rows run top-to-bottom <code>A → T</code>.</p>
<p>Put a tiny pencil mark or small piece of tape next to the top-right corner on the Front so you never lose track of which side is Front vs Back.</p>`,
        tip: 'Keep a spare perfboard beside you and practice 5–10 solder joints on it before touching the real board. Set your adjustable iron to 315–330 °C for 63/37 leaded solder.',
        expect: 'Board held portrait, keychain mounting hole at top-right, all 14×20 gold pads empty and clean.',
        checkItems: [
          'Board is held vertical (4 cm wide × 6 cm tall)',
          'Keychain split-ring hole is at the top-right corner',
          'Practiced a few joints on spare board / iron set to ~320 °C',
        ],
      },
      // ── STEP 2 ──
      {
        id: 2,
        title: 'Step 2 — Flip to Back Face (Understand Mirroring)',
        side: 'back',
        stage: 'blank',
        holes: [],
        instr: `<p>Flip the perfboard horizontally like turning the page of a book so the <strong>Back Face</strong> faces up. The keychain hole is now at the <strong>top-left</strong>.</p>
<p>Because you flipped the board horizontally, the columns are <strong>mirrored</strong>: Column <code>14</code> is now on the <strong>LEFT</strong> edge, and Column <code>01</code> is on the <strong>RIGHT</strong> edge.</p>
<p>The simulator switched automatically to <strong>Back (Mirrored Hardware)</strong> view so what you see on screen matches what is on your desk.</p>`,
        tip: 'Rule of thumb on the Back Face: Column 01 is always on the RIGHT, Column 14 is always on the LEFT. Always double-check row letters (A top, T bottom).',
        expect: 'Keychain hole sits at top-left on your desk, matching the simulator Back view (14 on left → 01 on right).',
        checkItems: [
          'Board flipped horizontally with keychain hole at top-left',
          'Columns 14 → 01 read left-to-right on the Back view',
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
        instr: `<p>Place the <strong>empty 8-pin DIP IC socket</strong> on the <strong>Back Face</strong> in the center gap (<code>06I–09L</code>), lying <strong>horizontally</strong> across 4 columns × 2 rows:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Row I (top 4 pins):</strong> <code>06I</code> (Pin 1 RST), <code>07I</code> (Pin 2 PB3/MODE), <code>08I</code> (Pin 3 PB4/COLOR), <code>09I</code> (Pin 4 GND)</li>
  <li><strong>Row L (bottom 4 pins):</strong> <code>06L</code> (Pin 8 VCC), <code>07L</code> (Pin 7 PB2), <code>08L</code> (Pin 6 PB1), <code>09L</code> (Pin 5 PB0/DATA)</li>
  <li><strong>Half-moon notch MUST point RIGHT in Back View</strong> (toward the <code>Col 06</code> edge)!</li>
</ul>
<p>Hold the socket flat with painter's tape, flip to the empty Front Face, solder all 8 pins flat and flush, and trim nothing unless pins protrude.</p>`,
        tip: 'Leave the ATtiny85 chip OUT of the socket until Step 18! Soldering only the empty socket protects the chip from heat and static.',
        expect: '8-pin socket sits flat horizontally on the Back in Rows I–L with notch pointing RIGHT (Col 06 side). Front shows 8 clean flat silver solder dots.',
        checkItems: [
          'Socket placed horizontally in Cols 06–09, Rows I & L',
          'Socket half-moon notch points RIGHT in Back View (Col 06 side)',
          'All 8 pins soldered from the empty Front Face with zero bridges',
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
        instr: `<p>Take one <strong>0.1µF (100nF) ceramic disc capacitor</strong> marked <code>104</code>. It has <strong>no polarity</strong>.</p>
<p>Insert its legs from the <strong>Back Face</strong> right beside the DIP-8 socket into Column <code>05</code>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><code>05J</code> → GND leg (next to ATtiny Pin 4 GND)</li>
  <li><code>05L</code> → VCC leg (next to ATtiny Pin 8 VCC)</li>
</ul>
<p>Tilt/bend the small yellow ceramic body flat inside the center bay so it stays slim, tape it, flip to Front, solder both legs, and trim flush with cutters.</p>`,
        tip: 'Trim the legs on the Front Face as close to the solder fillet as possible so the Front stays completely smooth and flat.',
        expect: '0.1µF cap tucked flat on Back at Col 05 beside the socket; two clean trimmed solder dots on Front at 05J and 05L.',
        checkItems: [
          'Legs inserted into 05J and 05L on the Back',
          'Cap body tucked flat inside center bay (Rows I–L)',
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
        instr: `<p>Take one <strong>330Ω 1/4W axial through-hole resistor</strong> (orange-orange-brown-gold bands). Resistors have <strong>no polarity</strong>.</p>
<p>Bend its legs 90° and insert from the <strong>Back Face</strong> right beside the other end of the DIP socket in Column <code>10</code>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><code>10I</code> → Data OUT side (routes down to LED 0 DIN)</li>
  <li><code>10L</code> → Data IN side (1-hole jump from ATtiny85 Pin 5 PB0 @ <code>09L</code>)</li>
</ul>
<p>Seat it flat against the Back board, flip to Front, solder both legs, and trim flush.</p>`,
        tip: 'Verify with a multimeter resistance check: should read ~330 Ω (±5%) so you never accidentally install a 330 kΩ or 33 Ω part.',
        expect: '330Ω resistor sits flat between 10I and 10L on the Back; two clean flush joints on the Front.',
        checkItems: [
          'Confirmed 330Ω resistor (~330 Ω on multimeter)',
          'Inserted flat into 10I and 10L on the Back',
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
        instr: `<p>Take one <strong>1N4007 DO-41 axial diode</strong>. <strong>POLARITY IS CRITICAL:</strong> look for the <strong>silver/grey ring (Cathode)</strong> at one end.</p>
<p>Bend its legs and insert vertically from the <strong>Back Face</strong> into Column <code>02</code> (near the right edge in Back view):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong><code>02N</code> (UPPER hole)</strong> ← <strong>Silver Cathode Band (K)</strong> facing UP toward Row A</li>
  <li><strong><code>02Q</code> (LOWER hole)</strong> ← <strong>Plain Black Anode (A)</strong> facing DOWN toward Row T</li>
</ul>
<p>Seat it flat in the lower-right strip (Back view), flip to Front, solder cleanly, and trim flush.</p>`,
        tip: 'Remember: Silver Band UP (02N). If installed backwards, zero power reaches the LEDs or ATtiny85.',
        expect: '1N4007 seated flat at Col 02 with silver stripe unmistakably pointing UP at 02N. Forward diode test (red probe 02Q, black 02N) reads ~0.5–0.7 V.',
        checkItems: [
          'Silver cathode stripe points UP into 02N',
          'Black anode end goes DOWN into 02Q',
          'Soldered on Front, trimmed flush, no bridges',
        ],
      },
      // ── STEP 7 ──
      {
        id: 7,
        title: 'Step 7 — Back: 470µF 10V Cap Bent Flat (14O & 14P)',
        side: 'back',
        stage: 'back-parts',
        holes: [
          pinItem(14, 15, '+ VCC', 'red'),
          pinItem(14, 16, '− GND', 'sky'),
        ],
        instr: `<p>Take your compact <strong>470µF 10V (≤6.3 mm dia)</strong> electrolytic capacitor. <strong>POLARITY IS CRITICAL:</strong></p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong><code>14O</code> (UPPER hole)</strong> ← <strong>Longer leg (+)</strong> positive VCC side</li>
  <li><strong><code>14P</code> (LOWER hole)</strong> ← <strong>Shorter leg (−)</strong> marked by the vertical pale stripe down the can</li>
</ul>
<p>Before soldering, gently <strong>bend its leads 90° so the cylinder lies flat</strong> along Column <code>14</code> (on the left edge in Back view, Rows O–P) instead of sticking straight out.</p>
<p>Flip to Front, solder <code>14O</code> and <code>14P</code>, and trim flush.</p>`,
        tip: 'Bending the 470µF cap flat along Col 14 keeps the keychain super slim in your pocket and clears the bottom CR2032 holder by nearly 2 mm.',
        expect: '470µF can lies flat along Col 14 on Back, + leg in 14O, − stripe leg in 14P, two flat solder joints on Front.',
        checkItems: [
          'Long (+) leg confirmed in 14O; (−) stripe leg in 14P',
          'Cap body bent 90° flat along Col 14 edge',
          'Soldered on Front and trimmed flush',
        ],
      },
      // ── STEP 8 ──
      {
        id: 8,
        title: 'Step 8 — Inspect Clean Front: 5 Back Parts (16 Solder Dots)',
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
        instr: `<p>Turn the board back to the <strong>Front Face</strong>! All <strong>5 back-mounted support parts (16 solder joints total)</strong> should now show ONLY tiny flat silver dots on the Front:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>8 pins:</strong> DIP-8 Socket (<code>06I–09L</code>)</li>
  <li><strong>2 pins:</strong> 0.1µF Cap (<code>05J</code>, <code>05L</code>)</li>
  <li><strong>2 pins:</strong> 330Ω Resistor (<code>10I</code>, <code>10L</code>)</li>
  <li><strong>2 pins:</strong> 1N4007 Diode (<code>02N</code>, <code>02Q</code>)</li>
  <li><strong>2 pins:</strong> 470µF Cap (<code>14O</code>, <code>14P</code>)</li>
</ul>
<p>Check under bright light that every dot is shiny and no stray solder bridges touch any neighboring pad.</p>`,
        tip: 'Now is the easiest moment to touch up any dull joint or wick away a bridge — before the Front LEDs cover the center of the board!',
        expect: 'Front face looks clean and flat with 16 tiny shiny solder dots in the highlighted holes and zero bulky components on the Front.',
        checkItems: [
          'Counted all 16 trimmed silver joints across the 5 back parts',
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
        instr: `<p>First, test your <strong>6×6 mm 4-pin tactile button</strong> with a multimeter in continuity beep mode: find the two pairs of legs that <strong>ALWAYS beep</strong> even unpressed.</p>
<p>Orient the button on the <strong>Front bottom-left (<code>01R–03T</code>)</strong> so those always-bridged pairs run horizontally across the top and bottom:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><code>01R</code> &amp; <code>03R</code> = bridged SIG pair (top)</li>
  <li><code>01T</code> &amp; <code>03T</code> = bridged GND pair (bottom)</li>
</ul>
<p>Press flat onto the Front Face, flip to Back, solder all 4 legs, and trim flush.</p>`,
        tip: 'If you rotate a 4-pin tactile button 90°, the internal bridge connects SIG straight to GND and the button stays permanently pressed! Always beep-test first.',
        expect: 'MODE button sits flat at bottom-left on Front. Unpressed: 03R↔03T is OPEN; pressed: 03R↔03T BEEPS.',
        checkItems: [
          'Multimeter confirmed horizontal pairs 01R↔03R and 01T↔03T beep; vertical 03R↔03T only beeps when pressed',
          'Seated flat on Front at 01R–03T, soldered on Back, trimmed flush',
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
<p>Sit the plastic body flat against the Front Face, solder all 3 pins from the Back, and trim flush.</p>`,
        tip: 'Check with your multimeter: when slid LEFT (toward 06S), 07S↔08S is OPEN (PWR OFF). When slid RIGHT (toward 08S), 07S↔08S BEEPS (PWR ON).',
        expect: 'Slide switch centered cleanly along Row S between MODE and COLOR buttons; clicks crisply left/right.',
        checkItems: [
          'Switch seated flat at 06S, 07S, 08S on the Front Face',
          'All 3 pins soldered cleanly on Back and trimmed',
          'Continuity test: 07S↔08S OPEN when left, BEEPS when right',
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
        instr: `<p>Beep-test your second <strong>6×6 mm 4-pin tactile button</strong> just like Step 9.</p>
<p>Mount it symmetrically on the <strong>Front bottom-right (<code>12R–14T</code>)</strong>:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><code>12R</code> &amp; <code>14R</code> = bridged SIG pair (top)</li>
  <li><code>12T</code> &amp; <code>14T</code> = bridged GND pair (bottom)</li>
</ul>
<p>Flip to Back, solder all 4 legs, and trim flush.</p>`,
        tip: 'Look at the Front Face now: MODE (left), PWR (center), and COLOR (right) form a neat, balanced control row below the heart.',
        expect: 'All 3 symmetric bottom controls installed cleanly on Front; 12R↔12T only beeps when pressed.',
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
        instr: `<p>Each <strong>WS2812D-F5 5mm LED</strong> has 4 inline legs. Looking at the <strong>flat edge of the rim</strong> with legs down (standard Worldsemi pinout, verify 1 on breadboard first!), left-to-right is: <code>DOUT | VDD | GND | DIN</code> (longest = GND or check notch/flat side).</p>
<p><strong>How to mount every LED without cracking its epoxy dome:</strong></p>
<ol class="list-decimal ml-4 space-y-0.5">
  <li>With smooth pliers, gently splay the 4 inline legs outward into a tiny <code>2×2</code> square matching the LED's 4 target holes below.</li>
  <li>Slide a uniform <strong><code>~3 mm</code> cardboard strip spacer</strong> underneath the LED flange so every bulb stands at the exact same height (never slam splayed legs flush at 0 mm!).</li>
  <li>Use the <strong>LED Focus buttons below</strong> to inspect and solder each LED (<code>0 → ${n - 1}</code>) one at a time, under <strong>2 seconds per leg</strong>.</li>
</ol>`,
        tip: 'Notice the symmetry! LEDs on the left and right edges rotate pin positions so VDD stays on the inside ring and GND stays on the outside ring. Always check the Focus bar colors (Red=VDD, Cyan=GND, Amber=DIN, Yellow=DOUT) before soldering each LED!',
        expect: `All ${n} diffused LEDs stand uniformly ~3 mm above the Front Face forming a crisp symmetrical heart, with zero tilted bulbs or bridged pads on the Back.`,
        checkItems: [
          'Verified pinout (VDD/GND/DIN/DOUT) on breadboard before soldering',
          'Used a uniform ~3 mm cardboard strip spacer under every LED',
          `Checked exact 4-hole pin orientation for all ${n} LEDs (0 → ${n - 1})`,
          'Soldered each leg under 2 seconds and trimmed flush on Back',
        ],
      },
      // ── STEP 13 ──
      {
        id: 13,
        title: 'Step 13 — Back Wire 1/4: Data Chain (30 AWG Yellow / Amber Trace)',
        side: 'back',
        wireNet: 'data',
        holes: [
          pinItem(9, 12, 'PB0', 'amber'),
          pinItem(10, 12, '330IN', 'amber'),
          pinItem(10, 9, '330OUT', 'amber'),
          pinItem(8, 16, 'L0·DIN', 'amber'),
        ],
        instr: `<p>Flip to <strong>Back View</strong>. Only the <strong>Data Chain</strong> trace is lit so you can follow every wire cleanly. Strip just 2–3 mm at ends using <strong>30 AWG Yellow wire</strong> (or any distinct color):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>1-hole jump:</strong> ATtiny Pin 5 <code>09L (PB0)</code> → 330Ω IN <code>10L</code></li>
  <li><strong>Resistor to Heart:</strong> 330Ω OUT <code>10I</code> → route down around center bay to <strong>LED 0 DIN (<code>08P</code>)</strong></li>
  <li><strong>Heart Daisy-Chain (<code>LED 0 → LED ${n - 1}</code>):</strong> wire each <code>DOUT → next DIN</code>:<br><span class="font-mono text-[10.5px] text-amber-300">${ledChainSummary}</span></li>
  <li>Leave the final LED's <code>DOUT</code> (<code>${Sim.fmtCoord(...leds[n - 1].pins.DOUT)}</code>) unconnected.</li>
</ul>`,
        tip: 'Route insulated Kynar wires neatly flat against the board around nearby pads so wires do not bunch up under the battery zone.',
        expect: 'Continuous insulated amber data chain from ATtiny85 09L through 330Ω (10L→10I) into LED 0 DIN (08P) and around all LEDs.',
        checkItems: [
          'ATtiny85 Pin 5 (09L) connected to 330Ω IN (10L)',
          '330Ω OUT (10I) wired cleanly to LED 0 DIN (08P)',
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
        instr: `<p>Now wire the <strong>Inner VCC (+5.3V) Bus</strong> in <strong>30 AWG Red insulated wire</strong> (all highlighted Red pads connect together):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Regulated input:</strong> 1N4007 Cathode (<code>02N</code>) → inner LED <code>VDD</code> ring</li>
  <li><strong>ATtiny85 + Decoupling:</strong> ATtiny Pin 8 <code>06L</code> ↔ <code>0.1µF</code> leg <code>05L</code> ↔ VCC ring</li>
  <li><strong>Bulk Cap:</strong> <code>470µF (+)</code> at <code>14O</code> → nearest right-side LED <code>VDD</code> (<code>${Sim.fmtCoord(...leds[n - 1].pins.VDD)}</code>)</li>
  <li><strong>All LED VDD pads:</strong> <span class="font-mono text-[10.5px] text-red-300">${ledVddList}</span></li>
</ul>`,
        tip: 'NEVER bridge VCC directly to Raw Battery+ (07T) — regulated VCC must begin at the 1N4007 silver cathode (02N) so the diode protects the chips!',
        expect: 'Every LED VDD pin, ATtiny Pin 8 (06L), 0.1µF (05L), 470µF+ (14O), and 1N4007 Cathode (02N) beep together in multimeter continuity test.',
        checkItems: [
          '1N4007 Cathode (02N) tied into inner VCC bus',
          'ATtiny Pin 8 (06L) and 0.1µF (05L) tied into VCC bus',
          '470µF (+) (14O) tied into VCC bus',
          `All ${n} LED VDD pins connected together`,
        ],
      },
      // ── STEP 15 ──
      {
        id: 15,
        title: 'Step 15 — Back Wire 3/4: Outer GND Bus (30 AWG Blue / Cyan Trace)',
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
        instr: `<p>Wire the <strong>Outer GND (0V) Bus</strong> in <strong>30 AWG Blue insulated wire</strong> (matches the Cyan trace):</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Bottom Ground Tie:</strong> <code>BATT− (10T)</code> → <code>COLOR GND (12T/14T)</code> → <code>470µF (−) (14P)</code> → <code>LED 0 GND (08Q)</code></li>
  <li><strong>MODE GND Tie:</strong> <code>MODE GND (03T)</code> → <code>LED 1 GND (${Sim.fmtCoord(...leds[1].pins.GND)})</code></li>
  <li><strong>ATtiny85 + Decoupling:</strong> ATtiny Pin 4 <code>09I</code> → <code>0.1µF</code> leg <code>05J</code> → outer GND bus</li>
  <li><strong>Outer Heart GND Ring:</strong> <span class="font-mono text-[10.5px] text-sky-300">${ledGndList}</span></li>
</ul>`,
        tip: 'Use the outer perimeter of the board (just outside the LEDs as shown in the Cyan trace) so wires stay cleanly clear of the inner Red VCC loop.',
        expect: '10T (BATT−), both buttons GND (03T, 12T, 14T), 470µF− (14P), 0.1µF (05J), ATtiny Pin 4 (09I), and all LED GND pins beep together.',
        checkItems: [
          'BATT− pad (10T), 12T, 14T, 470µF− (14P), and LED 0 GND (08Q) linked',
          'MODE GND (03T) linked into outer GND loop',
          'ATtiny Pin 4 (09I) linked to 0.1µF (05J) and outer GND loop',
          `All ${n} LED GND pins connected around outer ring`,
        ],
      },
      // ── STEP 16 ──
      {
        id: 16,
        title: 'Step 16 — Back Wire 4/4: Controls & PWR Switch (30 AWG Green / Purple Trace)',
        side: 'back',
        wireNet: 'ctrl',
        holes: [
          pinItem(7, 20, 'BATT+', 'purple'),
          pinItem(7, 19, 'SW·COM', 'purple'),
          pinItem(8, 19, 'SW·ON', 'purple'),
          pinItem(2, 17, 'D1·A', 'purple'),
          pinItem(3, 18, 'MOD·SIG', 'purple'),
          pinItem(7, 9, 'P2·PB3', 'purple'),
          pinItem(12, 18, 'CLR·SIG', 'purple'),
          pinItem(8, 9, 'P3·PB4', 'purple'),
        ],
        instr: `<p>Finally, solder the <strong>4 control &amp; power-switch wires</strong> on the Back using <strong>30 AWG Green insulated wire</strong> (shown as dashed Purple trace):</p>
<ol class="list-decimal ml-4 space-y-0.5">
  <li><strong>Battery to Switch COM:</strong> <code>07T (BATT+ pad)</code> → <code>07S (PWR Switch COM)</code> (1-hole jump)</li>
  <li><strong>Switch ON to Diode:</strong> <code>08S (PWR Switch ON)</code> → <code>02Q (1N4007 Anode)</code></li>
  <li><strong>MODE Signal:</strong> <code>03R (MODE SIG)</code> → <code>07I (ATtiny85 Pin 2 / PB3)</code></li>
  <li><strong>COLOR Signal:</strong> <code>12R (COLOR SIG)</code> → <code>08I (ATtiny85 Pin 3 / PB4)</code></li>
</ol>`,
        tip: 'Keep these 4 insulated wires neat and flat — double-check you did NOT swap 07I (MODE) and 08I (COLOR) or wire to 06S (OFF/NC)!',
        expect: 'All 4 purple control paths connected: 07T→07S, 08S→02Q, 03R→07I, 12R→08I.',
        checkItems: [
          '07T (BATT+) bridged cleanly to 07S (PWR Switch COM)',
          '08S (PWR Switch ON) wired to 02Q (1N4007 Anode)',
          '03R (MODE SIG) wired to 07I (ATtiny Pin 2 PB3)',
          '12R (COLOR SIG) wired to 08I (ATtiny Pin 3 PB4)',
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
        instr: `<p><strong>DO NOT skip this step!</strong> With the ATtiny85 socket still empty and NO batteries attached, run all 4 multimeter checks:</p>
<ol class="list-decimal ml-4 space-y-1">
  <li><strong>Zero VCC↔GND Short:</strong> Continuity probes across <code>10T (BATT−)</code> and <code>02N (1N4007 Cathode)</code>. After a brief &lt;0.5s chirp as 470µF charges, it must stay <strong>SILENT</strong>.</li>
  <li><strong>Switch Isolation:</strong> Probes across <code>07T (BATT+)</code> and <code>02Q (1N4007 Anode)</code>: <strong>OPEN (no beep)</strong> with PWR left (OFF); <strong>BEEPS</strong> with PWR right (ON).</li>
  <li><strong>Diode Polarity:</strong> Diode mode Red on <code>02Q</code>, Black on <code>02N</code> reads <code>0.5–0.7 V</code>; reversed reads <code>OL</code>.</li>
  <li><strong>Empty-Socket Power Test:</strong> Temporarily touch 2× CR2032 6V pack (+ to <code>07T</code>, − to <code>10T</code>). Measure socket Pin 8 (<code>06L</code>) to Pin 4 (<code>09I</code>): <strong>0.00 V when OFF</strong>, <strong>~4.7–5.4 V when ON</strong>!</li>
</ol>`,
        tip: 'If VCC↔GND beeps continuously, STOP and find the solder bridge before inserting the chip or permanently attaching holders!',
        expect: 'No VCC↔GND short, switch isolates cleanly, diode reads ~0.6 V forward, and empty socket reads 4.7–5.4 V ONLY when PWR is ON.',
        checkItems: [
          '10T ↔ 02N stays SILENT (no VCC-to-GND short)',
          '07T ↔ 02Q isolates cleanly with PWR OFF and beeps with PWR ON',
          'Diode forward 0.5–0.7 V (02Q→02N), reverse OL',
          'Empty socket 06L ↔ 09I reads ~5.3V with PWR ON and 0V with PWR OFF',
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
        instr: `<p>Turn <strong>PWR OFF</strong> and disconnect any test batteries.</p>
<p>Ensure your <strong>ATtiny85-20PU</strong> was flashed on a breadboard using <strong><code>8 MHz (internal)</code></strong> with <strong>Tools → Burn Bootloader</strong> executed once (see <code>firmware/heart_keychain_12led/heart_keychain_12led.ino</code> or the Sketch tab).</p>
<p>Gently press the 8 legs straight against a table if splayed, align the chip's <strong>notch/dot to the RIGHT in Back View (<code>Col 06</code> side — matching the socket notch!)</strong>, and press it evenly into <code>06I–09L</code>.</p>`,
        tip: 'Double-check none of the 8 legs folded underneath the body while pressing into the socket! And remember: you can pop it out anytime later to flash new patterns.',
        expect: 'ATtiny85 sits flush inside the 06I–09L DIP socket with chip notch matching socket notch toward Col 06 (RIGHT in Back view).',
        checkItems: [
          'ATtiny85 flashed at 8 MHz internal (Burn Bootloader run once)',
          'PWR OFF and test battery leads disconnected',
          'Chip notch & Pin 1 dot point RIGHT in Back View (Col 06 side)',
          'All 8 legs seated inside socket holes with zero bent pins',
        ],
      },
      // ── STEP 19 ──
      {
        id: 19,
        title: 'Step 19 — Flux Cleanup & Split Kapton Pocket Insulation',
        side: 'back',
        stage: 'kapton',
        holes: [],
        instr: `<p>1. Dip cotton swabs in <strong>90–99% Isopropyl Alcohol</strong> and scrub sticky brown rosin flux off all Back solder joints. Let dry completely.</p>
<p>2. Cut <strong>2 overlapping layers of Kapton tape</strong> over two separate rear zones so keys in your pocket can never short exposed wires or solder pads:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Top Kapton Zone:</strong> covers <code>Rows A–H</code></li>
  <li><strong>Bottom Kapton Zone:</strong> covers <code>Rows M–T</code></li>
  <li><strong>LEAVE CENTER BAY OPEN (<code>Rows I–L</code>):</strong> keep the ATtiny85 DIP-8 socket exposed so you can pop the chip out to reprogram anytime!</li>
</ul>
<p>3. Stick a thin piece of rigid plastic (cut from an old gift card) over each Kapton zone with double-sided tape to cushion the battery holders.</p>`,
        tip: 'Leave small pin-hole access at 07T and 10T (or pre-solder the two battery holder leads first, then tape over them!) before sticking the bottom holder down.',
        expect: 'Clean flux-free Back, two layers of Kapton + thin plastic on Rows A–H and M–T, and the central DIP-8 socket completely uncovered and accessible.',
        checkItems: [
          'All brown flux scrubbed clean with IPA and completely dry',
          'Top zone (Rows A–H) & Bottom zone (Rows M–T) covered in 2 layers of Kapton + thin plastic',
          'Center socket bay (Rows I–L) left open for future reprogramming',
        ],
      },
      // ── STEP 20 ──
      {
        id: 20,
        title: 'Step 20 — Mount CR2032 Holders, Optional Acrylic Plate & Power On',
        side: 'front',
        completeStep: true,
        holes: [
          pinItem(7, 20, 'BATT+', 'red'),
          pinItem(10, 20, 'BATT−', 'sky'),
        ],
        instr: `<p>Stick the two flat <strong>23 mm CR2032 coin-cell holders</strong> onto the Top (<code>Rows A–H</code>) and Bottom (<code>Rows M–T</code>) plastic pads on the Back, keeping the center DIP-8 socket gap open between them.</p>
<p>Wire the two 3V holders <strong>in series for 6V</strong> using short insulated leads:</p>
<ul class="list-disc ml-4 space-y-0.5">
  <li><strong>Top Holder (+) → Bottom Holder (−)</strong> (series link along edge)</li>
  <li><strong>Bottom Holder (+) → <code>07T (BATT+)</code></strong> (red insulated lead)</li>
  <li><strong>Top Holder (−) → <code>10T (BATT−)</code></strong> (blue/black insulated lead)</li>
</ul>
<p>Insulate the last two solder joints at <code>07T</code> &amp; <code>10T</code> with Kapton tape and snap in two fresh CR2032 cells.</p>
<p><strong>Optional Back Armor (3× M2×16 mm screws + M2 nuts):</strong> On the 3 non-keyring corners, pass an <code>M2×16 mm</code> screw from the Front, lock Nut 1 behind the perfboard, space Nut 2 at <code>~10 mm</code>, seat a <code>4×6 cm × 2 mm</code> clear acrylic plate, and tighten Nut 3 on the back. Slide <strong>PWR ON</strong> to test.</p>`,
        tip: 'If the pink looks green/teal, pop the ATtiny85 out of the back socket, change NEO_RGB to NEO_GRB in the Sketch tab, re-upload, and pop the chip back in.',
        expect: `All ${n} diffused LEDs pulse in Pink Heartbeat mode. MODE cycles all 6 CR2032-safe patterns, and COLOR cycles through the palette.`,
        checkItems: [
          'Two flat CR2032 holders mounted at Rows A–H and Rows M–T (socket bay open)',
          'Series wiring verified: Top(+)→Bot(−), Bot(+)→07T, Top(−)→10T',
          'Final joints at 07T & 10T insulated with Kapton tape',
          'Optional 2 mm acrylic backplate secured via 3x M2x16mm screws + M2 nuts (top-right left for keyring)',
          'PWR slid ON: LEDs glow Pink; MODE & COLOR buttons both respond',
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
        const topOffset = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) + 12 : 96;
        panelEl.style.top = `${topOffset}px`;
        panelEl.style.maxHeight = tutState.minimized ? 'none' : `calc(100vh - ${topOffset + 16}px)`;
      } else {
        panelEl.style.top = '';
        panelEl.style.maxHeight = '';
        const h = Math.ceil(panelEl.getBoundingClientRect().height);
        mainEl.style.paddingBottom = `${h + 28}px`;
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
    const h = 13.5;
    const SVG_MIN_X = 6, SVG_MAX_X = 514, SVG_MIN_Y = 6, SVG_MAX_Y = 789;

    resolved.forEach(({ item, stroke, p }) => {
      if (!item.label) return;
      const w = Math.max(28, Math.round(item.label.length * 4.9 + 9));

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
        x: bx.toFixed(1), y: by.toFixed(1), width: w, height: h, rx: 3.5,
        fill: '#020617', 'fill-opacity': 0.95, stroke, 'stroke-width': 1,
      }, gTut);
      const t = Sim.el('text', {
        x: cx.toFixed(1), y: (cy + 2.8).toFixed(1), 'text-anchor': 'middle',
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
      <div class="p-2.5 rounded-xl bg-slate-950/85 border border-slate-800">
        <div class="text-[10.5px] font-mono uppercase tracking-wider text-cyan-300 mb-1.5">Inspect Individual LED Orientation &amp; 4-Hole Pinout:</div>
        <div class="flex flex-wrap gap-1">${btnsHtml}</div>
        ${focusCard}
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

  function renderStep() {
    const steps = buildTutorialSteps();
    if (tutState.stepIdx >= steps.length) tutState.stepIdx = steps.length - 1;
    const step = steps[tutState.stepIdx];

    document.getElementById('tutStepCounter').textContent = `Step ${tutState.stepIdx + 1} of ${steps.length}`;
    document.getElementById('tutStepTitle').textContent = step.title;
    document.getElementById('tutStepInstr').innerHTML = step.instr;
    populateStepJump(steps);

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

    // Hole summary badge
    const holeBadge = document.getElementById('tutHoleBadge');
    const holeList = document.getElementById('tutHoleList');
    if (step.hasLedFocus) {
      holeBadge.classList.remove('hidden');
      holeList.textContent = `Use the L0–L${Sim.activeLeds().length - 1} buttons to inspect each 2×2 block`;
    } else if (step.holes && step.holes.length > 0) {
      holeBadge.classList.remove('hidden');
      holeList.textContent = step.holes.map(h => h.label).join(' · ');
    } else {
      holeBadge.classList.add('hidden');
    }

    // Checklist items
    const checklistEl = document.getElementById('tutChecklist');
    const checks = getChecks(step);
    checklistEl.innerHTML = '';
    step.checkItems.forEach((text, ci) => {
      const wrapper = document.createElement('label');
      wrapper.className = 'tut-check-item flex items-start gap-2 cursor-pointer select-none group';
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
      lbl.className = 'text-xs text-slate-300 leading-snug group-hover:text-white transition';
      lbl.textContent = text;
      wrapper.appendChild(cb);
      wrapper.appendChild(lbl);
      checklistEl.appendChild(wrapper);
    });

    document.getElementById('tutPrevBtn').disabled = tutState.stepIdx === 0;
    updateChecklistProgress(step);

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

    // Auto-switch view (calls renderBoard -> renderTutorialOverlay once)
    Sim.setViewMode(step.side);
    syncTutorialPadding();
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
    refreshTutorialStep,
    onBoardLedClick,
    openTutorial,
    closeTutorial,
    initTutorial,
  });
})(window.HeartSim = window.HeartSim || {});
