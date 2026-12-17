# GameCraft — EduTourism @ UTHM (HCI Prototype)

Interactive high-fidelity web prototype, User Flow & Sitemap, and Figma Design System sync for **GameCraft: A Beginner's Journey into Unity Development** (*BIC22003 Human-Computer Interaction, Universiti Tun Hussein Onn Malaysia*).

## Live Preview (GitHub Pages)
- **Interactive 10-Screen Booking Prototype:** https://danishpramudya-ops.github.io/gamecraft-uthm-hci/
- **Interactive User Flow (`UF-1`) & Sitemap (`UF-2`):** https://danishpramudya-ops.github.io/gamecraft-uthm-hci/userflow.html

## Included Screens (`HF-01` – `HF-10`)
1. `HF-01 · Home` — Hero (*"From player to creator."*), interactive Unity Editor preview, 4-step pipeline, clear per-participant pricing (`RM49 School`, `RM99 Local`, `USD39 International`), School Group CTA
2. `HF-02 · Programme Details` — 2-day Mon–Tue curriculum, expected outcomes, campus inclusions, IsianPadu Studio (FSKTM) venue & PIC, SDG 11–15 mapping, FAQ & cancellation policy
3. `HF-03 · Choose Session` — Filterable Mon–Tue workshop dates, live seat counters (`Open` / `4 Seats Left` / `Full`), sticky Booking Summary
4. `HF-04 · Participants & Category` — `Individual` vs `School / Group` segmented toggle, fee tiers with eligibility clarity, seat-capped quantity stepper
5. `HF-05 · Registration Details` — Adaptive form (Teacher in charge vs Individual), accessible top labels, WCAG inline error validation & sample data helper
6. `HF-06 · Review Booking` — Itemized breakdown, non-destructive `Edit` jump-backs, cancellation policy checkbox
7. `HF-07 · Payment` — Simulated checkout (`FPX Online Banking`, `Credit/Debit Card`, `DuitNow QR`) + HCI Test Outcome Simulator (`Success` / `Failure`)
8. `HF-08 · Payment Status` — Animated processing state branching to `Payment Confirmed` or `Payment Failed (FPX-408)` with full error recovery
9. `HF-09 · Booking Confirmation` — Tactile `curb/cream` (`#E3DAC4`) E-Ticket with check-in QR, printable PDF view, and `.ics` calendar export
10. `HF-10 · Organiser Dashboard` — FSKTM PIC live KPI cards, session capacity progress bars synced with new bookings, searchable bookings table, status toggle, and CSV export

## Design System & Figma Sync
- Built 1:1 from the Figma Style Guide (`SG-1`–`SG-5`): `design-system/tokens.css` & `design-system/tokens.json` (`Pixelify Sans` + `Inter`, 21 sampled color tokens, 60-30-10 rule, WCAG 2.1 AA contrast).
- `figma-plugin/` — Native Figma Desktop plugin generating all 14 Desktop 1440 Hi-Fi frames + `UF-1` & `UF-2` directly onto `MAIN DESIGN`.
- `figma-exports/` — Editable SVG exports (`UF-1`, `UF-2`, `HF-01`..`HF-10`).
