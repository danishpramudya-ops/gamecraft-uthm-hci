# Cara Memasukkan User Flow & 10 Layar Hi-Fi ke Figma (`MAIN DESIGN`)

Ada **2 cara gratis** (tidak perlu upgrade Figma MCP Starter Plan):

## Cara 1 — Langsung di Figma Web / Chrome (10 Detik, Tanpa Install)
Cocok jika kamu membuka Figma di browser (`figma.com/design/...`):
1. Buka tab Chrome Figma di file **`HCI-PROJECT` → page `MAIN DESIGN`**.
2. Buka Windows File Explorer di folder **`figma-exports/`**:
   - **User Flow & Sitemap:** `UF-1-User-Flow.svg` (`2600×1200`) & `UF-2-Sitemap.svg` (`1800×1200`)
   - **10 Layar Hi-Fi Desktop 1440:** `HF-01-Home.svg` s/d `HF-10-Organiser-Dashboard.svg`
3. **Drag & drop** file `.svg` langsung ke kanvas `MAIN DESIGN` (taruh `HF-01`–`HF-10` di dalam section `02 · Hi-fi Screens Desktop 1440`, dan `UF-1`/`UF-2` di bawahnya atau di section baru `03 · User Flow & Sitemap`).
4. Figma otomatis mengubah setiap kotak, panah, warna, dan teks menjadi **layer vektor & teks Figma asli yang bisa diedit**!

## Cara 2 — Native Figma Plugin di Figma Desktop (Auto-Instance Component + Prototype Link)
Cocok jika kamu membuka file di aplikasi **Figma Desktop**:
1. Di Figma Desktop, pilih **`Plugins` → `Development` → `Import plugin from manifest...`**.
2. Pilih `figma-plugin/manifest.json`.
3. Jalankan **`GameCraft — Build 10 Hi-Fi Screens from Style Guide`**.
4. Plugin otomatis membangun **10 layar `HF-01`–`HF-10`** (memakai komponen & variabel asli `SYLE GUIDE` kamu + transisi Prototype `ON_CLICK`) **DAN** section **`03 · User Flow & Sitemap` (`UF-1` & `UF-2`)** langsung di halaman `MAIN DESIGN`!
