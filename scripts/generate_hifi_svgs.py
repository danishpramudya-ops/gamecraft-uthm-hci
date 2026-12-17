"""Generate 10 editable Desktop 1440 Hi-Fi SVG artboards (HF-01..HF-10)
into figma-exports/ using exact GameCraft SYLE GUIDE colors & typography.
Drag-and-drop straight onto Figma Web (MAIN DESIGN -> 02 · Hi-fi Screens Desktop 1440).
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


def r(x, y, w, h, fill, stroke=None, sw=2):
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"{st}/>\n'


def t(x, y, txt, font=FINT, size=16, weight=400, fill=C["white"], anchor="start"):
    anc = f' text-anchor="{anchor}"' if anchor != "start" else ""
    return f'  <text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" fill="{fill}"{anc}>{escape(str(txt))}</text>\n'


def badge(x, y, lbl, bg, fg, stroke=None):
    w = max(84, len(lbl) * 9 + 24)
    return r(x, y, w, 28, bg, stroke=stroke) + t(x + w / 2, y + 19, lbl, FPX, 13, 600, fg, "middle"), w


def btn(x, y, w, h, lbl, style="Primary"):
    bg = C["cobalt500"] if style == "Primary" else (C["gold400"] if style == "Secondary" else C["ink900"])
    fg = C["ink950"] if style == "Secondary" else C["white"]
    st = C["asphalt600"] if style == "Ghost" else C["ink950"]
    out = r(x + 4, y + 4, w, h, C["ink950"]) if style != "Ghost" else ""
    out += r(x, y, w, h, bg, st, 2)
    out += t(x + w / 2, y + h / 2 + 6, lbl, FINT, 15, 600, fg, "middle")
    return out


def logo(x, y):
    return (
        f'  <g id="Logo" transform="translate({x},{y})">\n'
        f'    <g transform="scale(2.3)">'
        f'<g fill="{C["cobalt950"]}" transform="translate(0,2)"><rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/><rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/><rect x="6" y="7" width="6" height="2"/></g>'
        f'<g fill="{C["cobalt800"]}" transform="translate(0,1)"><rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/><rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/><rect x="6" y="7" width="6" height="2"/></g>'
        f'<g fill="{C["cobalt500"]}"><rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/><rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/><rect x="6" y="7" width="6" height="2"/></g>'
        f'<g fill="{C["cobalt300"]}"><rect x="2" y="2" width="8" height="1"/><rect x="1" y="4" width="1" height="6"/><rect x="6" y="7" width="5" height="1"/></g>'
        f'<g fill="{C["gold400"]}"><rect x="13" y="1" width="1" height="3"/><rect x="12" y="2" width="3" height="1"/></g>'
        f'</g>\n'
        + t(48, 22, "GameCraft", FPX, 24, 700, C["white"])
        + t(48, 36, "EDUTOURISM @ UTHM", FPX, 10, 600, C["cobalt100"])
        + "  </g>\n"
    )


def frame_open(w, h, title):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" fill="none">\n'
        f'  <title>{escape(title)}</title>\n'
        + r(0, 0, w, h, C["ink950"])
    )

def grid_bg(x, y, w, h):
    out = [r(x, y, w, h, C["umber900"], C["asphalt600"], 2)]
    gx = x + 64
    while gx < x + w:
        out.append(f'  <line x1="{gx}" y1="{y}" x2="{gx}" y2="{y+h}" stroke="{C["umber800"]}" stroke-width="1"/>\n')
        gx += 64
    gy = y + 64
    while gy < y + h:
        out.append(f'  <line x1="{x}" y1="{gy}" x2="{x+w}" y2="{gy}" stroke="{C["umber800"]}" stroke-width="1"/>\n')
        gy += 64
    return "".join(out)


def navbar(active="Home"):
    out = '  <g id="Navbar">\n' + r(0, 0, 1440, 80, C["ink950"], C["asphalt600"], 2)
    out += logo(80, 20)
    links = [("Home", 520), ("Programme", 620), ("Sessions", 745), ("Organiser", 855), ("User Flow", 970)]
    for lbl, lx in links:
        if lbl == active:
            out += r(lx - 14, 22, len(lbl) * 9 + 28, 36, C["ink900"], C["gold400"], 2)
        out += t(lx, 45, lbl, FINT, 15, 600, C["gold400"] if lbl == active else C["cobalt100"])
    out += btn(1196, 18, 164, 44, "Book a seat →", "Primary")
    return out + "  </g>\n"


def footer(y):
    out = f'  <g id="Footer">\n' + r(0, y, 1440, 110, C["ink900"], C["asphalt600"], 2)
    out += logo(80, y + 26)
    out += t(320, y + 50, "IsianPadu Studio, FSKTM, UTHM · Mon–Tue, 9.00 AM – 5.00 PM", FINT, 14, 500, C["cobalt100"])
    out += t(320, y + 74, "PIC: Mr. Muhammad Fakri Othman (07-9508974 / fakri@uthm.edu.my)", FINT, 14, 500, C["gold400"])
    bx = 1010
    for lbl, bg in [("SDG 11", C["asphalt700"]), ("SDG 12", C["asphalt700"]), ("SDG 13", C["grass700"]), ("SDG 15", C["grass700"])]:
        b, bw = badge(bx, y + 40, lbl, bg, C["white"])
        out += b
        bx += bw + 10
    return out + "  </g>\n"


def stepper(active_idx):
    steps = ["01 Choose Session", "02 Participants", "03 Details", "04 Review", "05 Payment"]
    out = '  <g id="Stepper">\n'
    for i, st in enumerate(steps):
        x = 80 + i * 258
        border = C["gold400"] if i == active_idx else (C["grass500"] if i < active_idx else C["asphalt600"])
        nbg = C["gold400"] if i == active_idx else (C["grass700"] if i < active_idx else C["asphalt700"])
        nfg = C["ink950"] if i == active_idx else C["white"]
        out += r(x, 108, 246, 54, C["ink900"], border, 2)
        out += r(x + 12, 121, 28, 28, nbg)
        out += t(x + 26, 140, "✓" if i < active_idx else st[:2], FPX, 14, 700, nfg, "middle")
        out += t(x + 50, 140, st[3:], FINT, 14, 600, C["white"] if i <= active_idx else C["cobalt100"])
    return out + "  </g>\n"


def summary(cta_lbl, cta_style="Primary"):
    x, y = 980, 196
    out = '  <g id="BookingSummary">\n' + r(x + 4, y + 4, 380, 446, C["ink950"]) + r(x, y, 380, 446, C["ink900"], C["asphalt600"], 2)
    out += t(x + 24, y + 38, "BOOKING SUMMARY", FPX, 15, 600, C["gold400"])
    b, _ = badge(x + 230, y + 18, "SCHOOL GROUP", C["ink950"], C["gold400"], C["gold400"])
    out += b
    rows = [("Workshop", "GameCraft · Unity 2-Day"), ("Session", "Mon 18 – Tue 19 Jan 2027"),
            ("Venue", "IsianPadu Studio, FSKTM"), ("Category", "School (RM49 / pax)"),
            ("Participants", "5 seats (14 left)"), ("Lab & Cert", "Included")]
    ry = y + 84
    for k, v in rows:
        out += t(x + 24, ry, k, FINT, 14, 400, C["cobalt100"])
        out += t(x + 356, ry, v, FINT, 14, 600, C["grass300"] if k == "Lab & Cert" else C["white"], "end")
        ry += 34
    out += f'  <line x1="{x+24}" y1="{y+294}" x2="{x+356}" y2="{y+294}" stroke="{C["gold400"]}" stroke-width="2"/>\n'
    out += t(x + 24, y + 332, "Estimated Total", FINT, 14, 600, C["cobalt100"])
    out += t(x + 356, y + 336, "RM245", FPX, 32, 700, C["gold400"], "end")
    out += btn(x + 24, y + 362, 332, 48, cta_lbl, cta_style)
    out += t(x + 24, y + 430, "Free reschedule up to 7 days before session.", FINT, 12, 400, C["cobalt100"])
    return out + "  </g>\n"


def option_tile(x, y, w, h, title, sub, selected=False, right_badge=None):
    out = r(x + 5, y + 5, w, h, C["gold400"] if selected else C["ink950"])
    out += r(x, y, w, h, "#212026" if selected else C["ink900"], C["gold400"] if selected else C["asphalt600"], 2)
    out += r(x + 20, y + h / 2 - 12, 24, 24, C["gold400"] if selected else C["ink950"], C["gold400"] if selected else C["asphalt600"], 2)
    if selected:
        out += t(x + 32, y + h / 2 + 5, "✓", FINT, 15, 700, C["ink950"], "middle")
    out += t(x + 62, y + 36, title, FINT, 17, 600, C["white"])
    out += t(x + 62, y + 60, sub, FINT, 13, 400, C["cobalt100"])
    if right_badge:
        lbl, bg, fg = right_badge
        b, bw = badge(x + w - max(100, len(lbl) * 9 + 24) - 20, y + 18, lbl, bg, fg)
        out += b
    return out


def save(name, content):
    path = os.path.join(OUT_DIR, name)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Wrote {name} ({len(content)} bytes)")


def build_all():
    # HF-01 Home (1440 x 1760)
    s = [frame_open(1440, 1760, "HF-01 · Home"), navbar("Home")]
    s.append(grid_bg(0, 80, 1440, 560))
    b1, w1 = badge(80, 132, "EDUTOURISM @ UTHM", C["gold400"], C["ink950"])
    b2, _ = badge(80 + w1 + 10, 132, "SEATS OPEN · 2027", C["grass700"], C["white"])
    s.append(b1 + b2)
    s.append(t(80, 232, "From player to", FPX, 62, 700, C["white"]) + t(80, 300, "creator.", FPX, 62, 700, C["gold400"]))
    s.append(t(80, 348, "A two-day, hands-on Unity workshop at IsianPadu Studio, FSKTM", FINT, 18, 400, C["cobalt100"]))
    s.append(t(80, 376, "where beginners build their very first playable game prototype.", FINT, 18, 400, C["cobalt100"]))
    s.append(btn(80, 412, 186, 48, "Book a seat →", "Primary") + btn(282, 412, 224, 48, "Explore programme", "Secondary"))
    for i, fc in enumerate(["Monday – Tuesday", "9.00 AM – 5.00 PM", "IsianPadu Studio, FSKTM"]):
        s.append(r(80 + i * 204, 492, 192, 42, C["ink900"], C["asphalt600"], 2) + t(96 + i * 204, 518, fc, FINT, 13, 500, C["white"]))
    # Unity Editor Mockup
    ux, uy = 790, 152
    s.append(r(ux + 6, uy + 6, 570, 396, C["gold400"]) + r(ux, uy, 570, 396, C["ink950"], C["asphalt600"], 2))
    s.append(r(ux, uy, 570, 40, C["ink900"], C["asphalt600"], 2) + t(ux + 18, uy + 25, "GameCraft_Prototype.unity — Scene", FPX, 14, 600, C["cobalt100"]))
    s.append(r(ux + 382, uy + 40, 188, 356, C["ink900"], C["asphalt600"], 2) + t(ux + 398, uy + 70, "INSPECTOR", FPX, 14, 600, C["gold400"]))
    for i, ln in enumerate(["Engine: Unity 2026", "Duration: 2 Days", "School: RM49", "Local: RM99", "Int'l: USD39", "Cert: Included"]):
        s.append(r(ux + 398, uy + 86 + i * 38, 156, 30, C["ink950"], C["asphalt600"], 1) + t(ux + 408, uy + 106 + i * 38, ln, FINT, 12, 600, C["gold400"] if "RM49" in ln else C["white"]))
    s.append(r(ux + 20, uy + 318, 340, 32, C["umber900"]) + r(ux + 20, uy + 310, 340, 10, C["grass500"]))
    s.append(r(ux + 120, uy + 240, 96, 14, C["grass500"]) + r(ux + 235, uy + 186, 106, 14, C["grass500"]))
    # Section 2: 4-Step Pipeline
    s.append(t(80, 704, "4-STEP WORKSHOP PIPELINE", FPX, 16, 600, C["gold400"]) + t(80, 748, "What you'll build", FPX, 34, 700, C["white"]))
    for i, (lv, ti, de) in enumerate([("LEVEL 01", "Unity Editor & Learn", "Navigate Unity & guided tutorials"), ("LEVEL 02", "Build Game Objects", "Assemble scenes & prefabs"), ("LEVEL 03", "Make it move", "Script character controls in C#"), ("LEVEL 04", "Assets & Prototype", "Polish playable game prototype")]):
        cx = 80 + i * 324
        s.append(r(cx + 4, 780, 304, 196, C["ink950"]) + r(cx, 776, 304, 196, C["ink900"], C["asphalt600"], 2))
        b, _ = badge(cx + 20, 796, lv, C["asphalt700"], C["white"])
        s.append(b + t(cx + 20, 864, ti, FPX, 22, 600, C["white"]) + t(cx + 20, 898, de, FINT, 14, 400, C["cobalt100"]))
    # Section 3: Pricing
    s.append(grid_bg(0, 1020, 1440, 620))
    s.append(t(80, 1084, "CLEAR PER-PARTICIPANT PRICING", FPX, 16, 600, C["gold400"]) + t(80, 1126, "Choose the right participant category", FPX, 34, 700, C["white"]))
    for i, (bd, bg, fg, nm, pr, de, feat) in enumerate([
        ("BEST FOR SCHOOLS", C["gold400"], C["ink950"], "School Student", "RM49", "Primary & secondary students (indiv / school group).", True),
        ("MALAYSIAN", C["cobalt500"], C["white"], "Local Participant", "RM99", "Malaysian citizens, university & local residents 13+.", False),
        ("EDUTOURISM", C["ink950"], C["gold400"], "International Visitor", "USD39", "International EduTourism visitors & exchange groups.", False),
    ]):
        cx = 80 + i * 434
        s.append(r(cx + 6, 1166, 410, 412, C["gold400"] if feat else C["ink950"]) + r(cx, 1160, 410, 412, C["ink900"], C["gold400"] if feat else C["asphalt600"], 2))
        b, _ = badge(cx + 24, 1184, bd, bg, fg, C["gold400"] if bg == C["ink950"] else None)
        s.append(b + t(cx + 24, 1254, nm, FPX, 26, 600, C["white"]) + t(cx + 24, 1318, pr, FPX, 48, 700, C["gold400"]))
        s.append(t(cx + 24, 1344, "per participant · 2 full days", FINT, 13, 500, C["cobalt100"]) + t(cx + 24, 1384, de, FINT, 14, 400, C["cobalt100"]))
        s.append(t(cx + 24, 1428, "✓ Campus Unity Editor  ·  ✓ Assets  ·  ✓ Cert", FINT, 13, 500, C["grass300"]))
        s.append(btn(cx + 24, 1492, 362, 48, f"Book {nm} →", "Secondary" if feat else "Primary"))
    s.append(footer(1650) + "</svg>\n")
    save("HF-01-Home.svg", "".join(s))

    # HF-02 Programme Details (1440 x 1360)
    s = [frame_open(1440, 1360, "HF-02 · Programme Details"), navbar("Programme")]
    s.append(grid_bg(0, 80, 1440, 220))
    b, _ = badge(80, 116, "PROGRAMME DETAILS · SYLLABUS & POLICY", C["cobalt500"], C["white"])
    s.append(b + t(80, 192, "GameCraft: A Beginner's Journey into Unity", FPX, 40, 700, C["white"]))
    s.append(t(80, 232, "2-day hands-on workshop at IsianPadu Studio, FSKTM (Monday – Tuesday, 9.00 AM – 5.00 PM).", FINT, 17, 400, C["cobalt100"]))
    s.append(btn(1136, 166, 224, 48, "Choose a session →", "Primary"))
    # 2-Day cards
    for i, (bd, bg, fg, ti, items) in enumerate([
        ("DAY 01 · MONDAY", C["gold400"], C["ink950"], "Unity Foundations & Game Objects", ["09:00 · Welcome & Unity Learn tutorials", "10:45 · Unity Editor, Scene & Hierarchy", "14:00 · Creating & manipulating game objects", "15:45 · Level blocking & digital tourism"]),
        ("DAY 02 · TUESDAY", C["cobalt500"], C["white"], "Movement, Assets & Showcase", ["09:00 · Character movement & control scripts", "11:15 · Importing & using curated assets", "14:00 · Playtesting & debugging prototype", "16:00 · Showcase & UTHM Certificate"]),
    ]):
        cx = 80 + i * 652
        s.append(r(cx, 344, 628, 300, C["ink900"], C["asphalt600"], 2))
        b, _ = badge(cx + 24, 368, bd, bg, fg)
        s.append(b + t(cx + 24, 434, ti, FPX, 24, 600, C["white"]))
        for j, it in enumerate(items):
            s.append(t(cx + 24, 474 + j * 38, "• " + it, FINT, 15, 400, C["cobalt100"]))
    # Outcomes & Included
    for i, (hd, col, items) in enumerate([
        ("EXPECTED OUTCOMES", C["gold400"], ["✓ Understand full game development pipeline", "✓ Create a simple functional game prototype", "✓ Develop basic problem-solving & coding skills", "✓ Gain insight into digital tourism applications"]),
        ("INCLUDED ON CAMPUS", C["grass300"], ["✓ Full access to Unity Editor (IsianPadu Studio)", "✓ All necessary game assets & starter materials", "✓ Training modules and step-by-step guides", "✓ Official UTHM Certificate of Participation"]),
    ]):
        cx = 80 + i * 652
        s.append(r(cx, 676, 628, 250, C["ink900"], C["asphalt600"], 2) + t(cx + 24, 712, hd, FPX, 16, 600, col))
        for j, it in enumerate(items):
            s.append(t(cx + 24, 754 + j * 38, it, FINT, 15, 500, C["white"]))
    # Policy Info box
    s.append(r(80, 960, 1280, 120, "#0A1433", C["cobalt500"], 2))
    s.append(t(108, 998, "Transparent Eligibility & Cancellation Policy (Solving Brochure Gaps)", FINT, 16, 600, C["white"]))
    s.append(t(108, 1028, "All fees (RM49 School / RM99 Local / USD39 International) are per participant. Desktop PCs with Unity are provided on campus.", FINT, 14, 400, C["cobalt100"]))
    s.append(t(108, 1052, "Free rescheduling up to 7 days prior. PIC: Mr. Muhammad Fakri Othman (07-9508974 / fakri@uthm.edu.my).", FINT, 14, 400, C["cobalt100"]))
    s.append(btn(1080, 1114, 280, 48, "Proceed to Choose Session →", "Primary") + footer(1250) + "</svg>\n")
    save("HF-02-Programme-Details.svg", "".join(s))

    # HF-03 Choose Session
    s = [frame_open(1440, 1024, "HF-03 · Choose Session"), navbar("Sessions"), stepper(0)]
    s.append(t(80, 220, "STEP 1 OF 5 · SESSION SCHEDULE", FPX, 15, 600, C["gold400"]) + t(80, 268, "Choose your session", FPX, 40, 700, C["white"]))
    s.append(t(80, 300, "Select an available Monday–Tuesday workshop at IsianPadu Studio, FSKTM (9.00 AM – 5.00 PM).", FINT, 15, 400, C["cobalt100"]))
    sess = [
        ("Mon 18 – Tue 19 Jan 2027", "9.00 AM – 5.00 PM · IsianPadu Studio, FSKTM · 16/30 filled", True, ("14 SEATS LEFT", C["grass700"], C["white"])),
        ("Mon 1 – Tue 2 Feb 2027", "9.00 AM – 5.00 PM · IsianPadu Studio, FSKTM · 26/30 filled", False, ("4 SEATS LEFT", C["gold400"], C["ink950"])),
        ("Mon 15 – Tue 16 Feb 2027", "30/30 filled · Waitlist via fakri@uthm.edu.my", False, ("SESSION FULL", C["curbRed"], C["white"])),
        ("Mon 1 – Tue 2 Mar 2027", "9.00 AM – 5.00 PM · IsianPadu Studio, FSKTM · 8/30 filled", False, ("22 SEATS LEFT", C["grass700"], C["white"])),
    ]
    for i, (ti, su, sel, rb) in enumerate(sess):
        s.append(option_tile(80, 336 + i * 108, 860, 88, ti, su, sel, rb))
    s.append(summary("Continue to Participants →", "Primary") + footer(914) + "</svg>\n")
    save("HF-03-Choose-Session.svg", "".join(s))

    # HF-04 Participants & Category
    s = [frame_open(1440, 1080, "HF-04 · Participants & Category"), navbar("Sessions"), stepper(1)]
    s.append(t(80, 220, "STEP 2 OF 5 · WHO IS ATTENDING?", FPX, 15, 600, C["gold400"]) + t(80, 268, "Participants & category", FPX, 40, 700, C["white"]))
    s.append(r(80, 298, 860, 108, C["ink900"], C["asphalt600"], 2) + t(104, 328, "Booking Type", FINT, 15, 600, C["white"]))
    s.append(r(104, 344, 360, 44, C["ink950"], C["asphalt600"], 2) + t(194, 371, "Individual", FINT, 14, 600, C["cobalt100"], "middle"))
    s.append(r(284, 348, 176, 36, C["gold400"]) + t(372, 371, "School / Group", FINT, 14, 700, C["ink950"], "middle"))
    for i, (ti, su, sel, rb) in enumerate([
        ("School Student", "Primary & secondary students (individual or school group).", True, ("RM49 / PAX", C["gold400"], C["ink950"])),
        ("Local Participant", "Malaysian citizens, university students & local residents 13+.", False, ("RM99 / PAX", C["cobalt500"], C["white"])),
        ("International Visitor", "International EduTourism visitors & exchange delegations.", False, ("USD39 / PAX", C["asphalt700"], C["white"])),
    ]):
        s.append(option_tile(80, 430 + i * 104, 860, 86, ti, su, sel, rb))
    s.append(r(80, 756, 860, 92, C["ink900"], C["asphalt600"], 2) + t(104, 796, "Number of Participants", FINT, 16, 600, C["white"]) + t(104, 822, "Selected session has 14 seats remaining.", FINT, 13, 500, C["gold400"]))
    s.append(r(740, 778, 176, 48, C["ink950"], C["asphalt600"], 2) + t(828, 810, "-   5   +", FPX, 22, 700, C["gold400"], "middle"))
    s.append(summary("Continue to Registration Details →", "Primary") + footer(970) + "</svg>\n")
    save("HF-04-Participants-Category.svg", "".join(s))

    # HF-05 Registration Details
    s = [frame_open(1440, 1080, "HF-05 · Registration Details"), navbar("Sessions"), stepper(2)]
    s.append(t(80, 220, "STEP 3 OF 5 · CONTACT & ATTENDEE INFO", FPX, 15, 600, C["gold400"]) + t(80, 268, "Registration details", FPX, 40, 700, C["white"]))
    s.append(r(80, 300, 860, 560, C["ink900"], C["asphalt600"], 2) + t(108, 342, "School & Teacher in Charge (5 Seats)", FPX, 24, 600, C["white"]))
    fields = [
        (108, 368, 804, "School / Institution Name *", "SMK Seri Gading, Batu Pahat", C["gold400"], "Printed on consolidated group certificates.", C["cobalt100"]),
        (108, 468, 804, "Teacher in charge (main contact) *", "Cikgu Aisyah binti Rahman", C["asphalt600"], "Main contact for FSKTM check-in.", C["cobalt100"]),
        (108, 568, 390, "Email address *", "aisyah.rahman@smksg.edu.my", C["asphalt600"], "E-Ticket sent here.", C["cobalt100"]),
        (522, 568, 390, "Mobile / WhatsApp Number *", "012-7748910", C["asphalt600"], "Session day updates.", C["cobalt100"]),
        (108, 668, 804, "Student Age / Form Level * (Inline Error Demo)", "", C["curbRed"], "▲ Please state student age or form level before continuing.", C["curbCream"]),
    ]
    for fx, fy, fw, fl, fv, st, hp, hc in fields:
        s.append(t(fx, fy + 16, fl, FINT, 14, 600, C["white"]) + r(fx, fy + 26, fw, 44, C["ink950"], st, 2) + t(fx + 14, fy + 53, fv, FINT, 15, 400, C["white"]) + t(fx, fy + 88, hp, FINT, 12, 500, hc))
    s.append(summary("Review Booking →", "Primary") + footer(970) + "</svg>\n")
    save("HF-05-Registration-Details.svg", "".join(s))

    # HF-06 Review Booking
    s = [frame_open(1440, 1024, "HF-06 · Review Booking"), navbar("Sessions"), stepper(3)]
    s.append(t(80, 220, "STEP 4 OF 5 · VERIFY BEFORE PAYMENT", FPX, 15, 600, C["gold400"]) + t(80, 268, "Review your booking", FPX, 40, 700, C["white"]))
    for i, (ti, ln) in enumerate([
        ("Session & Venue", "Mon 18 – Tue 19 Jan 2027 · 9.00 AM – 5.00 PM · IsianPadu Studio, FSKTM"),
        ("Participants & Category", "School / Group · School Student (RM49 × 5 participants) = RM245"),
        ("Registration Contact", "SMK Seri Gading · Cikgu Aisyah binti Rahman · aisyah.rahman@smksg.edu.my · 012-7748910"),
    ]):
        ry = 304 + i * 124
        s.append(r(80, ry, 860, 106, C["ink900"], C["asphalt600"], 2) + t(106, ry + 40, ti, FPX, 22, 600, C["white"]) + t(106, ry + 76, ln, FINT, 15, 400, C["cobalt100"]) + btn(838, ry + 20, 82, 36, "Edit", "Ghost"))
    s.append(r(80, 684, 860, 112, C["ink900"], C["gold400"], 2) + r(106, 724, 28, 28, C["cobalt500"], C["cobalt300"], 2) + t(120, 744, "✓", FINT, 16, 700, C["white"], "middle"))
    s.append(t(150, 734, "I confirm participant details are accurate and agree to GameCraft", FINT, 15, 500, C["white"]) + t(150, 758, "7-day free rescheduling and campus workshop terms.", FINT, 15, 500, C["cobalt100"]))
    s.append(summary("Proceed to Payment →", "Primary") + footer(914) + "</svg>\n")
    save("HF-06-Review-Booking.svg", "".join(s))

    # HF-07 Payment
    s = [frame_open(1440, 1024, "HF-07 · Payment"), navbar("Sessions"), stepper(4)]
    s.append(t(80, 220, "STEP 5 OF 5 · SIMULATED CHECKOUT", FPX, 15, 600, C["gold400"]) + t(80, 268, "Payment method", FPX, 40, 700, C["white"]))
    s.append(r(80, 296, 860, 78, "#0A1433", C["cobalt500"], 2) + t(106, 328, "Simulated payment for HCI prototype testing", FINT, 15, 600, C["white"]) + t(106, 352, "No real charge occurs. Supports testing both Success and Failure recovery states.", FINT, 13, 400, C["cobalt100"]))
    for i, (ti, su, sel) in enumerate([
        ("Online banking (FPX)", "Pay straight from your Malaysian bank account via FPX (Maybank2u).", True),
        ("Credit / Debit card", "Visa or Mastercard — ideal for local or international USD39 bookings.", False),
        ("DuitNow QR / E-Wallet", "Scan instant QR using Touch 'n Go eWallet, GrabPay, or bank app.", False),
    ]):
        s.append(option_tile(80, 400 + i * 108, 860, 88, ti, su, sel))
    s.append(summary("Pay RM245 Now", "Secondary") + footer(914) + "</svg>\n")
    save("HF-07-Payment.svg", "".join(s))

    # HF-08 Payment Status
    s = [frame_open(1440, 1024, "HF-08 · Payment Status"), navbar("Sessions")]
    s.append(grid_bg(0, 80, 1440, 834))
    s.append(t(80, 148, "SIMULATED TRANSACTION STATES · SUCCESS & ERROR RECOVERY", FPX, 16, 600, C["gold400"]) + t(80, 198, "Payment status", FPX, 42, 700, C["white"]))
    # Success Card
    s.append(r(86, 246, 616, 520, C["gold400"]) + r(80, 240, 616, 520, C["ink900"], C["gold400"], 2))
    b, _ = badge(112, 276, "PAYMENT CONFIRMED", C["grass700"], C["white"])
    s.append(b + t(112, 348, "Payment successful!", FPX, 34, 700, C["white"]))
    s.append(r(112, 378, 552, 92, "#10240E", C["grass500"], 2) + t(134, 412, "Seats locked & booking recorded", FINT, 15, 600, C["white"]) + t(134, 440, "Ref GC-2026-8450 (RM245 via FPX) logged in Organiser Dashboard.", FINT, 13, 400, C["curbCream"]))
    s.append(btn(112, 512, 320, 48, "Open E-Ticket & Confirmation →", "Secondary"))
    # Failed Recovery Card
    s.append(r(744, 240, 616, 520, C["ink900"], C["curbRed"], 2))
    b, _ = badge(776, 276, "PAYMENT FAILED · RECOVERY", C["curbRed"], C["white"])
    s.append(b + t(776, 348, "Authorization timed out", FPX, 34, 700, C["white"]))
    s.append(r(776, 378, 552, 92, "#2B1311", C["curbRed"], 2) + t(798, 412, "Simulated gateway timeout (Code: FPX-408)", FINT, 15, 600, C["white"]) + t(798, 440, "No charge made. Form details saved & 5 seats held for 15 minutes.", FINT, 13, 400, C["curbCream"]))
    s.append(btn(776, 512, 240, 48, "Retry Payment →", "Primary") + btn(1032, 512, 240, 48, "Change Method", "Ghost"))
    s.append(footer(914) + "</svg>\n")
    save("HF-08-Payment-Status.svg", "".join(s))

    # HF-09 Booking Confirmation (Curb/Cream E-Ticket)
    s = [frame_open(1440, 1024, "HF-09 · Booking Confirmation"), navbar("Sessions")]
    b, _ = badge(120, 126, "BOOKING CONFIRMED · READY FOR CHECK-IN", C["grass700"], C["white"])
    s.append(b + t(120, 200, "Your GameCraft E-Ticket", FPX, 42, 700, C["white"]))
    s.append(btn(870, 154, 210, 48, "Print / Save PDF", "Secondary") + btn(1096, 154, 224, 48, "Add to Calendar (.ics)", "Ghost"))
    # Curb/Cream E-Ticket
    s.append(r(126, 246, 1200, 380, C["gold400"]) + r(120, 240, 1200, 380, C["curbCream"], C["ink950"], 3))
    s.append(r(1040, 240, 280, 380, "#D8CEB4", C["ink950"], 3))
    s.append(t(156, 294, "GameCraft · EDUTOURISM @ UTHM", FPX, 26, 700, C["ink950"]))
    b, _ = badge(840, 270, "PAID · RM245", C["grass700"], C["white"])
    s.append(b + f'  <line x1="156" y1="320" x2="1004" y2="320" stroke="{C["ink950"]}" stroke-width="2"/>\n')
    kv = [("BOOKING REFERENCE", "GC-2026-8450", 156, 360), ("WORKSHOP DATES", "Mon 18 – Tue 19 Jan 2027", 580, 360),
          ("TEACHER IN CHARGE", "Cikgu Aisyah binti Rahman", 156, 444), ("INSTITUTION", "SMK Seri Gading, Batu Pahat", 580, 444),
          ("CATEGORY & SEATS", "School Student · 5 Seats", 156, 528), ("VENUE & TIME", "IsianPadu Studio, FSKTM · 9 AM–5 PM", 580, 528)]
    for k, v, kx, ky in kv:
        s.append(t(kx, ky, k, FPX, 12, 600, C["umber700"]) + t(kx, ky + 24, v, FINT, 17, 700, C["ink950"]))
    s.append(t(1180, 292, "SCAN AT FSKTM DESK", FPX, 13, 700, C["ink950"], "middle"))
    s.append(r(1105, 316, 150, 150, C["white"], C["ink950"], 2) + r(1125, 336, 36, 36, C["ink950"]) + r(1199, 336, 36, 36, C["ink950"]) + r(1125, 410, 36, 36, C["ink950"]) + r(1175, 386, 48, 48, C["ink950"]))
    s.append(t(1180, 506, "GC-2026-8450", FPX, 18, 700, C["ink950"], "middle") + t(1180, 532, "Valid for 5 entrants", FINT, 13, 500, C["umber700"], "middle"))
    # Checklist Card
    s.append(r(120, 660, 1200, 170, C["ink900"], C["asphalt600"], 2) + t(152, 700, "DAY 1 CHECK-IN CHECKLIST", FPX, 16, 600, C["gold400"]))
    s.append(t(152, 738, "✓ Arrive at IsianPadu Studio, FSKTM by 8.45 AM Monday    ✓ Show E-Ticket QR    ✓ Optional: bring USB drive", FINT, 15, 500, C["white"]))
    s.append(btn(152, 764, 260, 44, "View in Organiser Dashboard →", "Primary") + footer(914) + "</svg>\n")
    save("HF-09-Booking-Confirmation.svg", "".join(s))

    # HF-10 Organiser Dashboard
    s = [frame_open(1440, 1080, "HF-10 · Organiser Dashboard"), navbar("Organiser")]
    s.append(grid_bg(0, 80, 1440, 150))
    b, _ = badge(80, 112, "ORGANISER VIEW · MR. MUHAMMAD FAKRI OTHMAN", C["gold400"], C["ink950"])
    s.append(b + t(80, 192, "GameCraft Organiser Dashboard", FPX, 38, 700, C["white"]))
    s.append(btn(1020, 134, 156, 44, "Export CSV", "Secondary") + btn(1192, 134, 168, 44, "+ New Booking", "Primary"))
    for i, (kl, kv, col) in enumerate([("TOTAL BOOKINGS", "5", C["white"]), ("CONFIRMED SEATS", "23", C["gold400"]), ("EST. REVENUE", "RM1,733", C["white"]), ("PENDING", "1", C["gold400"])]):
        kx = 80 + i * 324
        s.append(r(kx, 264, 304, 132, C["ink900"], C["asphalt600"], 2) + t(kx + 22, 298, kl, FPX, 14, 600, C["cobalt100"]) + t(kx + 22, 360, kv, FPX, 44, 700, col))
    # Table
    s.append(t(80, 452, "Participant & School Bookings", FPX, 28, 700, C["white"]) + r(80, 474, 1280, 412, C["ink900"], C["asphalt600"], 2) + r(80, 474, 1280, 48, C["ink950"], C["asphalt600"], 2))
    for hx, hl in [(104, "REF"), (260, "CONTACT / SCHOOL"), (610, "SESSION"), (840, "CATEGORY"), (990, "SEATS"), (1076, "TOTAL"), (1190, "STATUS")]:
        s.append(t(hx, 504, hl, FPX, 13, 600, C["gold400"]))
    rows = [
        ("GC-2026-8450", "Cikgu Aisyah · SMK Seri Gading", "Mon 18 – Tue 19 Jan 2027", "SCHOOL", "5", "RM245", "CONFIRMED", C["grass700"], C["white"]),
        ("GC-2026-8412", "Pn. Nurul Huda · SMK Batu Pahat", "Mon 18 – Tue 19 Jan 2027", "SCHOOL", "12", "RM588", "CONFIRMED", C["grass700"], C["white"]),
        ("GC-2026-8419", "Amirul Hakim · Individual", "Mon 1 – Tue 2 Feb 2027", "LOCAL", "2", "RM198", "CONFIRMED", C["grass700"], C["white"]),
        ("GC-2026-8425", "Dr. Kenji · Kyushu Tech", "Mon 1 – Tue 2 Feb 2027", "INT'L", "4", "USD156", "CONFIRMED", C["grass700"], C["white"]),
        ("GC-2026-8431", "En. Farhan · MRSM Batu Pahat", "Mon 1 – Tue 2 Mar 2027", "SCHOOL", "8", "RM392", "PENDING", C["gold400"], C["ink950"]),
    ]
    for idx, (ref, nm, se, cat, qt, tot, st, sbg, sfg) in enumerate(rows):
        ry = 522 + idx * 70
        s.append(f'  <line x1="80" y1="{ry}" x2="1360" y2="{ry}" stroke="{C["asphalt600"]}" stroke-width="1"/>\n')
        s.append(t(104, ry + 42, ref, FPX, 15, 700, C["white"]) + t(260, ry + 42, nm, FINT, 14, 600, C["white"]) + t(610, ry + 42, se, FINT, 13, 400, C["cobalt100"]))
        s.append(t(840, ry + 42, cat, FPX, 13, 600, C["cobalt100"]) + t(1005, ry + 42, qt, FINT, 15, 700, C["white"]) + t(1076, ry + 42, tot, FINT, 15, 700, C["gold400"]))
        b, _ = badge(1190, ry + 22, st, sbg, sfg)
        s.append(b)
    s.append(footer(970) + "</svg>\n")
    save("HF-10-Organiser-Dashboard.svg", "".join(s))


if __name__ == "__main__":
    build_all()
