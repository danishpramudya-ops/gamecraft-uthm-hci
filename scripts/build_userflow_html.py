"""Build standalone interactive userflow.html embedding UF-1-User-Flow.svg
and UF-2-Sitemap.svg so it works both on http://localhost and file:///
with zero CORS issues, interactive node inspector, zoom/pan, and 1-click
SVG downloads for direct drag-and-drop into Figma Web (MAIN DESIGN).
"""

import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
uf1_svg = open(os.path.join(ROOT, "figma-exports", "UF-1-User-Flow.svg"), encoding="utf-8").read()
uf2_svg = open(os.path.join(ROOT, "figma-exports", "UF-2-Sitemap.svg"), encoding="utf-8").read()

HTML = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>GameCraft — User Flow &amp; Sitemap (UF-1 &amp; UF-2) | EduTourism @ UTHM</title>
  <link rel="stylesheet" href="design-system/tokens.css" />
  <link rel="stylesheet" href="styles.css" />
  <style>
    .uf-toolbar {
      background: var(--gc-ink-900);
      border-bottom: 2px solid var(--gc-asphalt-600);
      padding: 14px 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .uf-workspace {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 360px;
      min-height: calc(100vh - 154px);
      background: #0b0c10;
    }
    .uf-canvas-wrap {
      position: relative;
      overflow: auto;
      padding: 24px;
      cursor: grab;
      background-color: #0b0c10;
      background-image: radial-gradient(#272834 1px, transparent 1px);
      background-size: 20px 20px;
    }
    .uf-canvas-wrap:active { cursor: grabbing; }
    .uf-stage {
      transform-origin: top left;
      display: inline-block;
      transition: transform 0.14s ease;
    }
    .uf-stage svg {
      display: block;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.55);
      border: 2px solid var(--gc-asphalt-600);
    }
    .uf-stage .uf-node {
      cursor: pointer;
      transition: opacity 0.12s ease;
    }
    .uf-stage .uf-node:hover rect:nth-of-type(2) {
      stroke: #E6D071 !important;
      stroke-width: 3px !important;
    }
    .uf-stage .uf-node.is-selected rect:nth-of-type(2) {
      stroke: #E6D071 !important;
      stroke-width: 3.5px !important;
    }
    .uf-inspector {
      background: var(--gc-ink-900);
      border-left: 2px solid var(--gc-asphalt-600);
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      overflow-y: auto;
    }
    .uf-figma-tip {
      background: var(--gc-umber-900);
      border: 2px solid var(--gc-gold-400);
      padding: 14px 16px;
      font-size: 13px;
      line-height: 20px;
      color: var(--gc-curb-cream);
    }
    .uf-comp-pill {
      display: inline-block;
      padding: 3px 8px;
      background: var(--gc-ink-950);
      border: 1px solid var(--gc-asphalt-600);
      font-size: 12px;
      color: var(--gc-cobalt-100);
      margin: 0 6px 6px 0;
    }
    .uf-zoom-val {
      min-width: 52px;
      text-align: center;
      font-family: var(--gc-font-pixel);
      font-size: 15px;
      color: var(--gc-gold-400);
    }
    @media (max-width: 1120px) {
      .uf-workspace { grid-template-columns: 1fr; }
      .uf-inspector { border-left: none; border-top: 2px solid var(--gc-asphalt-600); }
    }
  </style>
</head>
<body>
  <div class="gc-shell" style="max-width:100%; border:none;">
    <!-- Top Navigation -->
    <header class="gc-nav" role="banner">
      <div class="gc-container gc-nav-inner" style="max-width:100%; padding:0 32px;">
        <a class="gc-logo-btn" href="index.html#hf01" aria-label="GameCraft Home">
          <svg width="40" height="40" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
            <g fill="#050A3C" transform="translate(0, 2)"><rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/><rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/><rect x="6" y="7" width="6" height="2"/></g>
            <g fill="#0A2769" transform="translate(0, 1)"><rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/><rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/><rect x="6" y="7" width="6" height="2"/></g>
            <g fill="#2665CB"><rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/><rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/><rect x="6" y="7" width="6" height="2"/></g>
            <g fill="#81A1D7"><rect x="2" y="2" width="8" height="1"/><rect x="1" y="4" width="1" height="6"/><rect x="6" y="7" width="5" height="1"/></g>
            <g fill="#E6D071"><rect x="13" y="1" width="1" height="3"/><rect x="12" y="2" width="3" height="1"/></g>
          </svg>
          <span class="gc-logo-wordmark">
            <span class="gc-logo-title">Game<span>Craft</span></span>
            <span class="gc-logo-sub">EDUTOURISM @ <strong>UTHM</strong></span>
          </span>
        </a>

        <nav class="gc-nav-links" aria-label="Main navigation">
          <a class="gc-nav-link" href="index.html#hf01">Home</a>
          <a class="gc-nav-link" href="index.html#hf02">Programme</a>
          <a class="gc-nav-link" href="index.html#hf03">Sessions</a>
          <a class="gc-nav-link" href="index.html#hf10">Organiser</a>
          <a class="gc-nav-link is-active" href="userflow.html">User Flow</a>
        </nav>

        <div class="gc-nav-actions">
          <a class="gc-btn gc-btn-primary gc-btn-sm" href="index.html#hf03">Open Live Prototype →</a>
        </div>
      </div>
    </header>

    <!-- User Flow Canvas Toolbar -->
    <div class="uf-toolbar">
      <div class="gc-row">
        <div class="gc-segmented" role="tablist">
          <button type="button" class="gc-seg-btn is-active" id="tab-uf1">UF-1 · User Flow (2600×1200)</button>
          <button type="button" class="gc-seg-btn" id="tab-uf2">UF-2 · Sitemap (1800×1200)</button>
        </div>
        <span class="gc-caption gc-muted">Click any screen card to inspect &amp; jump to live prototype</span>
      </div>

      <div class="gc-row">
        <div class="gc-row" style="gap:4px; background:var(--gc-ink-950); border:2px solid var(--gc-asphalt-600); padding:4px;">
          <button type="button" class="gc-proto-mini" id="zoom-out" title="Zoom out">−</button>
          <span class="uf-zoom-val" id="zoom-label">Fit</span>
          <button type="button" class="gc-proto-mini" id="zoom-in" title="Zoom in">+</button>
          <button type="button" class="gc-proto-mini" id="zoom-fit">Fit</button>
          <button type="button" class="gc-proto-mini" id="zoom-100">100%</button>
        </div>
        <button type="button" class="gc-btn gc-btn-secondary gc-btn-sm" id="dl-svg-btn">Download SVG for Figma</button>
      </div>
    </div>

    <!-- Main Interactive Canvas + Node Inspector -->
    <div class="uf-workspace">
      <div class="uf-canvas-wrap" id="canvas-wrap">
        <div class="uf-stage" id="stage-uf1">
__UF1_SVG__
        </div>
        <div class="uf-stage gc-screen-hidden" id="stage-uf2">
__UF2_SVG__
        </div>
      </div>

      <aside class="uf-inspector" aria-label="Screen Node Inspector">
        <div class="gc-between">
          <span class="gc-label-px gc-gold">NODE INSPECTOR</span>
          <span class="gc-badge gc-badge-blue" id="insp-badge">HF-01</span>
        </div>

        <div class="gc-stack-sm">
          <h2 class="gc-h3" id="insp-title">HF-01 · Home</h2>
          <p class="gc-caption gc-muted" id="insp-desc"></p>
        </div>

        <div class="gc-stack-sm">
          <div class="gc-label-px gc-gold" style="font-size:13px;">STYLE GUIDE COMPONENTS USED</div>
          <div id="insp-comps"></div>
        </div>

        <div class="gc-card" style="padding:16px; gap:6px;">
          <div class="gc-label-px gc-green" style="font-size:13px;">HCI / USABILITY RATIONALE</div>
          <p class="gc-caption gc-muted" id="insp-hci"></p>
        </div>

        <a class="gc-btn gc-btn-primary" id="insp-open-btn" href="index.html#hf01" style="width:100%;">
          Open HF-01 in index.html →
        </a>

        <hr class="gc-divider" />

        <div class="uf-figma-tip gc-stack-sm">
          <div class="gc-label-px gc-gold" style="font-size:13px;">DROP INTO FIGMA WEB (MAIN DESIGN)</div>
          <div>1. Klik <strong>Download SVG for Figma</strong> di atas (atau buka folder <code>figma-exports/</code>).</div>
          <div>2. Buka tab Chrome <strong>Figma → MAIN DESIGN</strong>.</div>
          <div>3. <strong>Drag &amp; drop</strong> <code>UF-1-User-Flow.svg</code> &amp; <code>UF-2-Sitemap.svg</code> langsung ke kanvas — semua kotak, panah, dan teks otomatis jadi layer Figma yang bisa diedit!</div>
        </div>
      </aside>
    </div>
  </div>

  <script>
    (function () {
      'use strict';

      var SCREEN_META = {
        hf01: {
          badge: 'HF-01 · ENTRY',
          title: 'HF-01 · Home',
          desc: 'Primary landing screen replacing the disconnected SCO@UTHM link page. Introduces GameCraft ("From player to creator."), interactive Unity scene preview, 4-step pipeline, and clear per-participant pricing (RM49 / RM99 / USD39).',
          comps: ['Logo (Full)', 'Badge (Gold/Green/Blue)', 'Button (Primary/Secondary)', 'Fact chip', 'Unity Preview'],
          hci: 'Establishes strong visual hierarchy & domain metaphor (dark Unity editor + sprite-stacked pixel craft) while eliminating brochure pricing ambiguity upfront.'
        },
        hf02: {
          badge: 'HF-02 · INFO',
          title: 'HF-02 · Programme Details',
          desc: 'Detailed 2-day Mon–Tue curriculum (9.00 AM – 5.00 PM), Expected Outcomes, campus inclusions at IsianPadu Studio FSKTM, PIC contact (Mr. Muhammad Fakri Othman), SDG 11–15 mapping, and FAQ/Cancellation policy accordion.',
          comps: ['Badge', 'Button (Primary/Ghost)', 'Fact chip', 'Accordion', 'Alert (Info)'],
          hci: 'Directly resolves Problem Statement gaps: clearly states eligibility, equipment availability, and 7-day rescheduling terms before users commit.'
        },
        hf03: {
          badge: 'HF-03 · STEP 1/5',
          title: 'HF-03 · Choose Session',
          desc: 'Booking Step 1 with filterable Mon–Tue 2027 dates, real-time seat counters (14 seats left, 4 seats left urgency, FULL disabled), waitlist PIC fallback, and sticky Booking Summary.',
          comps: ['Booking Stepper', 'Option tile (Selected/No)', 'Badge (Green/Gold/Red)', 'Alert (Info)', 'Button (Primary)'],
          hci: 'Visibility of System Status & Error Prevention: disables sold-out sessions upfront so users never waste effort filling forms for unavailable dates.'
        },
        hf04: {
          badge: 'HF-04 · STEP 2/5',
          title: 'HF-04 · Participants & Category',
          desc: 'Booking Step 2 allowing users to toggle Individual vs School/Group, select School (RM49), Local (RM99), or International (USD39) with eligibility rules, and adjust seat quantity capped to remaining capacity.',
          comps: ['Segmented (Individual/Group)', 'Option tile', 'Quantity stepper', 'Alert (Error)', 'Booking Summary'],
          hci: 'Real-time subtotal feedback & recognition over recall: displays per-participant math and eligibility inline alongside seat limits.'
        },
        hf05: {
          badge: 'HF-05 · STEP 3/5',
          title: 'HF-05 · Registration Details',
          desc: 'Adaptive form dynamically switching between Teacher-in-charge (School Group) and Individual fields. Enforces WCAG-accessible top labels, inline validation errors (curb/red + alert icon + curb/cream text), and sample data helper.',
          comps: ['Input (Default/Focus/Error)', 'Alert (Error)', 'Button (Primary/Secondary/Ghost)'],
          hci: 'Help Users Recognize, Diagnose, and Recover from Errors: top-aligned persistent labels + high-contrast curb/cream error guidance.'
        },
        hf06: {
          badge: 'HF-06 · STEP 4/5',
          title: 'HF-06 · Review Booking',
          desc: 'Pre-payment confirmation checkpoint with itemized breakdown, direct Edit jump-back buttons to Steps 1–3 without losing entered data, and mandatory policy agreement checkbox.',
          comps: ['Button (Ghost Edit / Primary)', 'Checkbox (Checked/No)', 'Booking Summary'],
          hci: 'User Control and Freedom: supports non-destructive editing of any earlier decision before checkout.'
        },
        hf07: {
          badge: 'HF-07 · STEP 5/5',
          title: 'HF-07 · Payment (Simulated)',
          desc: 'Simulated checkout supporting FPX Online Banking, Credit/Debit Card, and DuitNow QR via Option Tiles, transparent HCI test notice, and an explicit Success vs Failure simulator toggle.',
          comps: ['Alert (Info)', 'Option tile (Selected/No)', 'Segmented (Sim Toggle)', 'Button (Secondary Gold)'],
          hci: 'Transparency & Testability: clearly signals simulated transaction state for SUS usability testing across both happy and error paths.'
        },
        hf08: {
          badge: 'HF-08 · STATUS',
          title: 'HF-08 · Payment Status',
          desc: 'Animated pixel processing progress bar transitioning to either Payment Confirmed (seat lock + reference generated) or Payment Failed (FPX-408) with 15-minute seat hold and 1-click Retry / Switch Method.',
          comps: ['Pixel Progress Bar', 'Alert (Success/Error)', 'Badge (Green/Red)', 'Button (Primary/Secondary)'],
          hci: 'Graceful Error Recovery: preserves all form inputs and held seats when payment fails, preventing booking abandonment.'
        },
        hf09: {
          badge: 'HF-09 · E-TICKET',
          title: 'HF-09 · Booking Confirmation',
          desc: 'High-contrast curb/cream (#E3DAC4) E-Ticket displaying unique reference (GC-2026-XXXX), session dates, seat count, crisp check-in QR, printable PDF stylesheet, .ics calendar export, and Day-1 checklist.',
          comps: ['E-Ticket (curb/cream)', 'Pixel QR', 'Badge (Green)', 'Button (Secondary/Ghost)'],
          hci: 'Tactile closure & real-world utility: mimics a collectible pixel boarding pass with 12.3:1 contrast and instant offline/print support.'
        },
        hf10: {
          badge: 'HF-10 · ORGANISER',
          title: 'HF-10 · Organiser Dashboard',
          desc: 'FSKTM PIC management view for Mr. Muhammad Fakri Othman: live KPI metrics, session capacity bars automatically updated from new bookings, searchable/filterable table, status toggle, and CSV roster export.',
          comps: ['KPI Cards', 'Capacity Progress Bars', 'Badge (Green/Gold/Neutral)', 'Data Table', 'Button (Export CSV)'],
          hci: 'Closes the operational loop: connects participant registration directly to organiser seat management.'
        }
      };

      var activeTab = 'uf1';
      var zoom = 0.55;
      var wrap = document.getElementById('canvas-wrap');
      var st1 = document.getElementById('stage-uf1');
      var st2 = document.getElementById('stage-uf2');
      var zoomLabel = document.getElementById('zoom-label');

      function applyZoom(val, isFit) {
        zoom = Math.max(0.3, Math.min(1.5, val));
        st1.style.transform = 'scale(' + zoom + ')';
        st2.style.transform = 'scale(' + zoom + ')';
        zoomLabel.textContent = isFit ? 'Fit' : Math.round(zoom * 100) + '%';
      }

      function fitToViewport() {
        var availW = Math.max(400, wrap.clientWidth - 48);
        var targetW = activeTab === 'uf1' ? 2600 : 1800;
        applyZoom(Math.min(1, availW / targetW), true);
      }

      function setTab(tab) {
        activeTab = tab;
        document.getElementById('tab-uf1').classList.toggle('is-active', tab === 'uf1');
        document.getElementById('tab-uf2').classList.toggle('is-active', tab === 'uf2');
        st1.classList.toggle('gc-screen-hidden', tab !== 'uf1');
        st2.classList.toggle('gc-screen-hidden', tab !== 'uf2');
        fitToViewport();
      }

      function selectScreen(id) {
        var meta = SCREEN_META[id] || SCREEN_META.hf01;
        document.getElementById('insp-badge').textContent = meta.badge;
        document.getElementById('insp-title').textContent = meta.title;
        document.getElementById('insp-desc').textContent = meta.desc;
        document.getElementById('insp-hci').textContent = meta.hci;
        document.getElementById('insp-comps').innerHTML = meta.comps.map(function (c) {
          return '<span class="uf-comp-pill">' + c + '</span>';
        }).join('');
        var btn = document.getElementById('insp-open-btn');
        btn.href = 'index.html#' + id;
        btn.textContent = 'Open ' + id.toUpperCase().replace('HF', 'HF-') + ' in index.html →';

        var allNodes = document.querySelectorAll('.uf-node');
        for (var i = 0; i < allNodes.length; i++) {
          allNodes[i].classList.toggle('is-selected', allNodes[i].getAttribute('data-screen') === id);
        }
      }

      // Click screen node in SVG
      document.addEventListener('click', function (e) {
        var node = e.target && e.target.closest ? e.target.closest('.uf-node[data-screen]') : null;
        if (node) {
          selectScreen(node.getAttribute('data-screen'));
        }
      });

      // Drag to pan canvas
      var isDragging = false, startX = 0, startY = 0, scrollL = 0, scrollT = 0;
      wrap.addEventListener('mousedown', function (e) {
        if (e.target.closest('.uf-node')) return;
        isDragging = true;
        startX = e.pageX - wrap.offsetLeft;
        startY = e.pageY - wrap.offsetTop;
        scrollL = wrap.scrollLeft;
        scrollT = wrap.scrollTop;
      });
      window.addEventListener('mouseup', function () { isDragging = false; });
      wrap.addEventListener('mousemove', function (e) {
        if (!isDragging) return;
        e.preventDefault();
        wrap.scrollLeft = scrollL - ((e.pageX - wrap.offsetLeft) - startX);
        wrap.scrollTop = scrollT - ((e.pageY - wrap.offsetTop) - startY);
      });

      // Toolbar controls
      document.getElementById('tab-uf1').addEventListener('click', function () { setTab('uf1'); });
      document.getElementById('tab-uf2').addEventListener('click', function () { setTab('uf2'); });
      document.getElementById('zoom-in').addEventListener('click', function () { applyZoom(zoom + 0.12, false); });
      document.getElementById('zoom-out').addEventListener('click', function () { applyZoom(zoom - 0.12, false); });
      document.getElementById('zoom-fit').addEventListener('click', fitToViewport);
      document.getElementById('zoom-100').addEventListener('click', function () { applyZoom(1, false); });

      document.getElementById('dl-svg-btn').addEventListener('click', function () {
        var stage = activeTab === 'uf1' ? st1 : st2;
        var svgEl = stage.querySelector('svg');
        if (!svgEl) return;
        var blob = new Blob([svgEl.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = activeTab === 'uf1' ? 'UF-1-User-Flow.svg' : 'UF-2-Sitemap.svg';
        a.click();
      });

      window.addEventListener('resize', fitToViewport);
      selectScreen('hf01');
      fitToViewport();
    })();
  </script>
</body>
</html>
"""

out_html = HTML.replace("__UF1_SVG__", uf1_svg).replace("__UF2_SVG__", uf2_svg)
out_path = os.path.join(ROOT, "userflow.html")
with open(out_path, "w", encoding="utf-8") as f:
    f.write(out_html)
print(f"Wrote {out_path} ({len(out_html)} bytes)")
