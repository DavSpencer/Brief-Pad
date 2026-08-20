const PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Brief Pad — Logo Design Prompt Generator</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root{
    --paper:#EFEEE7;
    --paper-2:#E6E4D9;
    --ink:#1A1A1E;
    --ink-soft:#55555C;
    --indigo:#33417A;
    --gold:#AD7F24;
    --line:#C9C6B8;
    --white:#FBFAF6;
  }
  *{box-sizing:border-box;}
  html,body{margin:0;padding:0;}
  body{
    background:var(--paper-2);
    color:var(--ink);
    font-family:'Inter',sans-serif;
    -webkit-font-smoothing:antialiased;
  }
  .crosshair{position:fixed;width:18px;height:18px;pointer-events:none;opacity:.55;z-index:50;}
  .crosshair::before,.crosshair::after{content:'';position:absolute;background:var(--ink);}
  .crosshair::before{left:8px;top:0;width:2px;height:18px;}
  .crosshair::after{top:8px;left:0;height:2px;width:18px;}
  .crosshair.tl{top:14px;left:14px;} .crosshair.tr{top:14px;right:14px;}
  .crosshair.bl{bottom:14px;left:14px;} .crosshair.br{bottom:14px;right:14px;}

  header{
    padding:38px 48px 22px;
    max-width:1180px;margin:0 auto;
  }
  .eyebrow{
    font-family:'Space Mono',monospace;
    font-size:11px;letter-spacing:.14em;text-transform:uppercase;
    color:var(--ink-soft);
    display:flex;gap:14px;align-items:center;
  }
  .eyebrow .dot{width:6px;height:6px;border-radius:50%;background:var(--gold);}
  h1{
    font-family:'Fraunces',serif;
    font-weight:500;
    font-size:clamp(32px,4.2vw,52px);
    line-height:1.02;
    margin:10px 0 8px;
    letter-spacing:-.01em;
  }
  header p.sub{
    font-family:'Space Mono',monospace;
    font-size:13px;color:var(--ink-soft);
    max-width:560px;line-height:1.55;margin:0;
  }

  .pad{
    max-width:1180px;margin:18px auto 60px;
    display:grid;
    grid-template-columns:1fr 34px 1fr;
    align-items:stretch;
    padding:0 48px;
  }
  @media(max-width:980px){
    .pad{grid-template-columns:1fr;padding:0 20px;}
    .perf{display:none;}
  }

  .sheet{
    background:var(--white);
    border:1px solid var(--line);
    box-shadow:0 1px 0 var(--line), 0 18px 40px -30px rgba(0,0,0,.35);
  }
  .sheet-head{
    display:flex;justify-content:space-between;align-items:baseline;
    padding:20px 28px 14px;border-bottom:1px solid var(--line);
  }
  .sheet-head .label{
    font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.12em;
    text-transform:uppercase;color:var(--ink-soft);
  }
  .sheet-head .num{
    font-family:'Space Mono',monospace;font-size:11px;color:var(--gold);
  }

  .perf{
    position:relative;
    background:repeating-linear-gradient(to bottom, var(--line) 0 6px, transparent 6px 14px);
    width:1px;justify-self:center;margin:34px 0;
  }
  .perf::before,.perf::after{
    content:'✂';
    position:absolute;left:50%;transform:translateX(-50%) rotate(90deg);
    font-size:14px;color:var(--ink-soft);
  }
  .perf::before{top:-22px;}
  .perf::after{bottom:-22px;}

  form{padding:24px 28px 30px;}
  fieldset{
    border:none;margin:0 0 26px;padding:0;
  }
  legend{
    font-family:'Fraunces',serif;font-weight:600;font-size:18px;
    margin-bottom:12px;padding:0;
    display:flex;align-items:center;gap:10px;
  }
  legend .tag{
    font-family:'Space Mono',monospace;font-size:10px;color:var(--white);
    background:var(--indigo);padding:3px 7px;border-radius:2px;letter-spacing:.08em;
  }
  .field{margin-bottom:14px;}
  .field label{
    display:block;font-family:'Space Mono',monospace;font-size:11px;
    text-transform:uppercase;letter-spacing:.07em;color:var(--ink-soft);margin-bottom:6px;
  }
  .field .hint{
    font-family:'Inter',sans-serif;font-size:11.5px;color:var(--ink-soft);
    font-weight:400;text-transform:none;letter-spacing:0;display:block;margin-top:3px;
  }
  input[type=text],input[type=color],textarea{
    width:100%;font-family:'Inter',sans-serif;font-size:14px;color:var(--ink);
    background:var(--paper);border:1px solid var(--line);border-radius:2px;
    padding:9px 11px;resize:vertical;
  }
  input[type=text]:focus,textarea:focus{
    outline:2px solid var(--indigo);outline-offset:1px;border-color:var(--indigo);
  }
  textarea{min-height:52px;line-height:1.5;}
  .row2{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;}
  @media(max-width:560px){.row2,.row3{grid-template-columns:1fr;}}
  .swatchrow{display:flex;align-items:center;gap:10px;}
  .swatchrow input[type=color]{width:44px;height:38px;padding:2px;flex:none;}
  .swatchrow input[type=text]{flex:1;}
  .checkline{display:flex;align-items:center;gap:8px;margin-top:4px;}
  .checkline input{width:16px;height:16px;}
  .checkline label{margin:0;font-family:'Inter',sans-serif;font-size:13px;color:var(--ink);
    text-transform:none;letter-spacing:0;}

  button#generate{
    width:100%;padding:14px;margin-top:6px;
    background:var(--ink);color:var(--white);border:none;border-radius:2px;
    font-family:'Space Mono',monospace;font-size:12.5px;letter-spacing:.1em;text-transform:uppercase;
    cursor:pointer;transition:background .15s ease;
  }
  button#generate:hover{background:var(--indigo);}

  .out-body{padding:20px 24px 28px;}
  .out-empty{
    font-family:'Space Mono',monospace;font-size:12.5px;color:var(--ink-soft);
    border:1px dashed var(--line);padding:26px 18px;text-align:center;line-height:1.7;
  }
  .out-toolbar{display:flex;justify-content:flex-end;gap:8px;margin-bottom:10px;}
  .out-toolbar button{
    font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.06em;text-transform:uppercase;
    background:var(--paper);border:1px solid var(--line);border-radius:2px;padding:7px 12px;cursor:pointer;
  }
  .out-toolbar button:hover{border-color:var(--indigo);color:var(--indigo);}
  pre#output{
    white-space:pre-wrap;word-wrap:break-word;
    font-family:'Space Mono',monospace;font-size:12.3px;line-height:1.65;
    background:var(--paper);border:1px solid var(--line);border-radius:2px;
    padding:18px;max-height:70vh;overflow:auto;margin:0;
  }
  #copied{
    font-family:'Space Mono',monospace;font-size:11px;color:var(--gold);
    margin-left:6px;opacity:0;transition:opacity .2s ease;
  }
  #copied.show{opacity:1;}

  footer{
    max-width:1180px;margin:0 auto 40px;padding:0 48px;
    font-family:'Space Mono',monospace;font-size:11px;color:var(--ink-soft);
  }
</style>
</head>
<body>
  <div class="crosshair tl"></div><div class="crosshair tr"></div>
  <div class="crosshair bl"></div><div class="crosshair br"></div>

  <header>
    <div class="eyebrow"><span class="dot"></span>INTAKE FORM · LOGO DESIGN BRIEF · NO. 04</div>
    <h1>Brief Pad</h1>
    <p class="sub">Fill in the brand specifics on the left. Tear off a complete, ready-to-use logo design prompt on the right — built on the Four Golden Rules framework (Simplicity, Versatility, Memorability, Scalability).</p>
  </header>

  <div class="pad">
    <div class="sheet">
      <div class="sheet-head"><span class="label">Copy 1 — Client Intake</span><span class="num">Rev. A</span></div>
      <form id="briefForm">

        <fieldset>
          <legend><span class="tag">01</span>Brand Name</legend>
          <div class="field">
            <label for="brandName">Brand name</label>
            <input type="text" id="brandName" placeholder="e.g. Solace">
          </div>
          <div class="row2">
            <div class="field">
              <label for="brandTagline">Tagline (optional)</label>
              <input type="text" id="brandTagline" placeholder="e.g. Care, closer.">
            </div>
            <div class="field">
              <label for="brandNotes">Letterform / rhythm notes</label>
              <input type="text" id="brandNotes" placeholder="e.g. soft consonants, two syllables">
              <span class="hint">Leave blank and we'll derive length/rhythm from the name.</span>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend><span class="tag">02</span>Target Audience</legend>
          <div class="row2">
            <div class="field">
              <label for="audAge">Age range / life stage</label>
              <input type="text" id="audAge" placeholder="e.g. 25–40, urban professionals">
            </div>
            <div class="field">
              <label for="audCultural">Cultural / regional context</label>
              <input type="text" id="audCultural" placeholder="e.g. North American, digitally native">
            </div>
          </div>
          <div class="field">
            <label for="audPsych">Psychographics (values, lifestyle, aspirations)</label>
            <textarea id="audPsych" placeholder="e.g. values transparency, wellness-minded, time-poor"></textarea>
          </div>
          <div class="row2">
            <div class="field">
              <label for="audTouchpoints">Primary touchpoints</label>
              <input type="text" id="audTouchpoints" placeholder="e.g. app icon, Instagram, clinic signage">
            </div>
            <div class="field">
              <label for="audPerception">Perception goals, ranked</label>
              <input type="text" id="audPerception" placeholder="e.g. trust, accessibility, calm">
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend><span class="tag">03</span>Color Palette</legend>
          <div class="row2">
            <div class="field">
              <label for="colorPrimaryHex">Primary color</label>
              <div class="swatchrow">
                <input type="color" id="colorPrimarySwatch" value="#33417A">
                <input type="text" id="colorPrimaryHex" placeholder="#33417A / Pantone 295 C">
              </div>
            </div>
            <div class="field">
              <label for="colorSecondaryHex">Secondary / accent color</label>
              <div class="swatchrow">
                <input type="color" id="colorSecondarySwatch" value="#AD7F24">
                <input type="text" id="colorSecondaryHex" placeholder="#AD7F24 / Pantone 458 C">
              </div>
            </div>
          </div>
          <div class="field">
            <label for="colorAssoc">Emotional association per color</label>
            <textarea id="colorAssoc" placeholder="e.g. indigo = trust and stability, gold = warmth and optimism"></textarea>
          </div>
          <div class="field">
            <label for="colorAvoid">Colors to avoid (optional)</label>
            <input type="text" id="colorAvoid" placeholder="e.g. red — clashes with regulatory branding in this category">
          </div>
          <div class="checkline">
            <input type="checkbox" id="darkMode" checked>
            <label for="darkMode">Require a WCAG-compliant dark mode alternative</label>
          </div>
        </fieldset>

        <fieldset>
          <legend><span class="tag">04</span>Industry</legend>
          <div class="field">
            <label for="industryCategory">Category / sector</label>
            <input type="text" id="industryCategory" placeholder="e.g. boutique mental wellness teletherapy">
          </div>
          <div class="field">
            <label for="industryCompetitors">Competitors to differentiate from</label>
            <input type="text" id="industryCompetitors" placeholder="e.g. BetterHelp, Talkspace, Cerebral">
          </div>
          <div class="row2">
            <div class="field">
              <label for="industryRespect">Conventions to respect</label>
              <textarea id="industryRespect" placeholder="e.g. calm palettes, rounded forms"></textarea>
            </div>
            <div class="field">
              <label for="industrySubvert">Conventions to subvert</label>
              <textarea id="industrySubvert" placeholder="e.g. avoid generic lotus/leaf iconography"></textarea>
            </div>
          </div>
          <div class="field">
            <label for="industrySymbols">Industry-specific symbolic language (optional)</label>
            <input type="text" id="industrySymbols" placeholder="e.g. dialogue bubbles, open hands, horizon lines">
          </div>
        </fieldset>

        <button type="submit" id="generate">Generate Brief →</button>
      </form>
    </div>

    <div class="perf"></div>

    <div class="sheet">
      <div class="sheet-head"><span class="label">Copy 2 — Generated Prompt</span><span class="num" id="stamp">—</span></div>
      <div class="out-body">
        <div id="emptyState" class="out-empty">Tear-off copy appears here once you generate a brief.<br>Nothing is sent anywhere — this all happens in your browser.</div>
        <div id="filledState" style="display:none;">
          <div class="out-toolbar">
            <button id="copyBtn" type="button">Copy prompt</button>
            <button id="downloadBtn" type="button">Download .txt</button>
            <span id="copied">copied ✓</span>
          </div>
          <pre id="output"></pre>
        </div>
      </div>
    </div>
  </div>

  <footer>Brief Pad — built on the Four Golden Rules of Logo Design: Simplicity, Versatility, Memorability, Scalability.</footer>

<script>
function val(id){ return document.getElementById(id).value.trim(); }
function fallback(v, ph){ return v || ph; }

document.getElementById('colorPrimarySwatch').addEventListener('input', e=>{
  const t = document.getElementById('colorPrimaryHex');
  if(!t.value || t.value.startsWith('#')===false || t.value.length<=1) t.value = e.target.value;
});
document.getElementById('colorSecondarySwatch').addEventListener('input', e=>{
  const t = document.getElementById('colorSecondaryHex');
  if(!t.value || t.value.startsWith('#')===false || t.value.length<=1) t.value = e.target.value;
});

function buildPrompt(d){
  const darkModeLine = d.darkMode
    ? "Dark mode alternative: required. Provide an inverted/adjusted palette that preserves brand recognition and meets WCAG 2.1 AA contrast on dark surfaces."
    : "Dark mode alternative: not explicitly required for this brief, but should not be precluded by the primary palette choice.";

  return \`Design a logo for \${d.brandName}, a \${d.industryCategory} brand.
\${d.brandTagline ? "Tagline: " + d.brandTagline + "\\n" : ""}
TARGET AUDIENCE
Primary audience: \${d.audAge}, \${d.audCultural}. Psychographics: \${d.audPsych}
Primary touchpoints: \${d.audTouchpoints}
Perception goals (ranked): \${d.audPerception}

COLOR PALETTE
Primary color: \${d.colorPrimaryHex}
Secondary/accent color: \${d.colorSecondaryHex}
Emotional association per color: \${d.colorAssoc}
\${d.colorAvoid ? "Colors to avoid: " + d.colorAvoid + "\\n" : ""}Contrast requirement: all primary color pairings must meet WCAG 2.1 AA contrast minimums (4.5:1 for text-level elements, 3:1 for large graphical elements) against both light and dark backgrounds.
\${darkModeLine}

INDUSTRY CONTEXT
Category: \${d.industryCategory}
Competitor visual landscape to differentiate from: \${d.industryCompetitors}
Conventions to respect: \${d.industryRespect}
Conventions to deliberately subvert: \${d.industrySubvert}
\${d.industrySymbols ? "Industry-specific symbolic language: " + d.industrySymbols + "\\n" : ""}
BRAND NAME TREATMENT
Name: \${d.brandName} (\${d.brandName.length} characters)
Letterform / rhythm notes: \${d.brandNotes || "derive from standard letterform analysis of the name above — note ascenders, descenders, symmetry, and spoken cadence"}

—

CORE DESIGN PHILOSOPHY — THE FOUR GOLDEN RULES
Every submitted concept must satisfy all four before being considered final.

1. SIMPLICITY
Eliminate excess detail without sacrificing brand identity.
Verification criterion: remove the "\${d.brandName}" wordmark entirely — the remaining visual mark alone must still be instantly recognizable and must still communicate something meaningful about the brand, not just be a generic shape.

2. VERSATILITY
The logo must function seamlessly across static and dynamic contexts. Required deliverable variations:
- Motion graphics: icon and wordmark elements separable for animated reveal/transition
- Animation sequences: a simplified "loading/transition" state of the icon-only mark
- Dark mode interfaces: full-color and monochrome versions optimized for dark backgrounds
- High-contrast accessibility mode: highest-contrast palette pairing, WCAG AAA where feasible
- Interactive digital touchpoints: confirmed legible at favicon/app-icon scale and as a social avatar

3. MEMORABILITY
Design for pre-cognitive processing — shape and color must register before conscious analysis of detail.
Silhouette-isolation test (mandatory): render the mark as a single-color flat silhouette with all gradients, textures, effects, and secondary elements removed. It must remain identifiable and attributable to \${d.brandName} at a glance. Any concept that fails this must be revised before proceeding.

4. SCALABILITY
The logo must maintain clarity and impact from billboard scale down to a 16x16 pixel favicon.
Mandatory responsive logo suite:
- Full master lockup (icon + full wordmark)
- Horizontal orientation (wide-format placements)
- Icon-only mark (square/app-icon contexts)
- Simplified mark for extreme small sizes (tested legible at 16x16px)
- Monochrome version (single-color, for engraving, stamping, or watermarking)

—

OUTPUT STRUCTURE REQUIRED FOR EVERY SUBMITTED CONCEPT

1. Creative Brief (concise)
A short synthesis paragraph tying together \${d.brandName}, \${d.industryCategory}, the target audience, and the color palette into a single coherent design rationale.

2. Four Golden Rules Checklist
[ ] Simplicity — passes the name-removed recognizability test
[ ] Versatility — all five context variations accounted for
[ ] Memorability — passes the flat-silhouette isolation test
[ ] Scalability — legible from billboard scale to 16x16px favicon

3. Deliverables List
For each of the five responsive suite components, specify: file formats (SVG, PNG, EPS), minimum/maximum recommended display size, and background context (light/dark/transparent).

4. Competitive Differentiation Statement
A short statement explaining specifically how this logo avoids \${d.industryCategory} visual clichés (referencing: \${d.industryCompetitors}) while remaining immediately legible and appealing to the target audience described above.\`;
}

document.getElementById('briefForm').addEventListener('submit', function(e){
  e.preventDefault();
  const d = {
    brandName: fallback(val('brandName'), '[Brand Name]'),
    brandTagline: val('brandTagline'),
    brandNotes: val('brandNotes'),
    audAge: fallback(val('audAge'), '[age range / life stage]'),
    audCultural: fallback(val('audCultural'), '[cultural/regional context]'),
    audPsych: fallback(val('audPsych'), '[psychographics]'),
    audTouchpoints: fallback(val('audTouchpoints'), '[primary touchpoints]'),
    audPerception: fallback(val('audPerception'), '[ranked perception goals]'),
    colorPrimaryHex: fallback(val('colorPrimaryHex'), document.getElementById('colorPrimarySwatch').value),
    colorSecondaryHex: fallback(val('colorSecondaryHex'), document.getElementById('colorSecondarySwatch').value),
    colorAssoc: fallback(val('colorAssoc'), '[emotional association per color]'),
    colorAvoid: val('colorAvoid'),
    darkMode: document.getElementById('darkMode').checked,
    industryCategory: fallback(val('industryCategory'), '[industry / category]'),
    industryCompetitors: fallback(val('industryCompetitors'), '[competitor list]'),
    industryRespect: fallback(val('industryRespect'), '[conventions to respect]'),
    industrySubvert: fallback(val('industrySubvert'), '[conventions to subvert]'),
    industrySymbols: val('industrySymbols'),
  };

  const output = buildPrompt(d);
  document.getElementById('output').textContent = output;
  document.getElementById('emptyState').style.display = 'none';
  document.getElementById('filledState').style.display = 'block';
  document.getElementById('stamp').textContent = new Date().toLocaleDateString();
  document.getElementById('filledState').scrollIntoView({behavior:'smooth', block:'start'});
});

document.getElementById('copyBtn').addEventListener('click', async function(){
  const text = document.getElementById('output').textContent;
  try{
    await navigator.clipboard.writeText(text);
    const c = document.getElementById('copied');
    c.classList.add('show');
    setTimeout(()=>c.classList.remove('show'), 1600);
  }catch(err){ /* clipboard blocked — user can select manually */ }
});

document.getElementById('downloadBtn').addEventListener('click', function(){
  const text = document.getElementById('output').textContent;
  const brand = (document.getElementById('brandName').value.trim() || 'logo-brief').toLowerCase().replace(/[^a-z0-9]+/g,'-');
  const blob = new Blob([text], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = brand + '-logo-prompt.txt';
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
});
</script>
</body>
</html>`;

export default {
  async fetch(request) {
    return new Response(PAGE, {
      headers: {
        "content-type": "text/html;charset=UTF-8",
        "cache-control": "public, max-age=300",
      },
    });
  },
};
