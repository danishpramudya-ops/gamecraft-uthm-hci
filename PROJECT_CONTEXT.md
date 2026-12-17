# HCI Project Context — GameCraft (EduTourism @ UTHM)

## 1. Course & Team Overview
- **Course:** Human-Computer Interaction (`BIC22003` / `BIT21303`), Universiti Tun Hussein Onn Malaysia (UTHM)
- **Theme Selected:** **GameCraft: A Beginner's Journey into Unity Development** (EduTourism @ UTHM)
- **Product Concept:** Promotional, registration, booking, and simulated payment website for the GameCraft Unity workshop (supporting both individual participants and school group coordinators, plus optional organiser dashboard).
- **Group Members (from `docs/GROUP_PROJECT_HCI.docx`):**
  1. Andito Athalla Putra (`JI260001`)
  2. Aditya Rachman Fachsan (`JI260002`)
  3. Muhammad Khalifah Lentera Waskito (`JI260003`)
  4. Danish Ghozian Pramudya (`JI260004`)
  5. Rayhan Soviawardana (`JI260005`)
  6. Daniel Octavianus Putranto (`JI260006`)

---

## 2. Official GameCraft Programme Facts
*(Source: `docs/GameCraft-Unity-EduTourism2026-New.pdf`)*
- **Title:** Game Craft : A Beginner's Journey into Unity Development
- **Tagline / Concept:** Transition from players to creators (*"From player to creator."*)
- **Location:** IsianPadu Studio, FSKTM, UTHM
- **Schedule / Duration:** Monday – Tuesday, 9.00 AM – 5.00 PM (2-day hands-on workshop)
- **Pricing:**
  - **RM49** — School
  - **RM99** — Local
  - **USD39** — International
- **Key Activities:**
  - Intro to Unity Learn Tutorials & Unity Editor
  - Creating and manipulating game objects
  - Character movement and control
  - Importing and using game assets
- **Expected Outcomes:**
  - Understand full game development pipeline
  - Create a simple functional game prototype
  - Develop basic problem-solving and coding skills
  - Gain insight into digital tourism applications
- **Included:**
  - Full access to Unity Editor on campus
  - All necessary game assets and materials
  - Training modules and step-by-step guides
  - Certificate of participation
- **SDG Mapping:** SDG 11 (Sustainable Cities & Communities), SDG 12 (Responsible Consumption & Production), SDG 13 (Climate Action), SDG 15 (Life on Land)
- **Person in Charge (PIC):** Mr. Muhammad Fakri Othman (`07-9508974` / `fakri@uthm.edu.my`)
- **Problem Statement (from `GROUP_PROJECT_HCI.docx`):**
  - Brochure QR leads only to general `SCO@UTHM` link page (`bio.link/scouthm`) — no GameCraft registration form, no available session dates, no direct booking/payment flow.
  - Category eligibility, per-participant pricing clarity, session dates, capacity, payment methods, and cancellation terms are missing from the brochure.

---

## 3. Figma File Map (`HCI-PROJECT`)
- **URL:** `https://www.figma.com/design/0ZUE1hd26gOz9RKqMC4885/HCI-PROJECT?node-id=80-72`
- **File Key:** `0ZUE1hd26gOz9RKqMC4885`
- **Pages:**
  1. `0:1` — `vandalism` *(early exploration / DronePath reference)*
  2. `1:27` — `MAIN PROJECT` *(structured skeleton with empty frames)*:
     - `66:94` — `01 · Style Guide` (`SG-1`..`SG-5`)
     - `66:100` — `02 · User Flow & Sitemap` (`UF-1`, `UF-2`)
     - `66:103` — `03 · Lo-fi Wireframes` (`LF-01`..`LF-10`)
     - `66:114` — `04 · Hi-fi Prototype · Desktop 1440` (`HF-01`..`HF-10`)
  3. `80:72` — `MAIN DESIGN` *(active design page)*:
     - `80:85` — `SYLE GUIDE` **(COMPLETE ✅)**:
       - `81:305` `SG-1 · Logo concept` (3-layer pixel "G" sprite-stacking mark + wordmark variants)
       - `82:112` `SG-2 · Color` (21 tokens, 60-30-10 rule, WCAG 2.1 AA audit)
       - `82:303` `SG-3 · Typography` (`Pixelify Sans` + `Inter`, 11 styles)
       - `83:112` `SG-4 · Components` (Button, Badge, Input, Checkbox, Segmented, Quantity stepper, Option tile, Alert, Fact chip)
       - `81:72` `SG-5 · Iconography` (38 custom 24px pixel icons on 12×12 grid)
     - `80:86` — `02 · Hi-fi Screens Desktop 1440` **(EMPTY — ready to design)**

---

## 4. Planned 10-Screen Architecture (Desktop 1440)
Matches `MAIN PROJECT` (`66:103` & `66:114`) and `GROUP_PROJECT_HCI.docx` scope:
1. `01 · Home` — Hero ("From player to creator."), quick facts, workshop highlights, pricing overview, CTA to book
2. `02 · Programme Details` — Full 2-day curriculum, outcomes, inclusions, venue (IsianPadu Studio, FSKTM), SDG mapping, PIC contact, FAQ/policy
3. `03 · Choose Session` — Available Mon–Tue dates, seat capacity indicators (`Seats available` / `Few seats` / `Full`)
4. `04 · Participants & Category` — Individual vs. School Group segmented toggle, category selector (School RM49 / Local RM99 / International USD39), quantity stepper, clear eligibility & per-participant pricing rules
5. `05 · Registration Details` — Participant / Teacher-in-charge contact form (accessible top labels, inline validation, error states)
6. `06 · Review Booking` — Order summary (session, category, quantity, total, cancellation/refund policy checkbox)
7. `07 · Payment` — Simulated payment method selection (FPX / Online Banking, Card, E-Wallet / QR via Option tiles)
8. `08 · Payment Status` — Simulated Processing / Success / Failed states (recovery path on failure)
9. `09 · Booking Confirmation` — E-ticket (`curb/cream` accent), booking code, QR check-in, download/calendar actions
10. `10 · Organiser Dashboard (Optional)` — Session capacity & participant/school booking management view

---

## 5. Coursework Milestones & Key Rules
*(Source: `docs/GUIDE_BOOK_HCI.md` & `DANISH NOTES`)*
- **Task 1 (Proposal + Slides):** Oct 19, 2026
- **Task 2 (Requirements Gathering — Interview, Affinity/Empathy Map, Persona, Task Analysis):** Nov 20, 2026
- **Task 3 (Assignment 2 — UCD & Prototyping: Style Guide + Hi-Fi UI):** Dec 4, 2026
- **Task 4 (User Testing — Peer Heuristic Eval + SUS on 12–15 non-team testers + Before/After Refinement):** Dec 18, 2026
- **Final Deliverables (20-page IEEE Report + Figma Prototype + 5–7 min Pitch Video `.mp4`):** Dec 28, 2026
- **Important Policy:** AI-generated UI elements must stay under 30% of the self-designed UI; keep clear UCD rationale for every design decision.
