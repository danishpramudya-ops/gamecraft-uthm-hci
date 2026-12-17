"""Generate 100% Figma-native SVG artboards (no <pattern> or <marker> hacks;
explicit <line> grids, explicit <polygon> arrowheads, exact 'Pixelify Sans'
and 'Inter' font-family names) for:
  - figma-exports/UF-1-User-Flow.svg   (2600 x 1200)
  - figma-exports/UF-2-Sitemap.svg     (1800 x 1200)
"""

import os
from xml.sax.saxutils import escape

OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "figma-exports")
os.makedirs(OUT_DIR, exist_ok=True)

C = {
    "ink950": "#0F1114", "ink900": "#1A1A23", "umber900": "#27221F", "umber800": "#2E281E",
    "umber700": "#3E3937", "asphalt700": "#393838", "asphalt600": "#413E3B", "steel400": "#627498",
    "cobalt950": "#050A3C", "cobalt800": "#0A2769", "cobalt600": "#114AA7", "cobalt500": "#2665CB",
    "cobalt300": "#81A1D7", "cobalt100": "#B8C2D9", "grass700": "#336F1F", "grass500": "#509630",
    "grass300": "#93BB7D", "curbRed": "#B33F2E", "curbCream": "#E3DAC4", "gold400": "#E6D071",
    "white": "#FFFFFF",
}

FPX = "Pixelify Sans"
FINT = "Inter"


def svg_header(w, h, title):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" fill="none">\n'
        f'  <title>{escape(title)}</title>\n'
    )


def rect(x, y, w, h, fill, stroke=None, sw=2):
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"{st}/>\n'


def text(x, y, content, font=FINT, size=16, weight=400, fill=C["white"], anchor="start"):
    anc = f' text-anchor="{anchor}"' if anchor != "start" else ""
    return (
        f'  <text x="{x}" y="{y}" font-family="{font}" font-size="{size}" '
        f'font-weight="{weight}" fill="{fill}"{anc}>{escape(content)}</text>\n'
    )


def editor_grid_lines(x, y, w, h, step=64):
    lines = ['  <g id="EditorGridLines" opacity="0.75">\n']
    gx = x + step
    while gx < x + w:
        lines.append(f'    <line x1="{gx}" y1="{y}" x2="{gx}" y2="{y + h}" stroke="{C["umber800"]}" stroke-width="1"/>\n')
        gx += step
    gy = y + step
    while gy < y + h:
        lines.append(f'    <line x1="{x}" y1="{gy}" x2="{x + w}" y2="{gy}" stroke="{C["umber800"]}" stroke-width="1"/>\n')
        gy += step
    lines.append('  </g>\n')
    return "".join(lines)


def badge(x, y, label, bg, fg, stroke=None):
    w = max(86, len(label) * 9 + 24)
    out = f'  <g id="Badge/{escape(label)}">\n'
    out += rect(x, y, w, 28, bg, stroke=stroke, sw=2 if stroke else 0)
    out += text(x + w / 2, y + 19, label, font=FPX, size=13, weight=600, fill=fg, anchor="middle")
    out += "  </g>\n"
    return out, w


def logo_mark(x, y, scale=2.2):
    return (
        f'  <g id="Logo Mark" transform="translate({x},{y}) scale({scale})">\n'
        f'    <g fill="{C["cobalt950"]}" transform="translate(0,2)">'
        f'<rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/>'
        f'<rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/><rect x="6" y="7" width="6" height="2"/></g>\n'
        f'    <g fill="{C["cobalt800"]}" transform="translate(0,1)">'
        f'<rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/>'
        f'<rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/><rect x="6" y="7" width="6" height="2"/></g>\n'
        f'    <g fill="{C["cobalt500"]}">'
        f'<rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/>'
        f'<rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/><rect x="6" y="7" width="6" height="2"/></g>\n'
        f'    <g fill="{C["cobalt300"]}">'
        f'<rect x="2" y="2" width="8" height="1"/><rect x="1" y="4" width="1" height="6"/><rect x="6" y="7" width="5" height="1"/></g>\n'
        f'    <g fill="{C["gold400"]}">'
        f'<rect x="13" y="1" width="1" height="3"/><rect x="12" y="2" width="3" height="1"/></g>\n'
        f'  </g>\n'
    )


def flow_screen_node(nid, x, y, w, h, code, title, lines, accent=C["cobalt500"], border=C["asphalt600"], shadow=C["ink950"], header_fg=C["white"]):
    out = f'  <g id="{escape(nid)}" class="uf-node" data-screen="{escape(nid)}">\n'
    out += rect(x + 5, y + 5, w, h, shadow)
    out += rect(x, y, w, h, C["ink900"], stroke=border, sw=2)
    out += rect(x + 2, y + 2, w - 4, 30, accent)
    out += text(x + 14, y + 22, code, font=FPX, size=14, weight=700, fill=header_fg)
    out += text(x + 14, y + 58, title, font=FPX, size=19, weight=600, fill=C["white"])
    ly = y + 82
    for ln in lines:
        out += text(x + 14, ly, ln, font=FINT, size=13, weight=400, fill=C["cobalt100"])
        ly += 20
    out += "  </g>\n"
    return out


def diamond_node(nid, cx, cy, w, h, line1, line2=""):
    pts = f"{cx},{cy - h//2} {cx + w//2},{cy} {cx},{cy + h//2} {cx - w//2},{cy}"
    spts = f"{cx + 4},{cy - h//2 + 4} {cx + w//2 + 4},{cy + 4} {cx + 4},{cy + h//2 + 4} {cx - w//2 + 4},{cy + 4}"
    out = f'  <g id="Decision/{escape(nid)}">\n'
    out += f'    <polygon points="{spts}" fill="{C["ink950"]}"/>\n'
    out += f'    <polygon points="{pts}" fill="#212026" stroke="{C["gold400"]}" stroke-width="2.5"/>\n'
    if line2:
        out += text(cx, cy - 3, line1, font=FPX, size=14, weight=700, fill=C["gold400"], anchor="middle")
        out += text(cx, cy + 16, line2, font=FPX, size=14, weight=700, fill=C["gold400"], anchor="middle")
    else:
        out += text(cx, cy + 5, line1, font=FPX, size=15, weight=700, fill=C["gold400"], anchor="middle")
    out += "  </g>\n"
    return out


def arrow_poly(pts, color=C["cobalt300"], dashed=False):
    """Draw an orthogonal connector from list of (x,y) points with an explicit
    Figma-native <polygon> arrowhead at the final segment."""
    d = "M " + " L ".join(f"{x} {y}" for x, y in pts)
    dash = ' stroke-dasharray="7 5"' if dashed else ""
    x1, y1 = pts[-2]
    x2, y2 = pts[-1]
    if x2 > x1:  # right
        head = f"{x2},{y2} {x2 - 11},{y2 - 6} {x2 - 11},{y2 + 6}"
    elif x2 < x1:  # left
        head = f"{x2},{y2} {x2 + 11},{y2 - 6} {x2 + 11},{y2 + 6}"
    elif y2 > y1:  # down
        head = f"{x2},{y2} {x2 - 6},{y2 - 11} {x2 + 6},{y2 - 11}"
    else:  # up
        head = f"{x2},{y2} {x2 - 6},{y2 + 11} {x2 + 6},{y2 + 11}"
    return (
        f'  <g>\n'
        f'    <path d="{d}" fill="none" stroke="{color}" stroke-width="2.5"{dash}/>\n'
        f'    <polygon points="{head}" fill="{color}"/>\n'
        f'  </g>\n'
    )


def pill_label(cx, cy, label, bg=C["ink950"], fg=C["gold400"], stroke=C["asphalt600"]):
    w = max(56, len(label) * 7.8 + 18)
    out = rect(cx - w / 2, cy - 12, w, 24, bg, stroke=stroke, sw=1.5)
    out += text(cx, cy + 4, label, font=FINT, size=12, weight=600, fill=fg, anchor="middle")
    return out


def build_uf1():
    W, H = 2600, 1200
    s = [svg_header(W, H, "UF-1 · GameCraft User Flow"), rect(0, 0, W, H, C["ink950"])]

    # Header bar
    s.append('  <g id="Header">\n')
    s.append(logo_mark(56, 40, 2.5))
    b1, w1 = badge(112, 36, "UF-1 · USER FLOW", C["gold400"], C["ink950"])
    b2, _ = badge(112 + w1 + 10, 36, "EDUTOURISM @ UTHM · GAMECRAFT", C["cobalt500"], C["white"])
    s.append(b1 + b2)
    s.append(text(112, 100, "GameCraft — End-to-End Booking & Organiser User Flow", font=FPX, size=34, weight=700, fill=C["white"]))
    s.append(text(112, 126, "Covers Brochure QR/Web entry, individual & school group paths, WCAG inline validation, simulated payment failure recovery, E-Ticket, and live FSKTM organiser sync.", font=FINT, size=15, weight=400, fill=C["cobalt100"]))

    lx = 1660
    s.append(rect(lx, 36, 884, 78, C["ink900"], stroke=C["asphalt600"], sw=2))
    s.append(text(lx + 18, 60, "FLOW LEGEND", font=FPX, size=13, weight=600, fill=C["gold400"]))
    for ix, iy, col, lbl in [
        (lx + 18,  76, C["gold400"],   "Entry / Output"),
        (lx + 168, 76, C["cobalt500"], "Hi-Fi Screen (HF-01..10)"),
        (lx + 382, 76, "#212026",      "Decision Gate"),
        (lx + 528, 76, C["curbRed"],   "Error / Recovery"),
        (lx + 694, 76, C["grass700"],  "Success / Confirmed"),
    ]:
        st = C["gold400"] if col == "#212026" else None
        s.append(rect(ix, iy, 16, 16, col, stroke=st, sw=2 if st else 0))
        s.append(text(ix + 24, iy + 13, lbl, font=FINT, size=13, weight=500, fill=C["cobalt100"]))
    s.append("  </g>\n")

    # Editor canvas with native vector grid lines
    s.append(rect(48, 152, 2504, 1004, C["umber900"], stroke=C["asphalt600"], sw=2))
    s.append(editor_grid_lines(48, 152, 2504, 1004, 64))

    s.append(text(74, 188, "STAGE 01–03 · DISCOVERY, SESSION SELECTION & PARTICIPANT REGISTRATION", font=FPX, size=15, weight=600, fill=C["gold400"]))
    s.append(f'  <line x1="72" y1="628" x2="2528" y2="628" stroke="{C["asphalt600"]}" stroke-width="2" stroke-dasharray="8 8"/>\n')
    s.append(text(74, 662, "STAGE 04–05 · REVIEW, SIMULATED PAYMENT, ERROR RECOVERY, E-TICKET & ORGANISER SYNC", font=FPX, size=15, weight=600, fill=C["gold400"]))

    # Row 1 arrows (with explicit polygon arrowheads!)
    s.append(arrow_poly([(280, 315), (340, 315)], C["gold400"]))
    s.append(arrow_poly([(465, 390), (465, 458)], C["cobalt300"]))
    s.append(arrow_poly([(590, 315), (660, 315)], C["cobalt300"]))
    s.append(arrow_poly([(590, 520), (630, 520), (630, 345), (660, 345)], C["cobalt300"]))
    s.append(arrow_poly([(920, 315), (975, 315)], C["cobalt300"]))
    s.append(arrow_poly([(1145, 315), (1220, 315)], C["grass300"]))
    s.append(pill_label(1182, 315, "YES", C["grass700"], C["white"], C["grass500"]))
    s.append(arrow_poly([(1060, 375), (1060, 458)], C["curbRed"]))
    s.append(pill_label(1060, 415, "NO · FULL", C["curbRed"], C["white"], C["curbRed"]))
    s.append(arrow_poly([(950, 515), (790, 515), (790, 390)], C["curbRed"], dashed=True))
    s.append(pill_label(865, 515, "Pick another date", "#2B1311", C["curbCream"], C["curbRed"]))
    s.append(arrow_poly([(1490, 315), (1545, 315)], C["cobalt300"]))
    s.append(arrow_poly([(1715, 315), (1790, 315)], C["gold400"]))
    s.append(pill_label(1752, 290, "Indiv / Group", C["ink950"], C["gold400"], C["gold400"]))
    s.append(arrow_poly([(2060, 315), (2120, 315)], C["cobalt300"]))
    s.append(arrow_poly([(2205, 255), (2205, 204), (1925, 204), (1925, 248)], C["curbRed"], dashed=True))
    s.append(pill_label(2065, 204, "NO · Show WCAG Inline Error (curb/red + alert)", "#2B1311", C["curbCream"], C["curbRed"]))
    s.append(arrow_poly([(2205, 375), (2205, 600), (240, 600), (240, 698)], C["grass300"]))
    s.append(pill_label(1220, 600, "YES · All required registration fields valid → Proceed to Review Booking", C["grass700"], C["white"], C["grass500"]))

    # Row 2 arrows
    s.append(arrow_poly([(175, 700), (175, 645), (120, 645), (120, 440), (645, 440), (645, 365), (660, 365)], C["steel400"], dashed=True))
    s.append(pill_label(120, 560, "Edit Jump-Back", C["ink900"], C["cobalt100"], C["asphalt600"]))
    s.append(arrow_poly([(380, 770), (470, 770)], C["grass300"]))
    s.append(pill_label(425, 745, "Terms ✓", C["grass700"], C["white"], C["grass500"]))
    s.append(arrow_poly([(740, 770), (810, 770)], C["cobalt300"]))
    s.append(arrow_poly([(1070, 770), (1130, 770)], C["cobalt300"]))
    s.append(arrow_poly([(1215, 830), (1215, 935)], C["curbRed"]))
    s.append(pill_label(1215, 882, "NO · FAILED (FPX-408)", C["curbRed"], C["white"], C["curbRed"]))
    s.append(arrow_poly([(1075, 985), (605, 985), (605, 846)], C["curbRed"], dashed=True))
    s.append(pill_label(835, 985, "Retry / Switch Method · Form data & seats preserved", "#2B1311", C["curbCream"], C["curbRed"]))
    s.append(arrow_poly([(1300, 770), (1390, 770)], C["grass300"]))
    s.append(pill_label(1345, 745, "YES", C["grass700"], C["white"], C["grass500"]))
    s.append(arrow_poly([(1540, 845), (1540, 935)], C["gold400"]))
    s.append(arrow_poly([(1690, 770), (1785, 770)], C["gold400"]))
    s.append(pill_label(1738, 745, "Live Sync", C["ink950"], C["gold400"], C["gold400"]))
    s.append(arrow_poly([(2105, 770), (2195, 770)], C["grass300"]))

    # Row 1 Nodes
    s.append('  <g id="START">\n')
    s.append(rect(85, 275, 198, 90, C["ink950"]) + rect(80, 270, 198, 90, C["gold400"], stroke=C["ink950"], sw=2))
    s.append(text(179, 304, "START · ENTRY", font=FPX, size=17, weight=700, fill=C["ink950"], anchor="middle"))
    s.append(text(179, 326, "Brochure QR / Direct Web", font=FINT, size=12, weight=600, fill=C["ink950"], anchor="middle"))
    s.append(text(179, 344, "Replaces SCO@UTHM gap", font=FINT, size=11, weight=500, fill=C["umber900"], anchor="middle"))
    s.append("  </g>\n")

    s.append(flow_screen_node("hf01", 340, 248, 250, 140, "HF-01 · HOME", "Landing & Value Prop", ["• Hero: From player to creator.", "• Interactive Unity scene preview", "• Pricing: RM49 / RM99 / USD39"]))
    s.append(flow_screen_node("hf02", 340, 460, 250, 128, "HF-02 · PROGRAMME", "Syllabus & Policies", ["• 2-day Mon–Tue curriculum", "• IsianPadu Studio & PIC info", "• FAQ & Cancellation Policy"], accent=C["cobalt600"]))
    s.append(flow_screen_node("hf03", 660, 248, 260, 140, "HF-03 · STEP 1/5", "Choose Session", ["• Filter Mon–Tue 2027 dates", "• Real-time seat counters", "• Full sessions disabled"]))
    s.append(diamond_node("SeatsAvailable", 1060, 315, 170, 118, "Seats", "Available?"))
    s.append('  <g id="Waitlist">\n' + rect(955, 465, 214, 96, C["ink950"]) + rect(950, 460, 214, 96, "#2B1311", stroke=C["curbRed"], sw=2))
    s.append(text(1057, 488, "SESSION FULL", font=FPX, size=15, weight=700, fill=C["curbCream"], anchor="middle"))
    s.append(text(1057, 512, "Waitlist via FSKTM PIC", font=FINT, size=13, weight=500, fill=C["white"], anchor="middle"))
    s.append(text(1057, 534, "fakri@uthm.edu.my", font=FINT, size=12, weight=500, fill=C["gold400"], anchor="middle") + "  </g>\n")
    s.append(flow_screen_node("hf04", 1220, 248, 270, 140, "HF-04 · STEP 2/5", "Participants & Tier", ["• Individual vs School Group", "• School RM49 / Local RM99", "• Int'l USD39 + Seat-cap Qty"]))
    s.append(diamond_node("BookingMode", 1630, 315, 170, 118, "Individual", "or Group?"))
    s.append(flow_screen_node("hf05", 1790, 248, 270, 140, "HF-05 · STEP 3/5", "Registration Details", ["• Adaptive Teacher / Indiv form", "• Visible WCAG top labels", "• Inline per-field validation"]))
    s.append(diamond_node("FormValid", 2205, 315, 170, 118, "Form", "Valid?"))

    # Row 2 Nodes
    s.append(flow_screen_node("hf06", 100, 700, 280, 142, "HF-06 · STEP 4/5", "Review Booking", ["• Itemized total & seat review", "• Inline Edit links (HF-03/04/05)", "• Required policy checkbox"]))
    s.append(flow_screen_node("hf07", 470, 700, 270, 142, "HF-07 · STEP 5/5", "Simulated Payment", ["• Option tiles: FPX / Card / QR", "• Clear HCI simulation notice", "• Test toggle: Success / Failure"]))
    s.append(flow_screen_node("hf08", 810, 700, 260, 142, "HF-08 · STATUS", "Payment Status", ["• Animated pixel processing", "• Branch to Success / Failure", "• Seat lock verification"], accent=C["cobalt600"]))
    s.append(diamond_node("PaySuccess", 1215, 770, 170, 118, "Payment", "Success?"))
    s.append('  <g id="PaymentFailed">\n' + rect(1080, 940, 274, 96, C["ink950"]) + rect(1075, 935, 274, 96, "#2B1311", stroke=C["curbRed"], sw=2))
    s.append(text(1212, 963, "PAYMENT FAILED · RECOVERY", font=FPX, size=14, weight=700, fill=C["curbCream"], anchor="middle"))
    s.append(text(1212, 986, "Code FPX-408 · No charge made", font=FINT, size=13, weight=600, fill=C["white"], anchor="middle"))
    s.append(text(1212, 1008, "Seats held 15m · Retry or switch", font=FINT, size=12, weight=400, fill=C["curbCream"], anchor="middle") + "  </g>\n")
    s.append(flow_screen_node("hf09", 1390, 700, 300, 142, "HF-09 · CONFIRMATION", "Curb/Cream E-Ticket", ["• Tactile #E3DAC4 ticket + QR", "• Booking ref GC-2026-XXXX", "• Day 1 FSKTM check-in guide"], accent=C["curbCream"], border=C["gold400"], shadow=C["gold400"], header_fg=C["ink950"]))
    s.append('  <g id="TicketOutputs">\n' + rect(1390, 935, 300, 96, C["ink900"], stroke=C["gold400"], sw=2))
    s.append(text(1540, 964, "PARTICIPANT EXPORTS", font=FPX, size=14, weight=700, fill=C["gold400"], anchor="middle"))
    s.append(text(1540, 988, "Print / Save PDF E-Ticket", font=FINT, size=13, weight=500, fill=C["white"], anchor="middle"))
    s.append(text(1540, 1010, "Download Calendar Invite (.ics)", font=FINT, size=13, weight=500, fill=C["cobalt100"], anchor="middle") + "  </g>\n")
    s.append(flow_screen_node("hf10", 1785, 700, 320, 142, "HF-10 · ORGANISER (OPT)", "FSKTM PIC Dashboard", ["• Live KPIs & seat capacity bars", "• New booking auto-synced live", "• Filter, toggle status & CSV"], accent=C["gold400"], border=C["gold400"], header_fg=C["ink950"]))
    s.append('  <g id="END">\n' + rect(2200, 725, 290, 96, C["ink950"]) + rect(2195, 720, 290, 96, C["grass700"], stroke=C["grass300"], sw=2.5))
    s.append(text(2340, 754, "END · READY FOR DAY 1", font=FPX, size=17, weight=700, fill=C["white"], anchor="middle"))
    s.append(text(2340, 778, "Check-in at IsianPadu Studio", font=FINT, size=13, weight=600, fill=C["white"], anchor="middle"))
    s.append(text(2340, 798, "FSKTM, UTHM · Mon 8.45 AM", font=FINT, size=12, weight=400, fill=C["curbCream"], anchor="middle") + "  </g>\n")
    s.append("</svg>\n")
    return "".join(s)


def build_uf2():
    W, H = 1800, 1200
    s = [svg_header(W, H, "UF-2 · GameCraft Sitemap & Information Architecture"), rect(0, 0, W, H, C["ink950"])]
    s.append('  <g id="Header">\n' + logo_mark(56, 40, 2.5))
    b1, w1 = badge(112, 36, "UF-2 · SITEMAP", C["gold400"], C["ink950"])
    b2, _ = badge(112 + w1 + 10, 36, "INFORMATION ARCHITECTURE", C["cobalt500"], C["white"])
    s.append(b1 + b2 + text(112, 100, "GameCraft — Website Sitemap & Screen Hierarchy", font=FPX, size=34, weight=700, fill=C["white"]))
    s.append(text(112, 126, "Complete 4-pillar navigation tree mapping all 10 Desktop 1440 Hi-Fi screens, interactive states, and downloadable deliverables.", font=FINT, size=15, weight=400, fill=C["cobalt100"]) + "  </g>\n")

    s.append(rect(48, 152, 1704, 1004, C["umber900"], stroke=C["asphalt600"], sw=2))
    s.append(editor_grid_lines(48, 152, 1704, 1004, 64))

    rx, ry, rw, rh = 680, 196, 440, 92
    s.append('  <g id="Root">\n' + rect(rx + 6, ry + 6, rw, rh, C["gold400"]) + rect(rx, ry, rw, rh, C["ink900"], stroke=C["gold400"], sw=2.5))
    s.append(text(900, ry + 36, "0.0 · GameCraft Website", font=FPX, size=24, weight=700, fill=C["white"], anchor="middle"))
    s.append(text(900, ry + 64, "EduTourism @ UTHM · Promotion, Booking & Organiser Portal", font=FINT, size=13, weight=500, fill=C["gold400"], anchor="middle") + "  </g>\n")

    cols = [
        {"cx": 270,  "x": 90,   "w": 360, "code": "1.0 · HOME",         "screen": "hf01", "title": "Landing Page (HF-01)",        "accent": C["cobalt500"], "border": C["asphalt600"], "hfg": C["white"],
         "items": [("1.1 Hero & Unity Preview", "Interactive scene play/stop + quick facts"), ("1.2 4-Step Pipeline", "Unity Learn, Objects, Movement, Prototype"), ("1.3 Pricing Categories", "School RM49 · Local RM99 · Int'l USD39"), ("1.4 School Group Banner", "Fast-track 10–30 seat booking CTA"), ("1.5 Global Footer", "SDG 11–15, Venue & PIC contact")]},
        {"cx": 690,  "x": 510,  "w": 360, "code": "2.0 · PROGRAMME",    "screen": "hf02", "title": "Programme Details (HF-02)",   "accent": C["cobalt600"], "border": C["asphalt600"], "hfg": C["white"],
         "items": [("2.1 2-Day Curriculum", "Day 1 Mon & Day 2 Tue schedule"), ("2.2 Outcomes & Included", "4 outcomes + campus PC & cert"), ("2.3 Venue & PIC Card", "IsianPadu Studio, FSKTM · Mr. Fakri"), ("2.4 SDG Mapping", "UNESCO-IHP Ecohydrology SDG 11–15"), ("2.5 FAQ & Policies", "Eligibility, laptops, 7-day reschedule")]},
        {"cx": 1110, "x": 930,  "w": 360, "code": "3.0 · BOOKING FLOW", "screen": "hf03", "title": "5-Step Checkout (HF-03..09)", "accent": C["gold400"],   "border": C["gold400"],   "hfg": C["ink950"],
         "items": [("3.1 Choose Session (HF-03)", "Mon–Tue dates, filters & live seats"), ("3.2 Participants & Tier (HF-04)", "Individual/Group, category & qty"), ("3.3 Registration Details (HF-05)", "Adaptive form + WCAG error states"), ("3.4 Review Booking (HF-06)", "Edit jump-backs + policy checkbox"), ("3.5 Payment (HF-07)", "FPX / Card / DuitNow QR (sim)"), ("3.6 Payment Status (HF-08)", "Processing → Success / Failed"), ("3.7 E-Ticket Confirm (HF-09)", "Cream ticket, QR, PDF & .ics")]},
        {"cx": 1530, "x": 1350, "w": 360, "code": "4.0 · ORGANISER",    "screen": "hf10", "title": "PIC Dashboard (HF-10)",       "accent": C["grass700"],  "border": C["grass500"],  "hfg": C["white"],
         "items": [("4.1 Live KPI Cards", "Bookings, seats, revenue, pending"), ("4.2 Capacity Monitor", "4 session progress bars synced live"), ("4.3 Bookings Table", "Searchable ref, school & contact"), ("4.4 Status Manager", "Confirmed / Pending / Cancelled"), ("4.5 CSV Roster Export", "Download attendance sheet (.csv)")]},
    ]

    s.append(f'  <path d="M 900 288 L 900 330 M 270 330 L 1530 330" fill="none" stroke="{C["gold400"]}" stroke-width="2.5"/>\n')
    for col in cols:
        s.append(arrow_poly([(col["cx"], 330), (col["cx"], 372)], C["gold400"]))

    for col in cols:
        x, w = col["x"], col["w"]
        s.append(flow_screen_node(col["screen"], x, 376, w, 92, col["code"], col["title"], [], accent=col["accent"], border=col["border"], header_fg=col["hfg"]))
        cy = 496
        line_end = 496 + (len(col["items"]) - 1) * 86 + 34
        s.append(f'  <line x1="{x + 22}" y1="468" x2="{x + 22}" y2="{line_end}" stroke="{C["asphalt600"]}" stroke-width="2"/>\n')
        for idx, (t1, t2) in enumerate(col["items"]):
            iy = cy + idx * 86
            s.append(f'  <line x1="{x + 22}" y1="{iy + 34}" x2="{x + 42}" y2="{iy + 34}" stroke="{C["asphalt600"]}" stroke-width="2"/>\n')
            sc_attr = f' class="uf-node" data-screen="hf0{idx + 3}"' if col["code"].startswith("3.0") else ""
            s.append(f'  <g id="Node/{escape(t1)}"{sc_attr}>\n' + rect(x + 42, iy, w - 42, 68, C["ink900"], stroke=C["asphalt600"], sw=1.5))
            s.append(text(x + 56, iy + 27, t1, font=FINT, size=14, weight=600, fill=C["white"]))
            s.append(text(x + 56, iy + 50, t2, font=FINT, size=12, weight=400, fill=C["cobalt100"]) + "  </g>\n")

    s.append("</svg>\n")
    return "".join(s)


def main():
    uf1_svg = build_uf1()
    uf2_svg = build_uf2()
    for name, content in [("UF-1-User-Flow.svg", uf1_svg), ("UF-2-Sitemap.svg", uf2_svg)]:
        p = os.path.join(OUT_DIR, name)
        with open(p, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Wrote {p} ({len(content)} bytes)")


if __name__ == "__main__":
    main()
