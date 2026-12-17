import os
import json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
uf1 = open(os.path.join(ROOT, "figma-exports", "UF-1-User-Flow.svg"), encoding="utf-8").read()
uf2 = open(os.path.join(ROOT, "figma-exports", "UF-2-Sitemap.svg"), encoding="utf-8").read()
code_path = os.path.join(ROOT, "figma-plugin", "code.js")
code = open(code_path, encoding="utf-8").read()

placeholder = "  // __UF_SECTION_PLACEHOLDER__"
if placeholder in code:
    uf_block = (
        "  // 7. Build Section '03 · User Flow & Sitemap' (UF-1 & UF-2) directly below Hi-Fi Screens\n"
        "  let ufSection = page.children.find(n => n.type === 'SECTION' && n.name.includes('User Flow'));\n"
        "  if (!ufSection) {\n"
        "    ufSection = figma.createSection();\n"
        "    ufSection.name = '03 · User Flow & Sitemap';\n"
        "    page.appendChild(ufSection);\n"
        "  }\n"
        "  for (const ch of [...ufSection.children]) {\n"
        "    if (/^UF-[12]/.test(ch.name)) ch.remove();\n"
        "  }\n"
        "  ufSection.x = 0;\n"
        "  ufSection.y = targetSection.y + targetSection.height + 240;\n\n"
        f"  const uf1Node = figma.createNodeFromSvg({json.dumps(uf1)});\n"
        "  uf1Node.name = 'UF-1 · User Flow';\n"
        "  uf1Node.x = 120;\n"
        "  uf1Node.y = 180;\n"
        "  ufSection.appendChild(uf1Node);\n\n"
        f"  const uf2Node = figma.createNodeFromSvg({json.dumps(uf2)});\n"
        "  uf2Node.name = 'UF-2 · Sitemap';\n"
        "  uf2Node.x = 2840;\n"
        "  uf2Node.y = 180;\n"
        "  ufSection.appendChild(uf2Node);\n\n"
        "  ufSection.resizeWithoutConstraints(4760, 1520);"
    )
    code = code.replace(placeholder, uf_block)
    with open(code_path, "w", encoding="utf-8") as f:
        f.write(code)
    print(f"Embedded UF-1 & UF-2 cleanly into figma-plugin/code.js ({len(code)} bytes)")
else:
    print("Placeholder not found")
