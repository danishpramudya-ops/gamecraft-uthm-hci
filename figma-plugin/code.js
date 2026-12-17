// GameCraft — EduTourism @ UTHM | Native Figma Plugin (100% 1:1 Complete Edition)
// Builds ALL 10 Core Desktop 1440 Hi-Fi Screens (HF-01 .. HF-10)
// + 4 Dedicated State/Variant Proof Screens (HF-04B Individual, HF-05B Individual Form,
//   HF-07B Card & DuitNow QR Payment, HF-08B Processing State)
// + Section "03 · User Flow & Sitemap" (UF-1 & UF-2)
// directly on Page "MAIN DESIGN" (80:72), reusing your exact SYLE GUIDE
// Component Instances, Color Variables, Text Styles, Effect Styles, and 38 Pixel Icons.

const HEX = {
  'ink/950':     '#0F1114',
  'ink/900':     '#1A1A23',
  'umber/900':   '#27221F',
  'umber/800':   '#2E281E',
  'umber/700':   '#3E3937',
  'asphalt/700': '#393838',
  'asphalt/600': '#413E3B',
  'steel/400':   '#627498',
  'cobalt/950':  '#050A3C',
  'cobalt/800':  '#0A2769',
  'cobalt/600':  '#114AA7',
  'cobalt/500':  '#2665CB',
  'cobalt/300':  '#81A1D7',
  'cobalt/100':  '#B8C2D9',
  'grass/700':   '#336F1F',
  'grass/500':   '#509630',
  'grass/300':   '#93BB7D',
  'curb/red':    '#B33F2E',
  'curb/cream':  '#E3DAC4',
  'gold/400':    '#E6D071',
  'base/white':  '#FFFFFF',
  // Subtle semantic surface tints matching styles.css
  'tint/info':    '#0A1433',
  'tint/success': '#10240E',
  'tint/error':   '#2B1311',
  'tint/sel':     '#212026',
  'tint/stub':    '#D8CEB4',
  'tint/scene':   '#161822'
};

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255
  };
}

async function run() {
  // 1. Locate & activate MAIN DESIGN page (80:72)
  let page = await figma.getNodeByIdAsync('80:72');
  if (!page || page.type !== 'PAGE') {
    page = figma.root.children.find(p => p.name.toUpperCase().includes('MAIN DESIGN')) || figma.currentPage;
  }
  await figma.setCurrentPageAsync(page);

  // 2. Discover and load exact fonts available in Figma
  const availableFonts = await figma.listAvailableFontsAsync();
  const findStyle = (family, preferred) => {
    const famFonts = availableFonts.filter(f => f.fontName.family === family);
    for (const p of preferred) {
      const hit = famFonts.find(f => f.fontName.style.toLowerCase() === p.toLowerCase());
      if (hit) return hit.fontName;
    }
    if (famFonts.length > 0) return famFonts[0].fontName;
    return { family: 'Inter', style: 'Regular' };
  };

  const FONTS = {
    pixelBold:     findStyle('Pixelify Sans', ['Bold', 'SemiBold', 'Semi Bold', 'Medium', 'Regular']),
    pixelSemiBold: findStyle('Pixelify Sans', ['SemiBold', 'Semi Bold', 'Bold', 'Medium', 'Regular']),
    pixelMedium:   findStyle('Pixelify Sans', ['Medium', 'Regular', 'SemiBold', 'Bold']),
    interReg:      findStyle('Inter', ['Regular']),
    interMed:      findStyle('Inter', ['Medium', 'Regular']),
    interSemi:     findStyle('Inter', ['Semi Bold', 'SemiBold', 'Bold', 'Medium']),
    interBold:     findStyle('Inter', ['Bold', 'Semi Bold', 'SemiBold'])
  };

  const uniqueFonts = [];
  const seenFont = new Set();
  for (const fn of Object.values(FONTS)) {
    const k = fn.family + '::' + fn.style;
    if (!seenFont.has(k)) {
      seenFont.add(k);
      uniqueFonts.push(fn);
    }
  }
  await Promise.all(uniqueFonts.map(f => figma.loadFontAsync(f)));

  // 3. Discover local Color Variables, Text Styles, Effect Styles, and SYLE GUIDE Components
  const localVars = await figma.variables.getLocalVariablesAsync('COLOR');
  const varMap = new Map();
  for (const v of localVars) {
    varMap.set(v.name.toLowerCase(), v);
    const clean = v.name.replace(/^--gc-/, '').replace(/-/g, '/').toLowerCase();
    varMap.set(clean, v);
  }

  const getColorVar = (token) => {
    const t = token.toLowerCase();
    if (varMap.has(t)) return varMap.get(t);
    for (const [k, v] of varMap.entries()) {
      if (k.endsWith(t)) return v;
    }
    return null;
  };

  const paint = (token, opacity) => {
    const base = { type: 'SOLID', color: hexToRgb(HEX[token] || '#FFFFFF') };
    if (typeof opacity === 'number') base.opacity = opacity;
    const v = getColorVar(token);
    if (v) {
      try { return figma.variables.setBoundVariableForPaint(base, 'color', v); } catch (e) { return base; }
    }
    return base;
  };

  const localTextStyles = await figma.getLocalTextStylesAsync();
  const textStyleMap = new Map();
  for (const s of localTextStyles) textStyleMap.set(s.name, s);

  const localEffectStyles = await figma.getLocalEffectStylesAsync();
  const effectStyleMap = new Map();
  for (const s of localEffectStyles) effectStyleMap.set(s.name, s);

  const allComponents = page.findAllWithCriteria({ types: ['COMPONENT'] });
  const compById = new Map();
  const compByKey = new Map();
  for (const c of allComponents) {
    compById.set(c.id, c);
    const parentName = c.parent && c.parent.type === 'COMPONENT_SET' ? c.parent.name : '';
    const composite = parentName ? `${parentName}::${c.name}` : c.name;
    compByKey.set(composite.toLowerCase(), c);
    compByKey.set(c.name.toLowerCase(), c);
  }

  function findComp(id, fallbackName) {
    if (id && compById.has(id)) return compById.get(id);
    if (fallbackName) {
      const k = fallbackName.toLowerCase();
      if (compByKey.has(k)) return compByKey.get(k);
    }
    return null;
  }

  async function safeLoadNodeFonts(node) {
    if (node.type === 'TEXT') {
      try {
        const segs = node.getStyledTextSegments(['fontName']);
        for (const seg of segs) {
          if (seg.fontName && seg.fontName.family) await figma.loadFontAsync(seg.fontName);
        }
      } catch (e) {
        if (node.fontName && typeof node.fontName === 'object') await figma.loadFontAsync(node.fontName);
      }
    }
  }

  async function overrideInstanceTexts(inst, textList) {
    const texts = inst.findAllWithCriteria({ types: ['TEXT'] });
    for (let i = 0; i < Math.min(texts.length, textList.length); i++) {
      if (textList[i] !== null && textList[i] !== undefined) {
        await safeLoadNodeFonts(texts[i]);
        texts[i].characters = String(textList[i]);
      }
    }
  }

  // 4. Auto-Layout & Design System Helpers
  function al(dir, opts) {
    const f = figma.createFrame();
    const isH = dir === 'H';
    if (opts && opts.w) {
      f.resize(opts.w, opts.h || 100);
    }
    f.layoutMode = isH ? 'HORIZONTAL' : 'VERTICAL';
    if (opts && opts.w) {
      if (isH) {
        f.primaryAxisSizingMode = 'FIXED';
        f.counterAxisSizingMode = opts.h ? 'FIXED' : 'AUTO';
      } else {
        f.primaryAxisSizingMode = opts.h ? 'FIXED' : 'AUTO';
        f.counterAxisSizingMode = 'FIXED';
      }
    } else {
      f.primaryAxisSizingMode = 'AUTO';
      f.counterAxisSizingMode = 'AUTO';
    }
    f.fills = [];
    if (opts) {
      if (opts.name) f.name = opts.name;
      if (opts.gap !== undefined) f.itemSpacing = opts.gap;
      if (opts.pad !== undefined) {
        f.paddingTop = opts.pad; f.paddingRight = opts.pad;
        f.paddingBottom = opts.pad; f.paddingLeft = opts.pad;
      }
      if (opts.px !== undefined) { f.paddingLeft = opts.px; f.paddingRight = opts.px; }
      if (opts.py !== undefined) { f.paddingTop = opts.py; f.paddingBottom = opts.py; }
      if (opts.fill) f.fills = [paint(opts.fill, opts.fillOpacity)];
      if (opts.stroke) {
        f.strokes = [paint(opts.stroke)];
        f.strokeWeight = opts.strokeWeight || 2;
        f.strokeAlign = 'INSIDE';
      }
      if (opts.align) f.counterAxisAlignItems = opts.align;
      if (opts.justify) f.primaryAxisAlignItems = opts.justify;
      if (opts.clip) f.clipsContent = true;
    }
    return f;
  }

  function addFill(parent, child) {
    parent.appendChild(child);
    try { child.layoutSizingHorizontal = 'FILL'; } catch (e) {}
    return child;
  }

  async function applyEffect(node, styleName) {
    const st = effectStyleMap.get(styleName);
    if (st) {
      try { await node.setEffectStyleIdAsync(st.id); } catch (e) {}
    }
  }

  const TEXT_FALLBACKS = {
    'GameCraft/Display/XL':    { font: FONTS.pixelBold,     size: 64, lh: 72 },
    'GameCraft/Display/L':     { font: FONTS.pixelBold,     size: 48, lh: 56 },
    'GameCraft/Heading/H1':    { font: FONTS.pixelSemiBold, size: 40, lh: 48 },
    'GameCraft/Heading/H2':    { font: FONTS.pixelSemiBold, size: 32, lh: 40 },
    'GameCraft/Heading/H3':    { font: FONTS.pixelMedium,   size: 24, lh: 32 },
    'GameCraft/Label/Pixel':   { font: FONTS.pixelMedium,   size: 16, lh: 24 },
    'GameCraft/Body/L':        { font: FONTS.interReg,      size: 18, lh: 28 },
    'GameCraft/Body/M':        { font: FONTS.interReg,      size: 16, lh: 24 },
    'GameCraft/Body/M Strong': { font: FONTS.interSemi,     size: 16, lh: 24 },
    'GameCraft/Button':        { font: FONTS.interSemi,     size: 16, lh: 24 },
    'GameCraft/Caption':       { font: FONTS.interMed,      size: 14, lh: 20 }
  };

  async function txt(content, styleName, colorToken, opts) {
    const t = figma.createText();
    const spec = TEXT_FALLBACKS[styleName] || TEXT_FALLBACKS['GameCraft/Body/M'];
    t.fontName = spec.font;
    t.fontSize = spec.size;
    t.lineHeight = { unit: 'PIXELS', value: spec.lh };
    t.characters = String(content);
    const st = textStyleMap.get(styleName);
    if (st) {
      try { await t.setTextStyleIdAsync(st.id); } catch (e) {}
    }
    t.fills = [paint(colorToken || 'base/white')];
    if (opts && opts.width) {
      t.resize(opts.width, spec.lh);
      t.textAutoResize = 'HEIGHT';
    }
    if (opts && opts.align) t.textAlignHorizontal = opts.align;
    return t;
  }

  // SG-4 Component Instantiators
  async function mkLogo(compact) {
    const comp = compact ? findComp('81:293', 'Logo::Type=Compact') : findComp('81:279', 'Logo::Type=Full');
    if (comp) return comp.createInstance();
    const box = al('H', { name: 'Logo', gap: 10, align: 'CENTER' });
    box.appendChild(await txt('GameCraft · UTHM', 'GameCraft/Heading/H3', 'gold/400'));
    return box;
  }

  async function mkLogoMark() {
    const comp = findComp('81:278', 'Logo Mark');
    if (comp) return comp.createInstance();
    const r = figma.createRectangle();
    r.resize(40, 40);
    r.fills = [paint('cobalt/500')];
    return r;
  }

  async function mkIcon(name) {
    const comp = findComp(null, 'Icon/' + name);
    if (comp) return comp.createInstance();
    const box = figma.createRectangle();
    box.resize(20, 20);
    box.fills = [paint('gold/400')];
    box.name = 'Icon/' + name;
    return box;
  }

  async function mkButton(label, styleType, stateType) {
    const st = stateType || 'Default';
    const idMap = {
      'Primary::Default':   '83:117',
      'Primary::Disabled':  '83:129',
      'Secondary::Default': '83:133',
      'Ghost::Default':     '83:149'
    };
    const comp = findComp(idMap[`${styleType}::${st}`], `Button::Style=${styleType}, State=${st}`);
    if (comp) {
      const inst = comp.createInstance();
      await overrideInstanceTexts(inst, [label]);
      return inst;
    }
    const bg = styleType === 'Primary' ? 'cobalt/500' : (styleType === 'Secondary' ? 'gold/400' : 'ink/900');
    const fg = styleType === 'Secondary' ? 'ink/950' : 'base/white';
    const btn = al('H', { name: 'Button/' + label, px: 22, py: 12, fill: bg, stroke: styleType === 'Ghost' ? 'asphalt/600' : 'ink/950', align: 'CENTER', justify: 'CENTER' });
    btn.appendChild(await txt(label, 'GameCraft/Button', fg));
    if (styleType === 'Primary') await applyEffect(btn, 'GameCraft/Pixel/Raised Blue');
    if (styleType === 'Secondary') await applyEffect(btn, 'GameCraft/Pixel/Raised Gold');
    return btn;
  }

  async function mkBadge(label, tone) {
    const idMap = { Gold: '83:169', Blue: '83:171', Green: '83:173', Red: '83:175', Neutral: '83:177', Outline: '83:179' };
    const comp = findComp(idMap[tone], `Badge::Tone=${tone}`);
    if (comp) {
      const inst = comp.createInstance();
      await overrideInstanceTexts(inst, [label]);
      return inst;
    }
    const bgMap = { Gold: 'gold/400', Blue: 'cobalt/500', Green: 'grass/700', Red: 'curb/red', Neutral: 'asphalt/700', Outline: 'ink/950' };
    const fg = tone === 'Gold' ? 'ink/950' : (tone === 'Outline' ? 'gold/400' : 'base/white');
    const b = al('H', { name: 'Badge/' + label, px: 10, py: 4, fill: bgMap[tone] || 'asphalt/700', stroke: tone === 'Outline' ? 'gold/400' : null, align: 'CENTER' });
    b.appendChild(await txt(label, 'GameCraft/Label/Pixel', fg));
    return b;
  }

  async function mkFactChip(label, iconName) {
    const comp = findComp('83:290', 'Fact chip');
    if (comp && !iconName) {
      const inst = comp.createInstance();
      await overrideInstanceTexts(inst, [label]);
      return inst;
    }
    const c = al('H', { name: 'Fact chip/' + label, px: 14, py: 10, gap: 10, fill: 'ink/900', stroke: 'asphalt/600', align: 'CENTER' });
    if (iconName) c.appendChild(await mkIcon(iconName));
    c.appendChild(await txt(label, 'GameCraft/Caption', 'base/white'));
    return c;
  }

  async function mkInput(label, value, helper, stateType) {
    const st = stateType || 'Default';
    const wrap = al('V', { name: 'Input/' + label, gap: 6 });
    wrap.appendChild(await txt(label, 'GameCraft/Body/M Strong', 'base/white'));
    const border = st === 'Focus' ? 'gold/400' : (st === 'Error' ? 'curb/red' : 'asphalt/600');
    const box = addFill(wrap, al('H', { px: 14, py: 12, fill: st === 'Error' ? 'tint/error' : 'ink/950', stroke: border, align: 'CENTER', justify: 'SPACE_BETWEEN' }));
    box.appendChild(await txt(value || 'Enter value...', 'GameCraft/Body/M', value ? 'base/white' : 'steel/400'));
    if (st === 'Select') box.appendChild(await mkIcon('chevron-down'));
    if (helper) {
      const hRow = al('H', { gap: 6, align: 'CENTER' });
      if (st === 'Error') hRow.appendChild(await mkIcon('alert'));
      hRow.appendChild(await txt(helper, 'GameCraft/Caption', st === 'Error' ? 'curb/cream' : 'cobalt/100'));
      wrap.appendChild(hRow);
    }
    return wrap;
  }

  async function mkRichTile(opts) {
    // Rich Option Tile matching index.html 1:1 (radio + icon box + title + badge/price + subtitle)
    const sel = !!opts.selected;
    const dis = !!opts.disabled;
    const tile = al('H', {
      name: 'Tile/' + opts.title,
      px: 20, py: 18, gap: 16,
      fill: sel ? 'tint/sel' : 'ink/900',
      stroke: sel ? 'gold/400' : 'asphalt/600',
      align: 'CENTER'
    });
    if (dis) tile.opacity = 0.58;
    if (sel) await applyEffect(tile, 'GameCraft/Shadow/Hard Gold');

    const radio = al('H', { w: 24, h: 24, fill: sel ? 'gold/400' : 'ink/950', stroke: sel ? 'gold/400' : 'asphalt/600', align: 'CENTER', justify: 'CENTER' });
    if (sel) radio.appendChild(await txt('✓', 'GameCraft/Body/M Strong', 'ink/950'));
    tile.appendChild(radio);

    const icBox = al('H', { w: 44, h: 44, fill: 'ink/950', stroke: sel ? 'gold/400' : 'asphalt/600', align: 'CENTER', justify: 'CENTER' });
    icBox.appendChild(await mkIcon(opts.icon || 'calendar'));
    tile.appendChild(icBox);

    const col = addFill(tile, al('V', { gap: 6 }));
    const top = addFill(col, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER', gap: 12 }));
    const titleGroup = al('H', { gap: 10, align: 'CENTER' });
    titleGroup.appendChild(await txt(opts.title, 'GameCraft/Body/M Strong', 'base/white'));
    if (opts.inlineBadge) titleGroup.appendChild(await mkBadge(opts.inlineBadge[0], opts.inlineBadge[1]));
    top.appendChild(titleGroup);
    if (opts.rightBadge) top.appendChild(await mkBadge(opts.rightBadge[0], opts.rightBadge[1]));
    if (opts.rightPrice) top.appendChild(await txt(opts.rightPrice, 'GameCraft/Heading/H3', 'gold/400'));

    addFill(col, await txt(opts.subtitle, 'GameCraft/Caption', 'cobalt/100', { width: 680 }));
    return tile;
  }

  async function mkAlert(title, body, tone) {
    const bgMap = { Info: 'tint/info', Success: 'tint/success', Error: 'tint/error' };
    const stMap = { Info: 'cobalt/500', Success: 'grass/500', Error: 'curb/red' };
    const icMap = { Info: 'info', Success: 'check', Error: 'alert' };
    const box = al('H', { name: 'Alert/' + tone, px: 20, py: 16, gap: 14, fill: bgMap[tone] || 'tint/info', stroke: stMap[tone] || 'cobalt/500', align: 'MIN' });
    box.appendChild(await mkIcon(icMap[tone] || 'info'));
    const col = addFill(box, al('V', { gap: 4 }));
    col.appendChild(await txt(title, 'GameCraft/Body/M Strong', 'base/white'));
    addFill(col, await txt(body, 'GameCraft/Caption', tone === 'Info' ? 'cobalt/100' : 'curb/cream', { width: 720 }));
    return box;
  }

  async function mkCheckbox(checked) {
    const comp = findComp(checked ? '83:216' : '83:215', `Checkbox::Checked=${checked ? 'Yes' : 'No'}`);
    if (comp) return comp.createInstance();
    const box = al('H', { w: 28, h: 28, fill: checked ? 'cobalt/500' : 'ink/950', stroke: checked ? 'cobalt/300' : 'asphalt/600', align: 'CENTER', justify: 'CENTER' });
    if (checked) box.appendChild(await txt('✓', 'GameCraft/Body/M Strong', 'base/white'));
    return box;
  }

  async function mkSegmented(leftLabel, rightLabel, rightSelected) {
    if (leftLabel === 'Individual' && rightLabel === 'School / Group') {
      const comp = findComp(rightSelected ? '83:229' : '83:220', `Segmented::Selected=${rightSelected ? 'Right' : 'Left'}`);
      if (comp) return comp.createInstance();
    }
    const wrap = al('H', { name: 'Segmented', pad: 4, gap: 4, fill: 'ink/950', stroke: 'asphalt/600' });
    const l = al('H', { px: 20, py: 10, gap: 8, fill: rightSelected ? 'ink/950' : 'gold/400', align: 'CENTER' });
    l.appendChild(await txt(leftLabel, 'GameCraft/Button', rightSelected ? 'cobalt/100' : 'ink/950'));
    const r = al('H', { px: 20, py: 10, gap: 8, fill: rightSelected ? 'gold/400' : 'ink/950', align: 'CENTER' });
    r.appendChild(await txt(rightLabel, 'GameCraft/Button', rightSelected ? 'ink/950' : 'cobalt/100'));
    wrap.appendChild(l);
    wrap.appendChild(r);
    return wrap;
  }

  async function mkQtyStepper(val) {
    const comp = findComp('83:239', 'Quantity stepper');
    if (comp) {
      const inst = comp.createInstance();
      await overrideInstanceTexts(inst, [String(val)]);
      return inst;
    }
    const q = al('H', { name: 'Quantity stepper', gap: 16, px: 16, py: 10, fill: 'ink/950', stroke: 'asphalt/600', align: 'CENTER' });
    q.appendChild(await txt(`-   ${val}   +`, 'GameCraft/Heading/H3', 'gold/400'));
    return q;
  }

  function mkPixelQR(size) {
    // Exact 13x13 crisp pixel QR matrix matching index.html!
    const cells = [
      '1111101011111', '1000100110001', '1010101010101', '1000101110001',
      '1111101011111', '0000001100000', '1011010110110', '0100111001001',
      '1111100111010', '1000101000101', '1010101110111', '1000100101001',
      '1111101011101'
    ];
    let rects = '';
    for (let r = 0; r < cells.length; r++) {
      for (let c = 0; c < cells[r].length; c++) {
        if (cells[r][c] === '1') rects += `<rect x="${c + 1}" y="${r + 1}" width="1" height="1"/>`;
      }
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 15 15" fill="#0F1114">${rects}</svg>`;
    const node = figma.createNodeFromSvg(svg);
    node.name = 'Check-in Pixel QR';
    node.resize(size, size);
    return node;
  }

  function mkProgressBar(width, pct, fillToken) {
    const track = figma.createFrame();
    track.name = 'Pixel Progress Bar';
    track.resize(width, 18);
    track.fills = [paint('ink/950')];
    track.strokes = [paint('asphalt/600')];
    track.strokeWeight = 2;
    const bar = figma.createRectangle();
    bar.x = 3; bar.y = 3;
    bar.resize(Math.max(8, Math.round((width - 6) * pct / 100)), 12);
    bar.fills = [paint(fillToken || 'cobalt/500')];
    track.appendChild(bar);
    return track;
  }

  const navLinksRegistry = []; // { node, targetKey }

  async function createScreenFrame(name, x, y) {
    const f = al('V', { name, w: 1440, fill: 'ink/950', gap: 0, clip: true });
    f.x = x;
    f.y = y;
    return f;
  }

  // Exact 5-Link Top Navbar matching index.html
  async function addNavbar(screen, activeKey) {
    const nav = addFill(screen, al('H', { name: 'Navbar', w: 1440, px: 80, py: 16, fill: 'ink/950', stroke: 'asphalt/600', align: 'CENTER', justify: 'SPACE_BETWEEN' }));
    nav.strokeTopWeight = 0; nav.strokeLeftWeight = 0; nav.strokeRightWeight = 0; nav.strokeBottomWeight = 2;

    const logo = await mkLogo(false);
    nav.appendChild(logo);
    navLinksRegistry.push({ node: logo, targetKey: 'hf01' });

    const links = al('H', { name: 'Nav Links', gap: 12, align: 'CENTER' });
    for (const [key, label] of [['hf01', 'Home'], ['hf02', 'Programme'], ['hf03', 'Sessions'], ['hf10', 'Organiser'], ['uf1', 'User Flow']]) {
      const isAct = activeKey === key;
      const pill = al('H', {
        name: 'Nav/' + label,
        px: 14, py: 8,
        fill: isAct ? 'ink/900' : null,
        stroke: isAct ? 'gold/400' : null,
        align: 'CENTER'
      });
      pill.appendChild(await txt(label, 'GameCraft/Body/M Strong', isAct ? 'gold/400' : 'cobalt/100'));
      links.appendChild(pill);
      if (key !== 'uf1') navLinksRegistry.push({ node: pill, targetKey: key });
    }
    nav.appendChild(links);

    const cta = await mkButton('Book a seat', 'Primary', 'Default');
    nav.appendChild(cta);
    navLinksRegistry.push({ node: cta, targetKey: 'hf03' });
  }

  // Exact 3-Column Footer matching index.html
  async function addFooter(screen) {
    const ft = addFill(screen, al('H', { name: 'Footer (3-Column)', w: 1440, px: 80, py: 40, gap: 48, fill: 'ink/900', stroke: 'asphalt/600', align: 'MIN', justify: 'SPACE_BETWEEN' }));
    ft.strokeBottomWeight = 0; ft.strokeLeftWeight = 0; ft.strokeRightWeight = 0; ft.strokeTopWeight = 2;

    const c1 = al('V', { w: 460, gap: 12 });
    c1.appendChild(await mkLogo(true));
    c1.appendChild(await txt('A two-day, hands-on Unity development workshop by Universiti Tun Hussein Onn Malaysia (UTHM) EduTourism. Transition from player to creator at IsianPadu Studio, FSKTM.', 'GameCraft/Caption', 'cobalt/100', { width: 440 }));
    const sdg = al('H', { gap: 8 });
    sdg.appendChild(await mkBadge('SDG 11', 'Neutral'));
    sdg.appendChild(await mkBadge('SDG 12', 'Neutral'));
    sdg.appendChild(await mkBadge('SDG 13', 'Green'));
    sdg.appendChild(await mkBadge('SDG 15', 'Green'));
    c1.appendChild(sdg);
    ft.appendChild(c1);

    const c2 = al('V', { w: 280, gap: 8 });
    c2.appendChild(await txt('QUICK NAVIGATION', 'GameCraft/Label/Pixel', 'gold/400'));
    for (const [k, l] of [['hf01', 'HF-01 · Home'], ['hf02', 'HF-02 · Programme Details'], ['hf03', 'HF-03 · Choose Session'], ['hf10', 'HF-10 · Organiser Dashboard']]) {
      const linkTxt = await txt(l, 'GameCraft/Caption', 'cobalt/100');
      c2.appendChild(linkTxt);
      navLinksRegistry.push({ node: linkTxt, targetKey: k });
    }
    c2.appendChild(await txt('UF-1 & UF-2 · User Flow & Sitemap →', 'GameCraft/Caption', 'gold/400'));
    ft.appendChild(c2);

    const c3 = al('V', { w: 400, gap: 6 });
    c3.appendChild(await txt('PERSON IN CHARGE (FSKTM)', 'GameCraft/Label/Pixel', 'gold/400'));
    c3.appendChild(await txt('Mr. Muhammad Fakri Othman', 'GameCraft/Body/M Strong', 'base/white'));
    c3.appendChild(await txt('IsianPadu Studio, FSKTM, UTHM · Tel: 07-9508974', 'GameCraft/Caption', 'cobalt/100'));
    c3.appendChild(await txt('fakri@uthm.edu.my', 'GameCraft/Caption', 'gold/400'));
    c3.appendChild(await txt('BIC22003 HCI Group Project Prototype · Simulated payment & sample sessions.', 'GameCraft/Caption', 'cobalt/100', { width: 390 }));
    ft.appendChild(c3);
  }

  async function addStepper(container, activeIdx) {
    const row = addFill(container, al('H', { name: 'Booking Stepper', w: 1280, gap: 10 }));
    const steps = [
      { key: 'hf03', num: '01', name: 'Choose Session', sub: 'Dates & seats' },
      { key: 'hf04', num: '02', name: 'Participants', sub: 'Category & qty' },
      { key: 'hf05', num: '03', name: 'Details', sub: 'Contact form' },
      { key: 'hf06', num: '04', name: 'Review', sub: 'Verify & terms' },
      { key: 'hf07', num: '05', name: 'Payment', sub: 'Simulated checkout' }
    ];
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      const isAct = i === activeIdx;
      const isDone = i < activeIdx;
      const box = addFill(row, al('H', {
        name: `Step ${s.num}`,
        px: 14, py: 12, gap: 10,
        fill: isAct ? 'tint/sel' : 'ink/900',
        stroke: isAct ? 'gold/400' : (isDone ? 'grass/500' : 'asphalt/600'),
        align: 'CENTER'
      }));
      const num = al('H', { w: 28, h: 28, fill: isAct ? 'gold/400' : (isDone ? 'grass/700' : 'asphalt/700'), align: 'CENTER', justify: 'CENTER' });
      num.appendChild(await txt(isDone ? '✓' : s.num, 'GameCraft/Label/Pixel', isAct ? 'ink/950' : 'base/white'));
      box.appendChild(num);
      const tCol = al('V', { gap: 0 });
      tCol.appendChild(await txt(s.name, 'GameCraft/Body/M Strong', isAct ? 'base/white' : 'cobalt/100'));
      tCol.appendChild(await txt(s.sub, 'GameCraft/Caption', 'cobalt/100'));
      box.appendChild(tCol);
      navLinksRegistry.push({ node: box, targetKey: s.key });
    }
  }

  async function buildSummaryCard(opts) {
    const o = Object.assign({
      modeBadge: 'SCHOOL GROUP',
      session: 'Mon 18 – Tue 19 Jan 2027',
      category: 'School Student (RM49)',
      seats: '5 seats (14 left)',
      qtyNote: 'Per participant × 5',
      total: 'RM245',
      ctaLabel: 'Continue',
      ctaStyle: 'Primary',
      ctaTarget: null
    }, opts);

    const card = al('V', { name: 'Booking Summary', w: 390, pad: 24, gap: 12, fill: 'ink/900', stroke: 'asphalt/600' });
    await applyEffect(card, 'GameCraft/Pixel/Raised Surface');

    const head = addFill(card, al('H', { w: 342, justify: 'SPACE_BETWEEN', align: 'CENTER' }));
    head.appendChild(await txt('BOOKING SUMMARY', 'GameCraft/Label/Pixel', 'gold/400'));
    head.appendChild(await mkBadge(o.modeBadge, 'Outline'));

    for (const [k, v] of [
      ['Workshop', 'GameCraft · Unity 2-Day'],
      ['Session', o.session],
      ['Venue', 'IsianPadu Studio, FSKTM'],
      ['Category', o.category],
      ['Participants', o.seats],
      ['Lab, Assets & Cert', 'Included']
    ]) {
      const r = addFill(card, al('H', { w: 342, justify: 'SPACE_BETWEEN', py: 5, stroke: 'asphalt/600' }));
      r.strokeTopWeight = 0; r.strokeLeftWeight = 0; r.strokeRightWeight = 0; r.strokeBottomWeight = 1;
      r.appendChild(await txt(k, 'GameCraft/Caption', 'cobalt/100'));
      r.appendChild(await txt(v, 'GameCraft/Caption', k.startsWith('Lab') ? 'grass/300' : 'base/white'));
    }

    const totalRow = addFill(card, al('H', { w: 342, justify: 'SPACE_BETWEEN', align: 'CENTER', py: 12, stroke: 'gold/400' }));
    totalRow.strokeBottomWeight = 0; totalRow.strokeLeftWeight = 0; totalRow.strokeRightWeight = 0; totalRow.strokeTopWeight = 2;
    const tL = al('V', { gap: 2 });
    tL.appendChild(await txt('Estimated Total', 'GameCraft/Caption', 'cobalt/100'));
    tL.appendChild(await txt(o.qtyNote, 'GameCraft/Caption', 'cobalt/100'));
    totalRow.appendChild(tL);
    totalRow.appendChild(await txt(o.total, 'GameCraft/Heading/H2', 'gold/400'));

    const btn = await mkButton(o.ctaLabel, o.ctaStyle, 'Default');
    card.appendChild(btn);
    if (o.ctaTarget) navLinksRegistry.push({ node: btn, targetKey: o.ctaTarget });

    const lockRow = al('H', { gap: 8, align: 'CENTER' });
    lockRow.appendChild(await mkIcon('lock'));
    lockRow.appendChild(await txt('Free reschedule up to 7 days before session.', 'GameCraft/Caption', 'cobalt/100'));
    card.appendChild(lockRow);
    return card;
  }

  // 5. Locate / prepare Section "02 · Hi-fi Screens Desktop 1440" (80:86)
  let targetSection = await figma.getNodeByIdAsync('80:86');
  if (!targetSection || targetSection.type !== 'SECTION') {
    targetSection = page.children.find(n => n.type === 'SECTION' && n.name.includes('Hi-fi'));
  }
  if (!targetSection) {
    targetSection = figma.createSection();
    targetSection.name = '02 · Hi-fi Screens Desktop 1440';
    targetSection.x = 0;
    targetSection.y = 3600;
    page.appendChild(targetSection);
  }
  for (const ch of [...targetSection.children]) {
    if (/^HF-(0[1-9]|10)/.test(ch.name)) ch.remove();
  }

  const screens = {};
  const COL_X = [120, 1680, 3240, 4800, 6360];
  const ROW1_Y = 200;

  // =========================================================================
  // HF-01 · HOME (100% 1:1 with index.html — all 4 sections + Unity Scene!)
  // =========================================================================
  const hf01 = await createScreenFrame('HF-01 · Home', COL_X[0], ROW1_Y);
  await addNavbar(hf01, 'hf01');

  const hero = addFill(hf01, al('H', { name: 'Section 1 · Hero (Editor Grid)', w: 1440, px: 80, py: 64, gap: 48, fill: 'umber/900', stroke: 'asphalt/600', align: 'CENTER' }));
  hero.strokeLeftWeight = 0; hero.strokeRightWeight = 0;

  const heroLeft = addFill(hero, al('V', { name: 'Hero Copy', gap: 20 }));
  const heroBadges = al('H', { gap: 10 });
  heroBadges.appendChild(await mkBadge('EDUTOURISM @ UTHM', 'Gold'));
  heroBadges.appendChild(await mkBadge('SEATS OPEN · 2027', 'Green'));
  heroLeft.appendChild(heroBadges);

  const heroHeadline = await txt('From player to\ncreator.', 'GameCraft/Display/XL', 'base/white', { width: 620 });
  try { heroHeadline.setRangeFills(15, 23, [paint('gold/400')]); } catch (e) {}
  heroLeft.appendChild(heroHeadline);

  heroLeft.appendChild(await txt('A two-day, hands-on Unity workshop at IsianPadu Studio, FSKTM where beginners build their very first playable game prototype—from coding logic to game environments.', 'GameCraft/Body/L', 'cobalt/100', { width: 580 }));
  const heroCtas = al('H', { gap: 16 });
  const hBtn1 = await mkButton('Book a seat', 'Primary', 'Default');
  const hBtn2 = await mkButton('Explore programme', 'Secondary', 'Default');
  heroCtas.appendChild(hBtn1);
  heroCtas.appendChild(hBtn2);
  navLinksRegistry.push({ node: hBtn1, targetKey: 'hf03' });
  navLinksRegistry.push({ node: hBtn2, targetKey: 'hf02' });
  heroLeft.appendChild(heroCtas);

  const heroFacts = al('H', { gap: 12 });
  heroFacts.appendChild(await mkFactChip('Monday – Tuesday', 'calendar'));
  heroFacts.appendChild(await mkFactChip('9.00 AM – 5.00 PM', 'clock'));
  heroLeft.appendChild(heroFacts);
  heroLeft.appendChild(await mkFactChip('IsianPadu Studio, FSKTM', 'pin'));

  // Hero Right: Unity Editor Window (matching index.html 1:1!)
  const unityCard = al('V', { name: 'Unity Editor Preview', w: 560, fill: 'ink/950', stroke: 'asphalt/600' });
  await applyEffect(unityCard, 'GameCraft/Shadow/Hard Gold');
  hero.appendChild(unityCard);

  const uBar = addFill(unityCard, al('H', { w: 560, px: 16, py: 10, fill: 'ink/900', stroke: 'asphalt/600', justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  uBar.strokeTopWeight = 0; uBar.strokeLeftWeight = 0; uBar.strokeRightWeight = 0;
  const uBarL = al('H', { gap: 8, align: 'CENTER' });
  for (const dc of ['curb/red', 'gold/400', 'grass/500']) {
    const dot = figma.createRectangle(); dot.resize(10, 10); dot.fills = [paint(dc)]; uBarL.appendChild(dot);
  }
  uBarL.appendChild(await txt('GameCraft_Prototype.unity — Scene', 'GameCraft/Caption', 'cobalt/100'));
  uBar.appendChild(uBarL);
  uBar.appendChild(await mkBadge('■ STOP', 'Gold'));

  const uBody = addFill(unityCard, al('H', { w: 560, gap: 0 }));
  const uViewport = addFill(uBody, al('V', { pad: 18, gap: 16, fill: 'tint/scene', justify: 'SPACE_BETWEEN' }));
  const uTop = addFill(uViewport, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  uTop.appendChild(await mkBadge('LEVEL 01 · PLAYABLE', 'Blue'));
  uTop.appendChild(await txt('FPS: 60', 'GameCraft/Caption', 'gold/400'));

  // Scene Canvas Frame with pixel ground, 2 platforms, Logo Mark player, Trophy!
  const sceneCanvas = figma.createFrame();
  sceneCanvas.name = 'Unity 2D Scene';
  sceneCanvas.resize(330, 190);
  sceneCanvas.fills = [];
  const p1 = figma.createRectangle(); p1.resize(84, 14); p1.x = 92; p1.y = 104; p1.fills = [paint('grass/500')]; sceneCanvas.appendChild(p1);
  const p2 = figma.createRectangle(); p2.resize(96, 14); p2.x = 204; p2.y = 58; p2.fills = [paint('grass/500')]; sceneCanvas.appendChild(p2);
  const trIc = await mkIcon('trophy'); trIc.x = 240; trIc.y = 26; sceneCanvas.appendChild(trIc);
  const plMark = await mkLogoMark(); plMark.x = 34; plMark.y = 114; sceneCanvas.appendChild(plMark);
  const gTop = figma.createRectangle(); gTop.resize(330, 10); gTop.x = 0; gTop.y = 154; gTop.fills = [paint('grass/500')]; sceneCanvas.appendChild(gTop);
  const gDirt = figma.createRectangle(); gDirt.resize(330, 26); gDirt.x = 0; gDirt.y = 164; gDirt.fills = [paint('umber/900')]; sceneCanvas.appendChild(gDirt);
  uViewport.appendChild(sceneCanvas);

  const uFoot = addFill(uViewport, al('H', { justify: 'SPACE_BETWEEN' }));
  uFoot.appendChild(await txt('PlayerController.cs', 'GameCraft/Caption', 'cobalt/100'));
  uFoot.appendChild(await txt('Assets / Sprites', 'GameCraft/Caption', 'cobalt/100'));

  const uInsp = al('V', { w: 192, pad: 14, gap: 8, fill: 'ink/900', stroke: 'asphalt/600' });
  uInsp.strokeTopWeight = 0; uInsp.strokeRightWeight = 0; uInsp.strokeBottomWeight = 0;
  uInsp.appendChild(await txt('INSPECTOR', 'GameCraft/Label/Pixel', 'gold/400'));
  for (const [k, v, col] of [['Engine', 'Unity 2026', 'base/white'], ['Duration', '2 Days', 'base/white'], ['School', 'RM49', 'gold/400'], ['Local', 'RM99', 'base/white'], ['Int\'l', 'USD39', 'base/white'], ['Cert', 'Included', 'grass/300']]) {
    const ir = addFill(uInsp, al('H', { px: 8, py: 5, fill: 'ink/950', stroke: 'asphalt/600', strokeWeight: 1, justify: 'SPACE_BETWEEN' }));
    ir.appendChild(await txt(k, 'GameCraft/Caption', 'cobalt/100'));
    ir.appendChild(await txt(v, 'GameCraft/Caption', col));
  }
  uInsp.appendChild(await txt('All campus PCs & Unity Editor access provided.', 'GameCraft/Caption', 'cobalt/100', { width: 162 }));
  uBody.appendChild(uInsp);

  // Section 2: What you'll build
  const sBuild = addFill(hf01, al('V', { name: 'Section 2 · What you will build', w: 1440, px: 80, py: 56, gap: 24 }));
  const sbHead = addFill(sBuild, al('H', { w: 1280, justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const sbHL = al('V', { gap: 4 });
  sbHL.appendChild(await txt('4-STEP WORKSHOP PIPELINE', 'GameCraft/Label/Pixel', 'gold/400'));
  sbHL.appendChild(await txt('What you\'ll build', 'GameCraft/Heading/H2', 'base/white'));
  sbHead.appendChild(sbHL);
  const fullSylBtn = await mkButton('Full 2-day syllabus', 'Ghost', 'Default');
  sbHead.appendChild(fullSylBtn);
  navLinksRegistry.push({ node: fullSylBtn, targetKey: 'hf02' });

  const buildRow = addFill(sBuild, al('H', { w: 1280, gap: 20 }));
  for (const [lv, ic, tTitle, tDesc] of [
    ['LEVEL 01', 'terminal', 'Unity Editor & Learn', 'Navigate the Unity interface, workspace panels, and guided Unity Learn tutorials with campus mentors.'],
    ['LEVEL 02', 'layers',   'Build Game Objects',   'Create, transform, and assemble 2D/3D game worlds using prefabs, colliders, and scene hierarchies.'],
    ['LEVEL 03', 'gamepad',  'Make it move',         'Script your character to drive, jump, and respond to player input with beginner-friendly C# logic.'],
    ['LEVEL 04', 'trophy',   'Assets & Prototype',   'Import curated game assets, polish your playable prototype, and connect game craft to digital tourism.']
  ]) {
    const card = addFill(buildRow, al('V', { pad: 24, gap: 12, fill: 'ink/900', stroke: 'asphalt/600' }));
    await applyEffect(card, 'GameCraft/Pixel/Raised Surface');
    const top = addFill(card, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
    top.appendChild(await mkBadge(lv, 'Neutral'));
    top.appendChild(await mkIcon(ic));
    card.appendChild(await txt(tTitle, 'GameCraft/Heading/H3', 'base/white'));
    addFill(card, await txt(tDesc, 'GameCraft/Body/M', 'cobalt/100', { width: 252 }));
  }

  // Section 3: Pricing Categories (Fixed zero-wrap Display/L!)
  const sPrice = addFill(hf01, al('V', { name: 'Section 3 · Pricing Categories', w: 1440, px: 80, py: 56, gap: 24, fill: 'umber/900', stroke: 'asphalt/600' }));
  sPrice.strokeLeftWeight = 0; sPrice.strokeRightWeight = 0;
  sPrice.appendChild(await txt('CLEAR PER-PARTICIPANT PRICING', 'GameCraft/Label/Pixel', 'gold/400'));
  sPrice.appendChild(await txt('Choose the right participant category', 'GameCraft/Heading/H2', 'base/white'));
  sPrice.appendChild(await txt('Every fee is per participant and includes full campus Unity Editor access, curated game assets, step-by-step training modules, and an official UTHM certificate.', 'GameCraft/Body/M', 'cobalt/100', { width: 760 }));
  const priceRow = addFill(sPrice, al('H', { w: 1280, gap: 24 }));
  for (const [bLabel, bTone, ic, name, price, desc, feat, target] of [
    ['BEST FOR SCHOOLS', 'Gold',    'school', 'School Student',        'RM49',  'Primary or secondary school students (individual or school-coordinated group). Requires school & teacher contact.', true,  'hf03'],
    ['MALAYSIAN',        'Blue',    'user',   'Local Participant',     'RM99',  'Malaysian citizens, university students, and local residents aged 13+. Includes campus lab access & certificate.', false, 'hf04b'],
    ['EDUTOURISM',       'Outline', 'globe',  'International Visitor', 'USD39', 'International EduTourism visitors & exchange students. Includes English guidance, Unity assets & UTHM cert.',       false, 'hf03']
  ]) {
    const c = addFill(priceRow, al('V', { pad: 24, gap: 12, fill: 'ink/900', stroke: feat ? 'gold/400' : 'asphalt/600' }));
    await applyEffect(c, feat ? 'GameCraft/Shadow/Hard Gold' : 'GameCraft/Pixel/Raised Surface');
    const cTop = addFill(c, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
    cTop.appendChild(await mkBadge(bLabel, bTone));
    cTop.appendChild(await mkIcon(ic));
    c.appendChild(await txt(name, 'GameCraft/Heading/H3', 'base/white'));
    const pBlock = al('V', { gap: 2 });
    pBlock.appendChild(await txt(price, 'GameCraft/Display/L', 'gold/400'));
    pBlock.appendChild(await txt('per participant · 2 full days', 'GameCraft/Caption', 'cobalt/100'));
    c.appendChild(pBlock);
    addFill(c, await txt(desc, 'GameCraft/Caption', 'cobalt/100', { width: 350 }));
    for (const inc of ['✓ Full Unity Editor access on campus', '✓ Game assets & step-by-step modules', '✓ Official UTHM Certificate']) {
      c.appendChild(await txt(inc, 'GameCraft/Caption', 'grass/300'));
    }
    const b = await mkButton('Book ' + name, feat ? 'Secondary' : 'Primary', 'Default');
    c.appendChild(b);
    navLinksRegistry.push({ node: b, targetKey: target });
  }

  // Section 4: School Group CTA Banner (was missing before — now 100% 1:1!)
  const sSchool = addFill(hf01, al('V', { name: 'Section 4 · School Group Banner', w: 1440, px: 80, py: 56 }));
  const sBanner = addFill(sSchool, al('H', { w: 1280, pad: 32, gap: 32, fill: 'ink/900', stroke: 'gold/400', justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  await applyEffect(sBanner, 'GameCraft/Shadow/Hard Gold');
  const sbLeft = al('V', { gap: 10 });
  const sbB = al('H', { gap: 10 });
  sbB.appendChild(await mkBadge('FOR TEACHERS & SCHOOLS', 'Gold'));
  sbB.appendChild(await mkBadge('UP TO 30 SEATS / SESSION', 'Green'));
  sbLeft.appendChild(sbB);
  sbLeft.appendChild(await txt('Bringing a school STEM club or class?', 'GameCraft/Heading/H2', 'base/white'));
  sbLeft.appendChild(await txt('Register up to 30 students in a single school group booking at RM49 / student. Receive one consolidated booking confirmation and official UTHM certificates for every student.', 'GameCraft/Body/M', 'cobalt/100', { width: 720 }));
  sBanner.appendChild(sbLeft);
  const schCta = await mkButton('Book for a school group', 'Secondary', 'Default');
  sBanner.appendChild(schCta);
  navLinksRegistry.push({ node: schCta, targetKey: 'hf03' });

  await addFooter(hf01);
  targetSection.appendChild(hf01);
  screens.hf01 = hf01;

  // =========================================================================
  // HF-02 · PROGRAMME DETAILS (Now includes Venue/PIC + SDG + 4-Item FAQ!)
  // =========================================================================
  const hf02 = await createScreenFrame('HF-02 · Programme Details', COL_X[1], ROW1_Y);
  await addNavbar(hf02, 'hf02');

  const pHead = addFill(hf02, al('H', { name: 'Programme Banner', w: 1440, px: 80, py: 48, fill: 'umber/900', stroke: 'asphalt/600', justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  pHead.strokeLeftWeight = 0; pHead.strokeRightWeight = 0;
  const pHeadL = al('V', { gap: 12 });
  pHeadL.appendChild(await mkBadge('PROGRAMME DETAILS · SYLLABUS & POLICY', 'Blue'));
  pHeadL.appendChild(await txt('GameCraft: A Beginner\'s Journey into Unity Development', 'GameCraft/Heading/H1', 'base/white', { width: 880 }));
  pHeadL.appendChild(await txt('Beyond standard tourism, EduTourism @ UTHM embraces digital innovation—guiding participants through the full beginner game development pipeline in two structured days.', 'GameCraft/Body/L', 'cobalt/100', { width: 840 }));
  pHead.appendChild(pHeadL);
  const pCta = await mkButton('Choose a session', 'Primary', 'Default');
  pHead.appendChild(pCta);
  navLinksRegistry.push({ node: pCta, targetKey: 'hf03' });

  const pBody = addFill(hf02, al('V', { name: 'Programme Body', w: 1440, px: 80, py: 48, gap: 28 }));
  const dayHdr = al('V', { gap: 4 });
  dayHdr.appendChild(await txt('TWO-DAY SCHEDULE · MON – TUE · 9.00 AM – 5.00 PM', 'GameCraft/Label/Pixel', 'gold/400'));
  dayHdr.appendChild(await txt('Hands-on workshop itinerary', 'GameCraft/Heading/H2', 'base/white'));
  pBody.appendChild(dayHdr);

  const dayRow = addFill(pBody, al('H', { w: 1280, gap: 24 }));
  for (const [badgeLbl, tone, title, items] of [
    ['DAY 01 · MONDAY', 'Gold', 'Unity Foundations & Game Objects', [
      ['09:00 – 10:30', 'Welcome, EduTourism briefing & Unity Learn intro'],
      ['10:45 – 12:30', 'Exploring Unity Editor, Scene view, Hierarchy & Inspector'],
      ['14:00 – 15:30', 'Creating and manipulating 2D/3D game objects'],
      ['15:45 – 17:00', 'Level blocking & digital tourism world concept']
    ]],
    ['DAY 02 · TUESDAY', 'Blue', 'Character Movement, Assets & Showcase', [
      ['09:00 – 11:00', 'Character movement, physics & control scripts'],
      ['11:15 – 12:30', 'Importing & applying curated game assets'],
      ['14:00 – 15:45', 'Playtesting, debugging & polishing prototype'],
      ['16:00 – 17:00', 'Mini showcase & Certificate of Participation']
    ]]
  ]) {
    const c = addFill(dayRow, al('V', { pad: 24, gap: 12, fill: 'ink/900', stroke: 'asphalt/600' }));
    const dt = addFill(c, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
    dt.appendChild(await mkBadge(badgeLbl, tone));
    dt.appendChild(await txt('9.00 AM – 5.00 PM', 'GameCraft/Caption', 'cobalt/100'));
    c.appendChild(await txt(title, 'GameCraft/Heading/H3', 'base/white'));
    for (const [tm, desc] of items) {
      const sr = addFill(c, al('H', { py: 6, gap: 12, stroke: 'asphalt/600' }));
      sr.strokeTopWeight = 0; sr.strokeLeftWeight = 0; sr.strokeRightWeight = 0; sr.strokeBottomWeight = 1;
      sr.appendChild(await txt(tm, 'GameCraft/Caption', 'base/white'));
      sr.appendChild(await txt(desc, 'GameCraft/Caption', 'cobalt/100'));
    }
  }

  // Outcomes & Included
  const oiRow = addFill(pBody, al('H', { w: 1280, gap: 24 }));
  const outCard = addFill(oiRow, al('V', { pad: 24, gap: 12, fill: 'ink/900', stroke: 'asphalt/600' }));
  outCard.appendChild(await txt('EXPECTED OUTCOMES', 'GameCraft/Label/Pixel', 'gold/400'));
  outCard.appendChild(await txt('What participants achieve', 'GameCraft/Heading/H3', 'base/white'));
  for (const o of ['✓ Understand the full game development pipeline', '✓ Create a simple functional game prototype', '✓ Develop basic problem-solving and coding skills', '✓ Gain insight into digital tourism applications']) {
    outCard.appendChild(await txt(o, 'GameCraft/Body/M', 'base/white'));
  }

  const incCard = addFill(oiRow, al('V', { pad: 24, gap: 12, fill: 'ink/900', stroke: 'asphalt/600' }));
  incCard.appendChild(await txt('WHAT IS INCLUDED', 'GameCraft/Label/Pixel', 'grass/300'));
  incCard.appendChild(await txt('Everything prepared on campus', 'GameCraft/Heading/H3', 'base/white'));
  for (const inc of ['✓ Full access to Unity Editor on campus (IsianPadu Studio)', '✓ All necessary game assets and starter materials', '✓ Structured training modules and step-by-step guides', '✓ Official UTHM Certificate of Participation']) {
    incCard.appendChild(await txt(inc, 'GameCraft/Body/M', 'base/white'));
  }

  // Venue & PIC + SDG Mapping (was missing before — now 100% 1:1!)
  const vsRow = addFill(pBody, al('H', { w: 1280, gap: 24 }));
  const venCard = addFill(vsRow, al('V', { pad: 24, gap: 12, fill: 'ink/900', stroke: 'asphalt/600' }));
  venCard.appendChild(await txt('VENUE & PERSON IN CHARGE', 'GameCraft/Label/Pixel', 'gold/400'));
  venCard.appendChild(await txt('IsianPadu Studio, FSKTM', 'GameCraft/Heading/H3', 'base/white'));
  addFill(venCard, await txt('Faculty of Computer Science and Information Technology (FSKTM), Universiti Tun Hussein Onn Malaysia (UTHM), Parit Raja, Johor.', 'GameCraft/Body/M', 'cobalt/100', { width: 570 }));
  const picRow = al('H', { gap: 10 });
  picRow.appendChild(await mkFactChip('Mr. Muhammad Fakri Othman', 'user'));
  picRow.appendChild(await mkFactChip('07-9508974', 'phone'));
  picRow.appendChild(await mkFactChip('fakri@uthm.edu.my', 'mail'));
  venCard.appendChild(picRow);

  const sdgCard = addFill(vsRow, al('V', { pad: 24, gap: 12, fill: 'ink/900', stroke: 'asphalt/600' }));
  sdgCard.appendChild(await txt('SDG MAPPING · UNESCO-IHP ECOHYDROLOGY', 'GameCraft/Label/Pixel', 'grass/300'));
  sdgCard.appendChild(await txt('Aligned with 4 UN SDGs', 'GameCraft/Heading/H3', 'base/white'));
  const sr1 = al('H', { gap: 10 });
  sr1.appendChild(await mkFactChip('SDG 11 · Sustainable Cities', 'flag'));
  sr1.appendChild(await mkFactChip('SDG 12 · Responsible Production', 'layers'));
  const sr2 = al('H', { gap: 10 });
  sr2.appendChild(await mkFactChip('SDG 13 · Climate Action', 'leaf'));
  sr2.appendChild(await mkFactChip('SDG 15 · Life on Land', 'leaf'));
  sdgCard.appendChild(sr1);
  sdgCard.appendChild(sr2);

  // FAQ & Policies Accordion (all 4 questions matching index.html!)
  const faqHdr = al('V', { gap: 4 });
  faqHdr.appendChild(await txt('FREQUENTLY ASKED QUESTIONS & POLICIES', 'GameCraft/Label/Pixel', 'gold/400'));
  faqHdr.appendChild(await txt('Before you book', 'GameCraft/Heading/H2', 'base/white'));
  pBody.appendChild(faqHdr);

  const faqs = [
    ['Do participants need prior coding or Unity experience?', 'No prior programming experience is required. GameCraft is built specifically for complete beginners, starting from Unity Learn fundamentals and progressing step-by-step to a working game prototype.', true],
    ['Are laptops required or provided at IsianPadu Studio?', null, false],
    ['How do School (RM49), Local (RM99), and International (USD39) categories work?', null, false],
    ['What is the cancellation, substitution, or rescheduling policy?', null, false]
  ];
  for (const [q, a, open] of faqs) {
    const item = addFill(pBody, al('V', { px: 20, py: 16, gap: 10, fill: 'ink/900', stroke: open ? 'gold/400' : 'asphalt/600' }));
    const qt = addFill(item, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
    qt.appendChild(await txt(q, 'GameCraft/Body/M Strong', 'base/white'));
    qt.appendChild(await mkIcon(open ? 'chevron-up' : 'chevron-down'));
    if (open && a) addFill(item, await txt(a, 'GameCraft/Body/M', 'cobalt/100', { width: 1200 }));
  }

  const pNav = addFill(pBody, al('H', { w: 1280, justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const pBack = await mkButton('Back to Home', 'Ghost', 'Default');
  const pNext = await mkButton('Proceed to Choose Session', 'Primary', 'Default');
  pNav.appendChild(pBack); pNav.appendChild(pNext);
  navLinksRegistry.push({ node: pBack, targetKey: 'hf01' });
  navLinksRegistry.push({ node: pNext, targetKey: 'hf03' });

  await addFooter(hf02);
  targetSection.appendChild(hf02);
  screens.hf02 = hf02;

  // =========================================================================
  // HF-03 · CHOOSE SESSION (Filter chips + Seat Badges + Info Alert + Nav!)
  // =========================================================================
  const hf03 = await createScreenFrame('HF-03 · Choose Session', COL_X[2], ROW1_Y);
  await addNavbar(hf03, 'hf03');
  const b03 = addFill(hf03, al('V', { w: 1440, px: 80, py: 32, gap: 24 }));
  await addStepper(b03, 0);
  const g03 = addFill(b03, al('H', { w: 1280, gap: 32, align: 'MIN' }));
  const l03 = addFill(g03, al('V', { gap: 16 }));
  l03.appendChild(await txt('STEP 1 OF 5 · SESSION SCHEDULE', 'GameCraft/Label/Pixel', 'gold/400'));
  l03.appendChild(await txt('Choose your session', 'GameCraft/Heading/H1', 'base/white'));
  l03.appendChild(await txt('Workshops run every selected Monday and Tuesday (9.00 AM – 5.00 PM) at IsianPadu Studio, FSKTM. Real-time seat capacity is displayed below.', 'GameCraft/Body/M', 'cobalt/100', { width: 830 }));

  const filt03 = al('H', { gap: 10 });
  filt03.appendChild(await mkButton('All Sessions (4)', 'Secondary', 'Default'));
  filt03.appendChild(await mkButton('Available Only', 'Ghost', 'Default'));
  filt03.appendChild(await mkButton('10+ Seats (School Groups)', 'Ghost', 'Default'));
  l03.appendChild(filt03);

  for (const sOpts of [
    { title: 'Mon 18 – Tue 19 Jan 2027', subtitle: '9.00 AM – 5.00 PM (2 Days) · IsianPadu Studio, FSKTM, UTHM · 16/30 filled', selected: true, rightBadge: ['14 SEATS LEFT', 'Green'], icon: 'calendar' },
    { title: 'Mon 1 – Tue 2 Feb 2027', subtitle: '9.00 AM – 5.00 PM (2 Days) · IsianPadu Studio, FSKTM, UTHM · 26/30 filled', selected: false, rightBadge: ['4 SEATS LEFT', 'Gold'], icon: 'calendar' },
    { title: 'Mon 15 – Tue 16 Feb 2027', subtitle: '9.00 AM – 5.00 PM (2 Days) · IsianPadu Studio, FSKTM, UTHM · 30/30 filled', selected: false, disabled: true, rightBadge: ['SESSION FULL', 'Red'], icon: 'calendar' },
    { title: 'Mon 1 – Tue 2 Mar 2027', subtitle: '9.00 AM – 5.00 PM (2 Days) · IsianPadu Studio, FSKTM, UTHM · 8/30 filled', selected: false, rightBadge: ['22 SEATS LEFT', 'Green'], icon: 'calendar' }
  ]) {
    addFill(l03, await mkRichTile(sOpts));
  }

  addFill(l03, await mkAlert('Need a private date for a school trip?', 'School delegations of 20+ students may request custom Mon–Tue dates via Mr. Muhammad Fakri Othman (fakri@uthm.edu.my).', 'Info'));

  const nav03 = addFill(l03, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const b03Back = await mkButton('Back to Programme', 'Ghost', 'Default');
  const b03Next = await mkButton('Continue to Participants', 'Primary', 'Default');
  nav03.appendChild(b03Back); nav03.appendChild(b03Next);
  navLinksRegistry.push({ node: b03Back, targetKey: 'hf02' });
  navLinksRegistry.push({ node: b03Next, targetKey: 'hf04' });

  g03.appendChild(await buildSummaryCard({ ctaLabel: 'Continue to Participants', ctaTarget: 'hf04' }));
  await addFooter(hf03);
  targetSection.appendChild(hf03);
  screens.hf03 = hf03;

  // =========================================================================
  // HF-04 · PARTICIPANTS & CATEGORY (School / Group Mode)
  // =========================================================================
  const hf04 = await createScreenFrame('HF-04 · Participants & Category', COL_X[3], ROW1_Y);
  await addNavbar(hf04, 'hf03');
  const b04 = addFill(hf04, al('V', { w: 1440, px: 80, py: 32, gap: 24 }));
  await addStepper(b04, 1);
  const g04 = addFill(b04, al('H', { w: 1280, gap: 32, align: 'MIN' }));
  const l04 = addFill(g04, al('V', { gap: 16 }));
  l04.appendChild(await txt('STEP 2 OF 5 · WHO IS ATTENDING?', 'GameCraft/Label/Pixel', 'gold/400'));
  l04.appendChild(await txt('Participants & category', 'GameCraft/Heading/H1', 'base/white'));
  l04.appendChild(await txt('Select whether you are booking as an individual or coordinating a school/group delegation, then pick the matching fee category.', 'GameCraft/Body/M', 'cobalt/100', { width: 830 }));

  const segWrap = addFill(l04, al('V', { pad: 20, gap: 10, fill: 'ink/900', stroke: 'asphalt/600' }));
  segWrap.appendChild(await txt('Booking Type', 'GameCraft/Body/M Strong', 'base/white'));
  const seg04 = await mkSegmented('Individual', 'School / Group', true);
  segWrap.appendChild(seg04);
  navLinksRegistry.push({ node: seg04, targetKey: 'hf04b' });
  segWrap.appendChild(await txt('Group mode lets a teacher or coordinator register multiple students in one checkout and manage one consolidated receipt.', 'GameCraft/Caption', 'cobalt/100'));

  l04.appendChild(await txt('Participant Fee Category (per participant)', 'GameCraft/Body/M Strong', 'base/white'));
  for (const cOpts of [
    { title: 'School Student', inlineBadge: ['BEST FOR SCHOOLS', 'Gold'], rightPrice: 'RM49 /pax', subtitle: 'Primary or secondary school students (individual or school-coordinated group). Requires school name & teacher contact.', selected: true, icon: 'school' },
    { title: 'Local Participant', inlineBadge: ['MALAYSIAN', 'Blue'], rightPrice: 'RM99 /pax', subtitle: 'Malaysian citizens, university students, and local residents aged 13+. Includes campus lab access & certificate.', selected: false, icon: 'user' },
    { title: 'International Visitor', inlineBadge: ['EDUTOURISM', 'Outline'], rightPrice: 'USD39 /pax', subtitle: 'International EduTourism visitors & exchange students. Includes English guidance, Unity assets & UTHM certificate.', selected: false, icon: 'globe' }
  ]) {
    addFill(l04, await mkRichTile(cOpts));
  }

  const qtyWrap = addFill(l04, al('H', { pad: 20, fill: 'ink/900', stroke: 'asphalt/600', justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const qL = al('V', { gap: 4 });
  qL.appendChild(await txt('Number of Participants', 'GameCraft/Body/M Strong', 'base/white'));
  qL.appendChild(await txt('Selected session has 14 seats remaining.', 'GameCraft/Caption', 'gold/400'));
  qtyWrap.appendChild(qL);
  qtyWrap.appendChild(await mkQtyStepper(5));

  const nav04 = addFill(l04, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const b04Back = await mkButton('Back to Session', 'Ghost', 'Default');
  const b04Next = await mkButton('Continue to Registration Details', 'Primary', 'Default');
  nav04.appendChild(b04Back); nav04.appendChild(b04Next);
  navLinksRegistry.push({ node: b04Back, targetKey: 'hf03' });
  navLinksRegistry.push({ node: b04Next, targetKey: 'hf05' });

  g04.appendChild(await buildSummaryCard({ ctaLabel: 'Continue to Registration Details', ctaTarget: 'hf05' }));
  await addFooter(hf04);
  targetSection.appendChild(hf04);
  screens.hf04 = hf04;

  // =========================================================================
  // HF-05 · REGISTRATION DETAILS (School Group + All Fields + Validation!)
  // =========================================================================
  const hf05 = await createScreenFrame('HF-05 · Registration Details', COL_X[4], ROW1_Y);
  await addNavbar(hf05, 'hf03');
  const b05 = addFill(hf05, al('V', { w: 1440, px: 80, py: 32, gap: 24 }));
  await addStepper(b05, 2);
  const g05 = addFill(b05, al('H', { w: 1280, gap: 32, align: 'MIN' }));
  const l05 = addFill(g05, al('V', { gap: 16 }));

  const h05 = addFill(l05, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const h05L = al('V', { gap: 4 });
  h05L.appendChild(await txt('STEP 3 OF 5 · CONTACT & ATTENDEE INFO', 'GameCraft/Label/Pixel', 'gold/400'));
  h05L.appendChild(await txt('Registration details', 'GameCraft/Heading/H1', 'base/white'));
  h05.appendChild(h05L);
  h05.appendChild(await mkButton('Fill sample data', 'Secondary', 'Default'));

  addFill(l05, await mkAlert('Please fix the highlighted fields', 'Required registration information is missing or formatted incorrectly (inline validation state).', 'Error'));

  const formCard = addFill(l05, al('V', { pad: 24, gap: 16, fill: 'ink/900', stroke: 'asphalt/600' }));
  const fcTop = addFill(formCard, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  fcTop.appendChild(await txt('School & Teacher in Charge', 'GameCraft/Heading/H3', 'base/white'));
  fcTop.appendChild(await mkBadge('5 SEATS', 'Outline'));

  addFill(formCard, await mkInput('School / Institution Name *', 'SMK Seri Gading, Batu Pahat', 'Printed on your consolidated confirmation and group certificates.', 'Focus'));
  addFill(formCard, await mkInput('Teacher in charge (main contact) *', 'Cikgu Aisyah binti Rahman', 'Main person coordinating check-in with UTHM PIC.', 'Default'));

  const r5a = addFill(formCard, al('H', { w: 810, gap: 16 }));
  addFill(r5a, await mkInput('Email address *', 'aisyah.rahman@smksg.edu.my', 'We will send your E-Ticket and pre-workshop guide here.', 'Default'));
  addFill(r5a, await mkInput('Mobile / WhatsApp Number *', '012-7748910', 'For urgent session day updates from FSKTM.', 'Default'));

  const r5b = addFill(formCard, al('H', { w: 810, gap: 16 }));
  addFill(r5b, await mkInput('Student Age / Form Level *', '', 'Please state student age or form level.', 'Error'));
  addFill(r5b, await mkInput('Unity / Coding Experience', 'Complete beginner (never used Unity)', 'No prior coding is required — helps mentors prepare.', 'Select'));

  addFill(formCard, await mkInput('Accessibility / Special Notes (Optional)', 'Students bringing USB drives for Unity project backup.', '', 'Default'));

  const nav05 = addFill(l05, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const b05Back = await mkButton('Back to Participants', 'Ghost', 'Default');
  const b05Next = await mkButton('Review Booking', 'Primary', 'Default');
  nav05.appendChild(b05Back); nav05.appendChild(b05Next);
  navLinksRegistry.push({ node: b05Back, targetKey: 'hf04' });
  navLinksRegistry.push({ node: b05Next, targetKey: 'hf06' });

  g05.appendChild(await buildSummaryCard({ ctaLabel: 'Review Booking', ctaTarget: 'hf06' }));
  await addFooter(hf05);
  targetSection.appendChild(hf05);
  screens.hf05 = hf05;

  // =========================================================================
  // HF-06 · REVIEW BOOKING (Full Itemized Cards + Terms + Back!)
  // =========================================================================
  const hf06 = await createScreenFrame('HF-06 · Review Booking', COL_X[0], 2800);
  await addNavbar(hf06, 'hf03');
  const b06 = addFill(hf06, al('V', { w: 1440, px: 80, py: 32, gap: 24 }));
  await addStepper(b06, 3);
  const g06 = addFill(b06, al('H', { w: 1280, gap: 32, align: 'MIN' }));
  const l06 = addFill(g06, al('V', { gap: 16 }));
  l06.appendChild(await txt('STEP 4 OF 5 · VERIFY BEFORE PAYMENT', 'GameCraft/Label/Pixel', 'gold/400'));
  l06.appendChild(await txt('Review your booking', 'GameCraft/Heading/H1', 'base/white'));
  l06.appendChild(await txt('Double-check your session date, participant category, and contact information. You can edit any section without losing your progress.', 'GameCraft/Body/M', 'cobalt/100', { width: 830 }));

  const reviewSections = [
    ['calendar', 'Session & Venue', 'hf03', [['Dates', 'Mon 18 – Tue 19 Jan 2027'], ['Time', '9.00 AM – 5.00 PM (2 Days)'], ['Venue', 'IsianPadu Studio, FSKTM, UTHM']]],
    ['users', 'Participants & Fee Breakdown', 'hf04', [['Booking Type', 'School / Group Booking'], ['Category', 'School Student (RM49 / participant)'], ['Quantity', '5 participants'], ['Total Payable', 'RM245']]],
    ['user', 'Registration Contact', 'hf05', [['School / Org', 'SMK Seri Gading, Batu Pahat'], ['Teacher in charge', 'Cikgu Aisyah binti Rahman'], ['Email', 'aisyah.rahman@smksg.edu.my'], ['Phone', '012-7748910']]]
  ];
  for (const [ic, title, editTarget, rows] of reviewSections) {
    const rc = addFill(l06, al('V', { pad: 22, gap: 10, fill: 'ink/900', stroke: 'asphalt/600' }));
    const top = addFill(rc, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
    const tl = al('H', { gap: 10, align: 'CENTER' });
    tl.appendChild(await mkIcon(ic));
    tl.appendChild(await txt(title, 'GameCraft/Heading/H3', 'base/white'));
    top.appendChild(tl);
    const eb = await mkButton('Edit', 'Ghost', 'Default');
    top.appendChild(eb);
    navLinksRegistry.push({ node: eb, targetKey: editTarget });
    for (const [k, v] of rows) {
      const rr = addFill(rc, al('H', { justify: 'SPACE_BETWEEN', py: 6, stroke: 'asphalt/600' }));
      rr.strokeTopWeight = 0; rr.strokeLeftWeight = 0; rr.strokeRightWeight = 0; rr.strokeBottomWeight = 1;
      rr.appendChild(await txt(k, 'GameCraft/Caption', 'cobalt/100'));
      rr.appendChild(await txt(v, 'GameCraft/Body/M Strong', k === 'Total Payable' ? 'gold/400' : 'base/white'));
    }
  }

  const termsCard = addFill(l06, al('V', { pad: 22, gap: 12, fill: 'ink/900', stroke: 'gold/400' }));
  termsCard.appendChild(await txt('CANCELLATION & PARTICIPANT TERMS', 'GameCraft/Label/Pixel', 'gold/400'));
  addFill(termsCard, await txt('Free rescheduling is available up to 7 days prior to Monday start date. Participant name substitution is allowed up to 24 hours before check-in. Prices are per participant and confirmed by UTHM EduTourism.', 'GameCraft/Caption', 'cobalt/100', { width: 800 }));
  const chkRow = addFill(termsCard, al('H', { gap: 12, align: 'CENTER' }));
  chkRow.appendChild(await mkCheckbox(true));
  addFill(chkRow, await txt('I confirm the participant details are accurate and agree to the GameCraft cancellation & campus workshop guidelines.', 'GameCraft/Body/M', 'base/white', { width: 740 }));

  const b06Back = await mkButton('Back to Details', 'Ghost', 'Default');
  l06.appendChild(b06Back);
  navLinksRegistry.push({ node: b06Back, targetKey: 'hf05' });

  g06.appendChild(await buildSummaryCard({ ctaLabel: 'Proceed to Payment', ctaTarget: 'hf07' }));
  await addFooter(hf06);
  targetSection.appendChild(hf06);
  screens.hf06 = hf06;

  // =========================================================================
  // HF-07 · PAYMENT (FPX Dropdown + HCI Test Outcome Simulator!)
  // =========================================================================
  const hf07 = await createScreenFrame('HF-07 · Payment', COL_X[1], 2800);
  await addNavbar(hf07, 'hf03');
  const b07 = addFill(hf07, al('V', { w: 1440, px: 80, py: 32, gap: 24 }));
  await addStepper(b07, 4);
  const g07 = addFill(b07, al('H', { w: 1280, gap: 32, align: 'MIN' }));
  const l07 = addFill(g07, al('V', { gap: 16 }));
  l07.appendChild(await txt('STEP 5 OF 5 · SIMULATED CHECKOUT', 'GameCraft/Label/Pixel', 'gold/400'));
  l07.appendChild(await txt('Payment method', 'GameCraft/Heading/H1', 'base/white'));
  addFill(l07, await mkAlert('Simulated payment for HCI prototype testing', 'No real transaction occurs. You can simulate both a successful payment and a payment failure recovery flow below.', 'Info'));

  for (const mOpts of [
    { title: 'Online banking (FPX)', subtitle: 'Pay straight from your Malaysian bank account via FPX network.', selected: true, icon: 'bank' },
    { title: 'Credit / Debit card', subtitle: 'Visa or Mastercard — ideal for local or international USD39 bookings.', selected: false, icon: 'card' },
    { title: 'DuitNow QR / E-Wallet', subtitle: 'Scan instant QR using Touch \'n Go eWallet, GrabPay, or banking app.', selected: false, icon: 'qr' }
  ]) {
    const t = addFill(l07, await mkRichTile(mOpts));
    if (!mOpts.selected) navLinksRegistry.push({ node: t, targetKey: 'hf07b' });
  }

  // Contextual FPX Bank Selector Card (matching index.html!)
  const fpxCard = addFill(l07, al('V', { pad: 20, gap: 10, fill: 'ink/900', stroke: 'asphalt/600' }));
  addFill(fpxCard, await mkInput('Select FPX Bank', 'Maybank2u', 'You will see a simulated FPX confirmation screen in the next step.', 'Select'));

  // HCI Test Outcome Simulator Card (matching index.html!)
  const simCard = addFill(l07, al('H', { pad: 20, fill: 'ink/900', stroke: 'asphalt/600', justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const simL = al('V', { gap: 4 });
  simL.appendChild(await txt('HCI TEST OUTCOME SIMULATOR', 'GameCraft/Label/Pixel', 'gold/400'));
  simL.appendChild(await txt('Choose which payment result to simulate for usability testing:', 'GameCraft/Caption', 'cobalt/100'));
  simCard.appendChild(simL);
  simCard.appendChild(await mkSegmented('✓ Success', '▲ Failure', false));

  const b07Back = await mkButton('Back to Review', 'Ghost', 'Default');
  l07.appendChild(b07Back);
  navLinksRegistry.push({ node: b07Back, targetKey: 'hf06' });

  g07.appendChild(await buildSummaryCard({ ctaLabel: 'Pay RM245 Now', ctaStyle: 'Secondary', ctaTarget: 'hf08b' }));
  await addFooter(hf07);
  targetSection.appendChild(hf07);
  screens.hf07 = hf07;

  // =========================================================================
  // HF-08 · PAYMENT STATUS (All States: Processing Strip + Success + Failed!)
  // =========================================================================
  const hf08 = await createScreenFrame('HF-08 · Payment Status', COL_X[2], 2800);
  await addNavbar(hf08, 'hf03');
  const b08 = addFill(hf08, al('V', { w: 1440, px: 80, py: 44, gap: 24, fill: 'umber/900' }));
  b08.appendChild(await txt('SIMULATED TRANSACTION STATES (SUCCESS & ERROR RECOVERY)', 'GameCraft/Label/Pixel', 'gold/400'));
  b08.appendChild(await txt('Payment status', 'GameCraft/Heading/H1', 'base/white'));

  const stRow = addFill(b08, al('H', { w: 1280, gap: 28, align: 'MIN' }));

  // Success Card (Full parity with index.html)
  const sucCard = addFill(stRow, al('V', { pad: 32, gap: 16, fill: 'ink/900', stroke: 'gold/400' }));
  await applyEffect(sucCard, 'GameCraft/Shadow/Hard Gold');
  const sucHead = al('H', { gap: 14, align: 'CENTER' });
  const sucIc = al('H', { w: 48, h: 48, fill: 'tint/success', stroke: 'grass/500', align: 'CENTER', justify: 'CENTER' });
  sucIc.appendChild(await mkIcon('check'));
  sucHead.appendChild(sucIc);
  const sucHT = al('V', { gap: 4 });
  sucHT.appendChild(await mkBadge('PAYMENT CONFIRMED', 'Green'));
  sucHT.appendChild(await txt('Payment successful!', 'GameCraft/Heading/H2', 'base/white'));
  sucHead.appendChild(sucHT);
  sucCard.appendChild(sucHead);

  addFill(sucCard, await mkAlert('Seats locked & booking recorded', 'Reference GC-2026-8450 has been logged in the UTHM GameCraft Organiser Dashboard.', 'Success'));
  for (const [k, v] of [['Amount Paid', 'RM245'], ['Method', 'Online Banking (FPX · Maybank2u)'], ['Session', 'Mon 18 – Tue 19 Jan 2027']]) {
    const r = addFill(sucCard, al('H', { justify: 'SPACE_BETWEEN', py: 6, stroke: 'asphalt/600' }));
    r.strokeTopWeight = 0; r.strokeLeftWeight = 0; r.strokeRightWeight = 0; r.strokeBottomWeight = 1;
    r.appendChild(await txt(k, 'GameCraft/Caption', 'cobalt/100'));
    r.appendChild(await txt(v, 'GameCraft/Body/M Strong', k === 'Amount Paid' ? 'gold/400' : 'base/white'));
  }
  const sucBtns = al('H', { gap: 12 });
  const toTicket = await mkButton('Open E-Ticket & Confirmation', 'Secondary', 'Default');
  const toOrg08 = await mkButton('Inspect in Organiser View', 'Ghost', 'Default');
  sucBtns.appendChild(toTicket); sucBtns.appendChild(toOrg08);
  sucCard.appendChild(sucBtns);
  navLinksRegistry.push({ node: toTicket, targetKey: 'hf09' });
  navLinksRegistry.push({ node: toOrg08, targetKey: 'hf10' });

  // Failed Recovery Card (Full parity with index.html)
  const failCard = addFill(stRow, al('V', { pad: 32, gap: 16, fill: 'ink/900', stroke: 'curb/red' }));
  const failHead = al('H', { gap: 14, align: 'CENTER' });
  const failIc = al('H', { w: 48, h: 48, fill: 'tint/error', stroke: 'curb/red', align: 'CENTER', justify: 'CENTER' });
  failIc.appendChild(await mkIcon('alert'));
  failHead.appendChild(failIc);
  const failHT = al('V', { gap: 4 });
  failHT.appendChild(await mkBadge('PAYMENT FAILED', 'Red'));
  failHT.appendChild(await txt('Authorization did not complete', 'GameCraft/Heading/H2', 'base/white'));
  failHead.appendChild(failHT);
  failCard.appendChild(failHead);

  addFill(failCard, await mkAlert('Simulated gateway timeout (Code: FPX-408)', 'No charge was made and all your registration details are safely saved. Your 5 seat(s) remain held for 15 minutes while you retry.', 'Error'));
  const failBtns = al('H', { gap: 12 });
  const retryBtn = await mkButton('Retry Payment (Simulate Success)', 'Primary', 'Default');
  const swBtn = await mkButton('Change Payment Method', 'Ghost', 'Default');
  failBtns.appendChild(retryBtn); failBtns.appendChild(swBtn);
  failCard.appendChild(failBtns);
  navLinksRegistry.push({ node: retryBtn, targetKey: 'hf09' });
  navLinksRegistry.push({ node: swBtn, targetKey: 'hf07' });

  await addFooter(hf08);
  targetSection.appendChild(hf08);
  screens.hf08 = hf08;

  // =========================================================================
  // HF-09 · BOOKING CONFIRMATION (Crisp 126x126 Pixel QR + 2 Bottom Cards!)
  // =========================================================================
  const hf09 = await createScreenFrame('HF-09 · Booking Confirmation', COL_X[3], 2800);
  await addNavbar(hf09, 'hf03');
  const b09 = addFill(hf09, al('V', { w: 1440, px: 160, py: 48, gap: 28 }));

  const cTop = addFill(b09, al('H', { w: 1120, justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const cTopL = al('V', { gap: 8 });
  cTopL.appendChild(await mkBadge('BOOKING CONFIRMED · READY FOR CHECK-IN', 'Green'));
  cTopL.appendChild(await txt('Your GameCraft E-Ticket', 'GameCraft/Heading/H1', 'base/white'));
  cTop.appendChild(cTopL);
  const cTopR = al('H', { gap: 12 });
  cTopR.appendChild(await mkButton('Print / Save PDF', 'Secondary', 'Default'));
  cTopR.appendChild(await mkButton('Add to Calendar (.ics)', 'Ghost', 'Default'));
  cTop.appendChild(cTopR);

  // Tactile Curb/Cream E-Ticket (1:1 with index.html!)
  const ticket = addFill(b09, al('H', { name: 'E-Ticket (curb/cream)', w: 1120, fill: 'curb/cream', stroke: 'ink/950', strokeWeight: 3 }));
  await applyEffect(ticket, 'GameCraft/Shadow/Hard Gold');

  const tMain = addFill(ticket, al('V', { pad: 32, gap: 18 }));
  const tHead = addFill(tMain, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const tBrand = al('H', { gap: 12, align: 'CENTER' });
  tBrand.appendChild(await mkLogoMark());
  const tBT = al('V', { gap: 2 });
  tBT.appendChild(await txt('GameCraft · UTHM', 'GameCraft/Heading/H3', 'ink/950'));
  tBT.appendChild(await txt('EDUTOURISM UNITY WORKSHOP E-TICKET', 'GameCraft/Caption', 'umber/700'));
  tBrand.appendChild(tBT);
  tHead.appendChild(tBrand);
  tHead.appendChild(await mkBadge('PAID · RM245', 'Green'));

  // 2-column KV grid inside ticket
  const kvPairs = [
    [['BOOKING REFERENCE', 'GC-2026-8450'], ['WORKSHOP DATES', 'Mon 18 – Tue 19 Jan 2027']],
    [['TEACHER IN CHARGE', 'Cikgu Aisyah binti Rahman'], ['INSTITUTION / TYPE', 'SMK Seri Gading, Batu Pahat']],
    [['CATEGORY & SEATS', 'School Student · 5 Seat(s)'], ['VENUE & TIME', 'IsianPadu Studio, FSKTM · 9 AM–5 PM']]
  ];
  for (const [leftKV, rightKV] of kvPairs) {
    const kvRow = addFill(tMain, al('H', { gap: 24, py: 8, stroke: 'ink/950' }));
    kvRow.strokeBottomWeight = 0; kvRow.strokeLeftWeight = 0; kvRow.strokeRightWeight = 0; kvRow.strokeTopWeight = 1;
    for (const [k, v] of [leftKV, rightKV]) {
      const cell = addFill(kvRow, al('V', { gap: 2 }));
      cell.appendChild(await txt(k, 'GameCraft/Label/Pixel', 'umber/700'));
      cell.appendChild(await txt(v, 'GameCraft/Body/M Strong', 'ink/950'));
    }
  }

  // Right Perforated Stub with real 126x126 Pixel QR!
  const tStub = al('V', { w: 260, pad: 28, gap: 12, fill: 'tint/stub', stroke: 'ink/950', align: 'CENTER', justify: 'CENTER' });
  tStub.strokeTopWeight = 0; tStub.strokeRightWeight = 0; tStub.strokeBottomWeight = 0; tStub.strokeLeftWeight = 3;
  tStub.appendChild(await txt('SCAN AT FSKTM DESK', 'GameCraft/Label/Pixel', 'umber/700'));
  const qrWrap = al('H', { pad: 10, fill: 'base/white', stroke: 'ink/950', align: 'CENTER', justify: 'CENTER' });
  qrWrap.appendChild(mkPixelQR(126));
  tStub.appendChild(qrWrap);
  tStub.appendChild(await txt('GC-2026-8450', 'GameCraft/Heading/H3', 'ink/950'));
  tStub.appendChild(await txt('Valid for 5 entrant(s)', 'GameCraft/Caption', 'umber/700'));
  ticket.appendChild(tStub);

  // Bottom 2-Column Checklist & PIC Assistance Cards (100% 1:1 with index.html!)
  const btm09 = addFill(b09, al('H', { w: 1120, gap: 24 }));
  const chkCard = addFill(btm09, al('V', { pad: 24, gap: 10, fill: 'ink/900', stroke: 'asphalt/600' }));
  chkCard.appendChild(await txt('DAY 1 CHECK-IN CHECKLIST', 'GameCraft/Label/Pixel', 'gold/400'));
  for (const line of [
    '✓ Arrive at IsianPadu Studio, FSKTM by 8.45 AM Monday',
    '✓ Show this E-Ticket QR on phone or printed copy',
    '✓ Optional: bring a USB flash drive to copy your Unity game'
  ]) chkCard.appendChild(await txt(line, 'GameCraft/Caption', 'base/white'));

  const picCard09 = addFill(btm09, al('V', { pad: 24, gap: 10, fill: 'ink/900', stroke: 'asphalt/600' }));
  picCard09.appendChild(await txt('NEED ASSISTANCE?', 'GameCraft/Label/Pixel', 'gold/400'));
  picCard09.appendChild(await txt('Mr. Muhammad Fakri Othman (PIC)', 'GameCraft/Body/M Strong', 'base/white'));
  picCard09.appendChild(await txt('Phone: 07-9508974 · Email: fakri@uthm.edu.my', 'GameCraft/Caption', 'cobalt/100'));
  const p09Btns = al('H', { gap: 10 });
  const toOrg09 = await mkButton('View in Organiser Dashboard', 'Primary', 'Default');
  const toHome09 = await mkButton('Back to Home', 'Ghost', 'Default');
  p09Btns.appendChild(toOrg09); p09Btns.appendChild(toHome09);
  picCard09.appendChild(p09Btns);
  navLinksRegistry.push({ node: toOrg09, targetKey: 'hf10' });
  navLinksRegistry.push({ node: toHome09, targetKey: 'hf01' });

  await addFooter(hf09);
  targetSection.appendChild(hf09);
  screens.hf09 = hf09;

  // =========================================================================
  // HF-10 · ORGANISER DASHBOARD (KPIs + 4 Session Capacity Bars + Fixed-Col Table!)
  // =========================================================================
  const hf10 = await createScreenFrame('HF-10 · Organiser Dashboard', COL_X[4], 2800);
  await addNavbar(hf10, 'hf10');

  const oHead = addFill(hf10, al('H', { w: 1440, px: 80, py: 32, fill: 'umber/900', stroke: 'asphalt/600', justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  oHead.strokeLeftWeight = 0; oHead.strokeRightWeight = 0;
  const oHL = al('V', { gap: 8 });
  const oHB = al('H', { gap: 10 });
  oHB.appendChild(await mkBadge('ORGANISER VIEW · FSKTM PIC', 'Gold'));
  oHB.appendChild(await mkBadge('MR. MUHAMMAD FAKRI OTHMAN', 'Neutral'));
  oHL.appendChild(oHB);
  oHL.appendChild(await txt('GameCraft Organiser Dashboard', 'GameCraft/Heading/H1', 'base/white'));
  oHead.appendChild(oHL);
  const oHR = al('H', { gap: 12 });
  oHR.appendChild(await mkButton('Export CSV', 'Secondary', 'Default'));
  const oNew = await mkButton('New Booking', 'Primary', 'Default');
  oHR.appendChild(oNew);
  navLinksRegistry.push({ node: oNew, targetKey: 'hf03' });
  oHead.appendChild(oHR);

  const b10 = addFill(hf10, al('V', { w: 1440, px: 80, py: 36, gap: 28 }));

  // 4 KPI Cards with subtitles
  const kpiRow = addFill(b10, al('H', { w: 1280, gap: 20 }));
  for (const [kl, kv, col, sub, subCol] of [
    ['TOTAL BOOKINGS',   '5',       'base/white', 'Live synced with prototype', 'grass/300'],
    ['CONFIRMED SEATS',  '23',      'gold/400',   'Across 4 scheduled sessions', 'cobalt/100'],
    ['EST. REVENUE (RM)','RM1,733', 'base/white', 'Includes USD est. conversion', 'cobalt/100'],
    ['PENDING APPROVAL', '1',       'gold/400',   'School/delegation checks', 'cobalt/100']
  ]) {
    const kc = addFill(kpiRow, al('V', { pad: 22, gap: 8, fill: 'ink/900', stroke: 'asphalt/600' }));
    kc.appendChild(await txt(kl, 'GameCraft/Label/Pixel', 'cobalt/100'));
    kc.appendChild(await txt(kv, 'GameCraft/Display/L', col));
    kc.appendChild(await txt(sub, 'GameCraft/Caption', subCol));
  }

  // Session Capacity Monitor (4 Progress Bar Cards — was missing before, now 100% 1:1!)
  b10.appendChild(await txt('Session Capacity Monitor', 'GameCraft/Heading/H2', 'base/white'));
  const capRow = addFill(b10, al('H', { w: 1280, gap: 20 }));
  for (const [sd, ratio, pct, tone, fillTok, remTxt] of [
    ['Mon 18 – Tue 19 Jan 2027', '21/30', 70,  'Green', 'grass/500', '9 seats remaining · GC-2027-01'],
    ['Mon 1 – Tue 2 Feb 2027',   '26/30', 87,  'Gold',  'gold/400',  '4 seats remaining · GC-2027-02'],
    ['Mon 15 – Tue 16 Feb 2027', '30/30', 100, 'Red',   'curb/red',  'Full capacity reached'],
    ['Mon 1 – Tue 2 Mar 2027',   '8/30',  27,  'Green', 'grass/500', '22 seats remaining · GC-2027-04']
  ]) {
    const cc = addFill(capRow, al('V', { pad: 18, gap: 10, fill: 'ink/900', stroke: 'asphalt/600' }));
    const ct = addFill(cc, al('H', { justify: 'SPACE_BETWEEN', align: 'CENTER' }));
    ct.appendChild(await txt(sd, 'GameCraft/Caption', 'base/white'));
    ct.appendChild(await mkBadge(ratio, tone));
    cc.appendChild(mkProgressBar(264, pct, fillTok));
    cc.appendChild(await txt(remTxt, 'GameCraft/Caption', 'cobalt/100'));
  }

  // Table Toolbar (Search + Category Filter)
  const tblHead = addFill(b10, al('H', { w: 1280, justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  tblHead.appendChild(await txt('Participant & School Bookings', 'GameCraft/Heading/H2', 'base/white'));
  const tblCtrls = al('H', { gap: 12 });
  const srchBox = al('H', { w: 260, px: 14, py: 10, fill: 'ink/950', stroke: 'asphalt/600', align: 'CENTER' });
  srchBox.appendChild(await txt('Search ref, name, school...', 'GameCraft/Caption', 'steel/400'));
  const catDrop = al('H', { w: 190, px: 14, py: 10, fill: 'ink/950', stroke: 'asphalt/600', justify: 'SPACE_BETWEEN', align: 'CENTER' });
  catDrop.appendChild(await txt('All Categories', 'GameCraft/Caption', 'base/white'));
  catDrop.appendChild(await mkIcon('chevron-down'));
  tblCtrls.appendChild(srchBox); tblCtrls.appendChild(catDrop);
  tblHead.appendChild(tblCtrls);

  // Fixed-Width Aligned Bookings Table (exact match to index.html!)
  const COL_W = [148, 300, 210, 126, 62, 100, 134, 156];
  const tbl = addFill(b10, al('V', { name: 'Bookings Table', w: 1280, fill: 'ink/900', stroke: 'asphalt/600' }));
  const th = addFill(tbl, al('H', { w: 1280, px: 20, py: 14, fill: 'ink/950', stroke: 'asphalt/600', align: 'CENTER' }));
  const hLabels = ['REF', 'CONTACT / SCHOOL', 'SESSION', 'CATEGORY', 'SEATS', 'TOTAL', 'STATUS', 'ACTION'];
  for (let i = 0; i < hLabels.length; i++) {
    const cell = al('H', { w: COL_W[i], align: 'CENTER' });
    cell.appendChild(await txt(hLabels[i], 'GameCraft/Label/Pixel', 'gold/400'));
    th.appendChild(cell);
  }

  for (const [ref, when, name, sub, sess, cat, seats, tot, st, tone] of [
    ['GC-2026-8450', 'Just now',    'Cikgu Aisyah binti Rahman',  'SMK Seri Gading · aisyah@smksg.edu.my',   'Mon 18 – Tue 19 Jan 2027', 'SCHOOL', '5',  'RM245',  'Confirmed', 'Green'],
    ['GC-2026-8412', '12 Dec 2026', 'Pn. Nurul Huda binti Razak', 'SMK Batu Pahat · nurulhuda@smkbp.edu.my', 'Mon 18 – Tue 19 Jan 2027', 'SCHOOL', '12', 'RM588',  'Confirmed', 'Green'],
    ['GC-2026-8419', '14 Dec 2026', 'Amirul Hakim bin Azman',     'Individual · amirul.hakim@gmail.com',     'Mon 1 – Tue 2 Feb 2027',   'LOCAL',  '2',  'RM198',  'Confirmed', 'Green'],
    ['GC-2026-8425', '15 Dec 2026', 'Dr. Kenji Takahashi',        'Kyushu Tech · k.takahashi@kyutech.ac.jp', 'Mon 1 – Tue 2 Feb 2027',   'INT\'L', '4',  'USD156', 'Confirmed', 'Green'],
    ['GC-2026-8431', '16 Dec 2026', 'En. Farhan Iskandar',        'MRSM Batu Pahat · farhan@mrsmbp.edu.my',  'Mon 1 – Tue 2 Mar 2027',   'SCHOOL', '8',  'RM392',  'Pending',   'Gold']
  ]) {
    const tr = addFill(tbl, al('H', { w: 1280, px: 20, py: 12, stroke: 'asphalt/600', align: 'CENTER' }));
    tr.strokeTopWeight = 0; tr.strokeLeftWeight = 0; tr.strokeRightWeight = 0; tr.strokeBottomWeight = 1;

    const c0 = al('V', { w: COL_W[0], gap: 2 }); c0.appendChild(await txt(ref, 'GameCraft/Label/Pixel', 'base/white')); c0.appendChild(await txt(when, 'GameCraft/Caption', 'cobalt/100')); tr.appendChild(c0);
    const c1 = al('V', { w: COL_W[1], gap: 2 }); c1.appendChild(await txt(name, 'GameCraft/Body/M Strong', 'base/white')); c1.appendChild(await txt(sub, 'GameCraft/Caption', 'cobalt/100', { width: 286 })); tr.appendChild(c1);
    const c2 = al('H', { w: COL_W[2], align: 'CENTER' }); c2.appendChild(await txt(sess, 'GameCraft/Caption', 'base/white')); tr.appendChild(c2);
    const c3 = al('H', { w: COL_W[3], align: 'CENTER' }); c3.appendChild(await mkBadge(cat, 'Neutral')); tr.appendChild(c3);
    const c4 = al('H', { w: COL_W[4], align: 'CENTER' }); c4.appendChild(await txt(seats, 'GameCraft/Body/M Strong', 'base/white')); tr.appendChild(c4);
    const c5 = al('H', { w: COL_W[5], align: 'CENTER' }); c5.appendChild(await txt(tot, 'GameCraft/Body/M Strong', 'gold/400')); tr.appendChild(c5);
    const c6 = al('H', { w: COL_W[6], align: 'CENTER' }); c6.appendChild(await mkBadge(st, tone)); tr.appendChild(c6);
    const c7 = al('H', { w: COL_W[7], align: 'CENTER' }); c7.appendChild(await mkButton('Toggle Status', 'Ghost', 'Default')); tr.appendChild(c7);
  }

  await addFooter(hf10);
  targetSection.appendChild(hf10);
  screens.hf10 = hf10;

  // =========================================================================
  // ROW 3 · EXTRA STATE & VARIANT PROOF SCREENS (HF-04B, HF-05B, HF-07B, HF-08B)
  // Proves EVERY interactive state in index.html exists in Figma!
  // =========================================================================

  // HF-04B · Participants & Category (Individual Local Mode)
  const hf04b = await createScreenFrame('HF-04B · Participants (Individual Mode)', COL_X[0], 5400);
  await addNavbar(hf04b, 'hf03');
  const b04b = addFill(hf04b, al('V', { w: 1440, px: 80, py: 32, gap: 24 }));
  await addStepper(b04b, 1);
  const g04b = addFill(b04b, al('H', { w: 1280, gap: 32, align: 'MIN' }));
  const l04b = addFill(g04b, al('V', { gap: 16 }));
  l04b.appendChild(await txt('STATE VARIANT · INDIVIDUAL PARTICIPANT MODE', 'GameCraft/Label/Pixel', 'gold/400'));
  l04b.appendChild(await txt('Participants & category', 'GameCraft/Heading/H1', 'base/white'));
  const seg04bWrap = addFill(l04b, al('V', { pad: 20, gap: 10, fill: 'ink/900', stroke: 'asphalt/600' }));
  seg04bWrap.appendChild(await txt('Booking Type', 'GameCraft/Body/M Strong', 'base/white'));
  const seg04b = await mkSegmented('Individual', 'School / Group', false);
  seg04bWrap.appendChild(seg04b);
  navLinksRegistry.push({ node: seg04b, targetKey: 'hf04' });
  seg04bWrap.appendChild(await txt('Individual mode registers 1 to 4 personal seats under a single participant contact.', 'GameCraft/Caption', 'cobalt/100'));
  addFill(l04b, await mkRichTile({ title: 'School Student', inlineBadge: ['BEST FOR SCHOOLS', 'Gold'], rightPrice: 'RM49 /pax', subtitle: 'Primary or secondary school students.', selected: false, icon: 'school' }));
  addFill(l04b, await mkRichTile({ title: 'Local Participant', inlineBadge: ['MALAYSIAN', 'Blue'], rightPrice: 'RM99 /pax', subtitle: 'Malaysian citizens, university students & local residents aged 13+.', selected: true, icon: 'user' }));
  addFill(l04b, await mkRichTile({ title: 'International Visitor', inlineBadge: ['EDUTOURISM', 'Outline'], rightPrice: 'USD39 /pax', subtitle: 'International EduTourism visitors & exchange students.', selected: false, icon: 'globe' }));
  const qty04b = addFill(l04b, al('H', { pad: 20, fill: 'ink/900', stroke: 'asphalt/600', justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  qty04b.appendChild(await txt('Number of Participants (1 seat selected)', 'GameCraft/Body/M Strong', 'base/white'));
  qty04b.appendChild(await mkQtyStepper(1));
  g04b.appendChild(await buildSummaryCard({ modeBadge: 'INDIVIDUAL', category: 'Local Participant (RM99)', seats: '1 seat (14 left)', qtyNote: 'Per participant × 1', total: 'RM99', ctaLabel: 'Continue to Details', ctaTarget: 'hf05b' }));
  await addFooter(hf04b);
  targetSection.appendChild(hf04b);
  screens.hf04b = hf04b;

  // HF-05B · Registration Details (Individual Form Mode)
  const hf05b = await createScreenFrame('HF-05B · Registration (Individual Mode)', COL_X[1], 5400);
  await addNavbar(hf05b, 'hf03');
  const b05b = addFill(hf05b, al('V', { w: 1440, px: 80, py: 32, gap: 24 }));
  await addStepper(b05b, 2);
  const g05b = addFill(b05b, al('H', { w: 1280, gap: 32, align: 'MIN' }));
  const l05b = addFill(g05b, al('V', { gap: 16 }));
  l05b.appendChild(await txt('STATE VARIANT · INDIVIDUAL PARTICIPANT FORM', 'GameCraft/Label/Pixel', 'gold/400'));
  l05b.appendChild(await txt('Registration details', 'GameCraft/Heading/H1', 'base/white'));
  const fc5b = addFill(l05b, al('V', { pad: 24, gap: 16, fill: 'ink/900', stroke: 'asphalt/600' }));
  fc5b.appendChild(await txt('Participant Information (1 Seat)', 'GameCraft/Heading/H3', 'base/white'));
  addFill(fc5b, await mkInput('Full Name (as on certificate) *', 'Danish Ghozian Pramudya', 'Exactly how your name will appear on the UTHM certificate.', 'Focus'));
  const r5ba = addFill(fc5b, al('H', { w: 810, gap: 16 }));
  addFill(r5ba, await mkInput('Email address *', 'danish.ghozi@uthm.edu.my', 'E-Ticket & workshop guide sent here.', 'Default'));
  addFill(r5ba, await mkInput('Mobile / WhatsApp Number *', '011-28491032', 'Session day updates from FSKTM.', 'Default'));
  const r5bb = addFill(fc5b, al('H', { w: 810, gap: 16 }));
  addFill(r5bb, await mkInput('IC / Student ID / Passport *', 'JI260004', 'Used for campus check-in verification.', 'Default'));
  addFill(r5bb, await mkInput('Unity / Coding Experience', 'Complete beginner (never used Unity)', 'No prior coding is required.', 'Select'));
  addFill(fc5b, await mkInput('Accessibility / Special Notes (Optional)', 'Excited to build a 2D platformer prototype!', '', 'Default'));
  g05b.appendChild(await buildSummaryCard({ modeBadge: 'INDIVIDUAL', category: 'Local Participant (RM99)', seats: '1 seat (14 left)', qtyNote: 'Per participant × 1', total: 'RM99', ctaLabel: 'Review Booking', ctaTarget: 'hf06' }));
  await addFooter(hf05b);
  targetSection.appendChild(hf05b);
  screens.hf05b = hf05b;

  // HF-07B · Payment (Credit/Debit Card & DuitNow QR Variant States)
  const hf07b = await createScreenFrame('HF-07B · Payment (Card & DuitNow QR)', COL_X[2], 5400);
  await addNavbar(hf07b, 'hf03');
  const b07b = addFill(hf07b, al('V', { w: 1440, px: 80, py: 32, gap: 24 }));
  await addStepper(b07b, 4);
  const g07b = addFill(b07b, al('H', { w: 1280, gap: 32, align: 'MIN' }));
  const l07b = addFill(g07b, al('V', { gap: 16 }));
  l07b.appendChild(await txt('STATE VARIANT · CARD & DUITNOW QR CHECKOUT', 'GameCraft/Label/Pixel', 'gold/400'));
  l07b.appendChild(await txt('Payment method variants', 'GameCraft/Heading/H1', 'base/white'));
  addFill(l07b, await mkRichTile({ title: 'DuitNow QR / E-Wallet', subtitle: 'Scan instant QR using Touch \'n Go eWallet, GrabPay, or banking app.', selected: true, icon: 'qr' }));
  const qrCard = addFill(l07b, al('H', { pad: 24, fill: 'ink/900', stroke: 'gold/400', justify: 'SPACE_BETWEEN', align: 'CENTER' }));
  const qrL = al('V', { gap: 8 });
  qrL.appendChild(await mkBadge('DUITNOW QR · SIMULATED', 'Gold'));
  qrL.appendChild(await txt('UTHM EduTourism Merchant QR', 'GameCraft/Body/M Strong', 'base/white'));
  qrL.appendChild(await txt('Scan this QR with any DuitNow-supported app, then click Pay Now.', 'GameCraft/Caption', 'cobalt/100', { width: 460 }));
  qrCard.appendChild(qrL);
  const qrBox7 = al('H', { pad: 10, fill: 'curb/cream', stroke: 'ink/950', align: 'CENTER', justify: 'CENTER' });
  qrBox7.appendChild(mkPixelQR(96));
  qrCard.appendChild(qrBox7);

  addFill(l07b, await mkRichTile({ title: 'Credit / Debit card (Visa / Mastercard)', subtitle: 'Simulated fields for local or international USD39 bookings.', selected: false, icon: 'card' }));
  const cardFields = addFill(l07b, al('V', { pad: 20, gap: 12, fill: 'ink/900', stroke: 'asphalt/600' }));
  addFill(cardFields, await mkInput('Card Number (Simulated)', '4532 •••• •••• 8841', '', 'Default'));
  const cfRow = addFill(cardFields, al('H', { w: 810, gap: 16 }));
  addFill(cfRow, await mkInput('Expiry', '09/29', '', 'Default'));
  addFill(cfRow, await mkInput('CVV', '412', '', 'Default'));

  g07b.appendChild(await buildSummaryCard({ ctaLabel: 'Pay RM245 Now', ctaStyle: 'Secondary', ctaTarget: 'hf08b' }));
  await addFooter(hf07b);
  targetSection.appendChild(hf07b);
  screens.hf07b = hf07b;

  // HF-08B · Payment Processing State (1.5s Verification Screen)
  const hf08b = await createScreenFrame('HF-08B · Payment Processing', COL_X[3], 5400);
  await addNavbar(hf08b, 'hf03');
  const b08b = addFill(hf08b, al('V', { w: 1440, px: 80, py: 120, fill: 'umber/900', align: 'CENTER', justify: 'CENTER' }));
  const procCard = al('V', { w: 680, pad: 44, gap: 20, fill: 'ink/900', stroke: 'asphalt/600', align: 'CENTER' });
  await applyEffect(procCard, 'GameCraft/Pixel/Raised Surface');
  procCard.appendChild(await mkLogoMark());
  procCard.appendChild(await mkBadge('PROCESSING TRANSACTION', 'Blue'));
  procCard.appendChild(await txt('Verifying your payment...', 'GameCraft/Heading/H1', 'base/white', { align: 'CENTER' }));
  procCard.appendChild(await txt('Connecting to Online Banking (FPX · Maybank2u) and holding 5 seat(s) at IsianPadu Studio.', 'GameCraft/Body/M', 'cobalt/100', { width: 560, align: 'CENTER' }));
  procCard.appendChild(mkProgressBar(560, 68, 'cobalt/500'));
  procCard.appendChild(await txt('Please do not close this window (simulated 1.5s verification)...', 'GameCraft/Caption', 'cobalt/100', { align: 'CENTER' }));
  const procNext = await mkButton('Continue to Payment Result', 'Primary', 'Default');
  procCard.appendChild(procNext);
  navLinksRegistry.push({ node: procNext, targetKey: 'hf08' });
  b08b.appendChild(procCard);
  await addFooter(hf08b);
  targetSection.appendChild(hf08b);
  screens.hf08b = hf08b;

  // 6. Auto-arrange 3 neat rows inside "02 · Hi-fi Screens Desktop 1440"
  const row1Keys = ['hf01', 'hf02', 'hf03', 'hf04', 'hf05'];
  const row2Keys = ['hf06', 'hf07', 'hf08', 'hf09', 'hf10'];
  const row3Keys = ['hf04b', 'hf05b', 'hf07b', 'hf08b'];

  const maxH = (keys) => Math.max(...keys.map(k => screens[k].height));
  const r2Y = ROW1_Y + maxH(row1Keys) + 200;
  for (const k of row2Keys) screens[k].y = r2Y;
  const r3Y = r2Y + maxH(row2Keys) + 200;
  for (const k of row3Keys) screens[k].y = r3Y;
  const totalSecH = r3Y + maxH(row3Keys) + 200;
  targetSection.resizeWithoutConstraints(7920, totalSecH);

  // Wire Prototype Transitions
  for (const link of navLinksRegistry) {
    const dest = screens[link.targetKey];
    if (dest && link.node && typeof link.node.setReactionsAsync === 'function') {
      try {
        await link.node.setReactionsAsync([{
          trigger: { type: 'ON_CLICK' },
          actions: [{
            type: 'NODE', destinationId: dest.id, navigation: 'NAVIGATE',
            transition: { type: 'DISSOLVE', easing: { type: 'EASE_IN_AND_OUT' }, duration: 0.2 },
            preserveScrollPosition: false
          }]
        }]);
      } catch (e) {}
    }
  }
  // Auto-advance HF-08B Processing -> HF-08 Status after 1.2s in Present mode!
  try {
    await hf08b.setReactionsAsync([{
      trigger: { type: 'AFTER_TIMEOUT', timeout: 1.2 },
      actions: [{
        type: 'NODE', destinationId: hf08.id, navigation: 'NAVIGATE',
        transition: { type: 'DISSOLVE', easing: { type: 'EASE_IN_AND_OUT' }, duration: 0.25 },
        preserveScrollPosition: false
      }]
    }]);
  } catch (e) {}

  try {
    page.flowStartingPoints = [{ nodeId: hf01.id, name: 'GameCraft Booking Flow' }];
  } catch (e) {}

  // 7. Build Section '03 · User Flow & Sitemap' (UF-1 & UF-2) directly below Hi-Fi Screens
  let ufSection = page.children.find(n => n.type === 'SECTION' && n.name.includes('User Flow'));
  if (!ufSection) {
    ufSection = figma.createSection();
    ufSection.name = '03 · User Flow & Sitemap';
    page.appendChild(ufSection);
  }
  for (const ch of [...ufSection.children]) {
    if (/^UF-[12]/.test(ch.name)) ch.remove();
  }
  ufSection.x = 0;
  ufSection.y = targetSection.y + targetSection.height + 240;

  const uf1Node = figma.createNodeFromSvg("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"2600\" height=\"1200\" viewBox=\"0 0 2600 1200\" fill=\"none\">\n  <title>UF-1 \u00b7 GameCraft User Flow</title>\n  <rect x=\"0\" y=\"0\" width=\"2600\" height=\"1200\" fill=\"#0F1114\"/>\n  <g id=\"Header\">\n  <g id=\"Logo Mark\" transform=\"translate(56,40) scale(2.5)\">\n    <g fill=\"#050A3C\" transform=\"translate(0,2)\"><rect x=\"2\" y=\"2\" width=\"9\" height=\"2\"/><rect x=\"1\" y=\"4\" width=\"3\" height=\"8\"/><rect x=\"2\" y=\"11\" width=\"9\" height=\"2\"/><rect x=\"9\" y=\"7\" width=\"3\" height=\"5\"/><rect x=\"6\" y=\"7\" width=\"6\" height=\"2\"/></g>\n    <g fill=\"#0A2769\" transform=\"translate(0,1)\"><rect x=\"2\" y=\"2\" width=\"9\" height=\"2\"/><rect x=\"1\" y=\"4\" width=\"3\" height=\"8\"/><rect x=\"2\" y=\"11\" width=\"9\" height=\"2\"/><rect x=\"9\" y=\"7\" width=\"3\" height=\"5\"/><rect x=\"6\" y=\"7\" width=\"6\" height=\"2\"/></g>\n    <g fill=\"#2665CB\"><rect x=\"2\" y=\"2\" width=\"9\" height=\"2\"/><rect x=\"1\" y=\"4\" width=\"3\" height=\"8\"/><rect x=\"2\" y=\"11\" width=\"9\" height=\"2\"/><rect x=\"9\" y=\"7\" width=\"3\" height=\"5\"/><rect x=\"6\" y=\"7\" width=\"6\" height=\"2\"/></g>\n    <g fill=\"#81A1D7\"><rect x=\"2\" y=\"2\" width=\"8\" height=\"1\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"6\"/><rect x=\"6\" y=\"7\" width=\"5\" height=\"1\"/></g>\n    <g fill=\"#E6D071\"><rect x=\"13\" y=\"1\" width=\"1\" height=\"3\"/><rect x=\"12\" y=\"2\" width=\"3\" height=\"1\"/></g>\n  </g>\n  <g id=\"Badge/UF-1 \u00b7 USER FLOW\">\n  <rect x=\"112\" y=\"36\" width=\"168\" height=\"28\" fill=\"#E6D071\"/>\n  <text x=\"196.0\" y=\"55\" font-family=\"Pixelify Sans\" font-size=\"13\" font-weight=\"600\" fill=\"#0F1114\" text-anchor=\"middle\">UF-1 \u00b7 USER FLOW</text>\n  </g>\n  <g id=\"Badge/EDUTOURISM @ UTHM \u00b7 GAMECRAFT\">\n  <rect x=\"290\" y=\"36\" width=\"285\" height=\"28\" fill=\"#2665CB\"/>\n  <text x=\"432.5\" y=\"55\" font-family=\"Pixelify Sans\" font-size=\"13\" font-weight=\"600\" fill=\"#FFFFFF\" text-anchor=\"middle\">EDUTOURISM @ UTHM \u00b7 GAMECRAFT</text>\n  </g>\n  <text x=\"112\" y=\"100\" font-family=\"Pixelify Sans\" font-size=\"34\" font-weight=\"700\" fill=\"#FFFFFF\">GameCraft \u2014 End-to-End Booking &amp; Organiser User Flow</text>\n  <text x=\"112\" y=\"126\" font-family=\"Inter\" font-size=\"15\" font-weight=\"400\" fill=\"#B8C2D9\">Covers Brochure QR/Web entry, individual &amp; school group paths, WCAG inline validation, simulated payment failure recovery, E-Ticket, and live FSKTM organiser sync.</text>\n  <rect x=\"1660\" y=\"36\" width=\"884\" height=\"78\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <text x=\"1678\" y=\"60\" font-family=\"Pixelify Sans\" font-size=\"13\" font-weight=\"600\" fill=\"#E6D071\">FLOW LEGEND</text>\n  <rect x=\"1678\" y=\"76\" width=\"16\" height=\"16\" fill=\"#E6D071\"/>\n  <text x=\"1702\" y=\"89\" font-family=\"Inter\" font-size=\"13\" font-weight=\"500\" fill=\"#B8C2D9\">Entry / Output</text>\n  <rect x=\"1828\" y=\"76\" width=\"16\" height=\"16\" fill=\"#2665CB\"/>\n  <text x=\"1852\" y=\"89\" font-family=\"Inter\" font-size=\"13\" font-weight=\"500\" fill=\"#B8C2D9\">Hi-Fi Screen (HF-01..10)</text>\n  <rect x=\"2042\" y=\"76\" width=\"16\" height=\"16\" fill=\"#212026\" stroke=\"#E6D071\" stroke-width=\"2\"/>\n  <text x=\"2066\" y=\"89\" font-family=\"Inter\" font-size=\"13\" font-weight=\"500\" fill=\"#B8C2D9\">Decision Gate</text>\n  <rect x=\"2188\" y=\"76\" width=\"16\" height=\"16\" fill=\"#B33F2E\"/>\n  <text x=\"2212\" y=\"89\" font-family=\"Inter\" font-size=\"13\" font-weight=\"500\" fill=\"#B8C2D9\">Error / Recovery</text>\n  <rect x=\"2354\" y=\"76\" width=\"16\" height=\"16\" fill=\"#336F1F\"/>\n  <text x=\"2378\" y=\"89\" font-family=\"Inter\" font-size=\"13\" font-weight=\"500\" fill=\"#B8C2D9\">Success / Confirmed</text>\n  </g>\n  <rect x=\"48\" y=\"152\" width=\"2504\" height=\"1004\" fill=\"#27221F\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"EditorGridLines\" opacity=\"0.75\">\n    <line x1=\"112\" y1=\"152\" x2=\"112\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"176\" y1=\"152\" x2=\"176\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"240\" y1=\"152\" x2=\"240\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"304\" y1=\"152\" x2=\"304\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"368\" y1=\"152\" x2=\"368\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"432\" y1=\"152\" x2=\"432\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"496\" y1=\"152\" x2=\"496\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"560\" y1=\"152\" x2=\"560\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"624\" y1=\"152\" x2=\"624\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"688\" y1=\"152\" x2=\"688\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"752\" y1=\"152\" x2=\"752\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"816\" y1=\"152\" x2=\"816\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"880\" y1=\"152\" x2=\"880\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"944\" y1=\"152\" x2=\"944\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1008\" y1=\"152\" x2=\"1008\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1072\" y1=\"152\" x2=\"1072\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1136\" y1=\"152\" x2=\"1136\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1200\" y1=\"152\" x2=\"1200\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1264\" y1=\"152\" x2=\"1264\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1328\" y1=\"152\" x2=\"1328\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1392\" y1=\"152\" x2=\"1392\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1456\" y1=\"152\" x2=\"1456\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1520\" y1=\"152\" x2=\"1520\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1584\" y1=\"152\" x2=\"1584\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1648\" y1=\"152\" x2=\"1648\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1712\" y1=\"152\" x2=\"1712\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1776\" y1=\"152\" x2=\"1776\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1840\" y1=\"152\" x2=\"1840\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1904\" y1=\"152\" x2=\"1904\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1968\" y1=\"152\" x2=\"1968\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"2032\" y1=\"152\" x2=\"2032\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"2096\" y1=\"152\" x2=\"2096\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"2160\" y1=\"152\" x2=\"2160\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"2224\" y1=\"152\" x2=\"2224\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"2288\" y1=\"152\" x2=\"2288\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"2352\" y1=\"152\" x2=\"2352\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"2416\" y1=\"152\" x2=\"2416\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"2480\" y1=\"152\" x2=\"2480\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"2544\" y1=\"152\" x2=\"2544\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"216\" x2=\"2552\" y2=\"216\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"280\" x2=\"2552\" y2=\"280\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"344\" x2=\"2552\" y2=\"344\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"408\" x2=\"2552\" y2=\"408\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"472\" x2=\"2552\" y2=\"472\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"536\" x2=\"2552\" y2=\"536\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"600\" x2=\"2552\" y2=\"600\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"664\" x2=\"2552\" y2=\"664\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"728\" x2=\"2552\" y2=\"728\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"792\" x2=\"2552\" y2=\"792\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"856\" x2=\"2552\" y2=\"856\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"920\" x2=\"2552\" y2=\"920\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"984\" x2=\"2552\" y2=\"984\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"1048\" x2=\"2552\" y2=\"1048\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"1112\" x2=\"2552\" y2=\"1112\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n  </g>\n  <text x=\"74\" y=\"188\" font-family=\"Pixelify Sans\" font-size=\"15\" font-weight=\"600\" fill=\"#E6D071\">STAGE 01\u201303 \u00b7 DISCOVERY, SESSION SELECTION &amp; PARTICIPANT REGISTRATION</text>\n  <line x1=\"72\" y1=\"628\" x2=\"2528\" y2=\"628\" stroke=\"#413E3B\" stroke-width=\"2\" stroke-dasharray=\"8 8\"/>\n  <text x=\"74\" y=\"662\" font-family=\"Pixelify Sans\" font-size=\"15\" font-weight=\"600\" fill=\"#E6D071\">STAGE 04\u201305 \u00b7 REVIEW, SIMULATED PAYMENT, ERROR RECOVERY, E-TICKET &amp; ORGANISER SYNC</text>\n  <g>\n    <path d=\"M 280 315 L 340 315\" fill=\"none\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n    <polygon points=\"340,315 329,309 329,321\" fill=\"#E6D071\"/>\n  </g>\n  <g>\n    <path d=\"M 465 390 L 465 458\" fill=\"none\" stroke=\"#81A1D7\" stroke-width=\"2.5\"/>\n    <polygon points=\"465,458 459,447 471,447\" fill=\"#81A1D7\"/>\n  </g>\n  <g>\n    <path d=\"M 590 315 L 660 315\" fill=\"none\" stroke=\"#81A1D7\" stroke-width=\"2.5\"/>\n    <polygon points=\"660,315 649,309 649,321\" fill=\"#81A1D7\"/>\n  </g>\n  <g>\n    <path d=\"M 590 520 L 630 520 L 630 345 L 660 345\" fill=\"none\" stroke=\"#81A1D7\" stroke-width=\"2.5\"/>\n    <polygon points=\"660,345 649,339 649,351\" fill=\"#81A1D7\"/>\n  </g>\n  <g>\n    <path d=\"M 920 315 L 975 315\" fill=\"none\" stroke=\"#81A1D7\" stroke-width=\"2.5\"/>\n    <polygon points=\"975,315 964,309 964,321\" fill=\"#81A1D7\"/>\n  </g>\n  <g>\n    <path d=\"M 1145 315 L 1220 315\" fill=\"none\" stroke=\"#93BB7D\" stroke-width=\"2.5\"/>\n    <polygon points=\"1220,315 1209,309 1209,321\" fill=\"#93BB7D\"/>\n  </g>\n  <rect x=\"1154.0\" y=\"303\" width=\"56\" height=\"24\" fill=\"#336F1F\" stroke=\"#509630\" stroke-width=\"1.5\"/>\n  <text x=\"1182\" y=\"319\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#FFFFFF\" text-anchor=\"middle\">YES</text>\n  <g>\n    <path d=\"M 1060 375 L 1060 458\" fill=\"none\" stroke=\"#B33F2E\" stroke-width=\"2.5\"/>\n    <polygon points=\"1060,458 1054,447 1066,447\" fill=\"#B33F2E\"/>\n  </g>\n  <rect x=\"1015.9\" y=\"403\" width=\"88.2\" height=\"24\" fill=\"#B33F2E\" stroke=\"#B33F2E\" stroke-width=\"1.5\"/>\n  <text x=\"1060\" y=\"419\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#FFFFFF\" text-anchor=\"middle\">NO \u00b7 FULL</text>\n  <g>\n    <path d=\"M 950 515 L 790 515 L 790 390\" fill=\"none\" stroke=\"#B33F2E\" stroke-width=\"2.5\" stroke-dasharray=\"7 5\"/>\n    <polygon points=\"790,390 784,401 796,401\" fill=\"#B33F2E\"/>\n  </g>\n  <rect x=\"789.7\" y=\"503\" width=\"150.6\" height=\"24\" fill=\"#2B1311\" stroke=\"#B33F2E\" stroke-width=\"1.5\"/>\n  <text x=\"865\" y=\"519\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#E3DAC4\" text-anchor=\"middle\">Pick another date</text>\n  <g>\n    <path d=\"M 1490 315 L 1545 315\" fill=\"none\" stroke=\"#81A1D7\" stroke-width=\"2.5\"/>\n    <polygon points=\"1545,315 1534,309 1534,321\" fill=\"#81A1D7\"/>\n  </g>\n  <g>\n    <path d=\"M 1715 315 L 1790 315\" fill=\"none\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n    <polygon points=\"1790,315 1779,309 1779,321\" fill=\"#E6D071\"/>\n  </g>\n  <rect x=\"1692.3\" y=\"278\" width=\"119.39999999999999\" height=\"24\" fill=\"#0F1114\" stroke=\"#E6D071\" stroke-width=\"1.5\"/>\n  <text x=\"1752\" y=\"294\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#E6D071\" text-anchor=\"middle\">Indiv / Group</text>\n  <g>\n    <path d=\"M 2060 315 L 2120 315\" fill=\"none\" stroke=\"#81A1D7\" stroke-width=\"2.5\"/>\n    <polygon points=\"2120,315 2109,309 2109,321\" fill=\"#81A1D7\"/>\n  </g>\n  <g>\n    <path d=\"M 2205 255 L 2205 204 L 1925 204 L 1925 248\" fill=\"none\" stroke=\"#B33F2E\" stroke-width=\"2.5\" stroke-dasharray=\"7 5\"/>\n    <polygon points=\"1925,248 1919,237 1931,237\" fill=\"#B33F2E\"/>\n  </g>\n  <rect x=\"1876.6\" y=\"192\" width=\"376.8\" height=\"24\" fill=\"#2B1311\" stroke=\"#B33F2E\" stroke-width=\"1.5\"/>\n  <text x=\"2065\" y=\"208\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#E3DAC4\" text-anchor=\"middle\">NO \u00b7 Show WCAG Inline Error (curb/red + alert)</text>\n  <g>\n    <path d=\"M 2205 375 L 2205 600 L 240 600 L 240 698\" fill=\"none\" stroke=\"#93BB7D\" stroke-width=\"2.5\"/>\n    <polygon points=\"240,698 234,687 246,687\" fill=\"#93BB7D\"/>\n  </g>\n  <rect x=\"930.2\" y=\"588\" width=\"579.6\" height=\"24\" fill=\"#336F1F\" stroke=\"#509630\" stroke-width=\"1.5\"/>\n  <text x=\"1220\" y=\"604\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#FFFFFF\" text-anchor=\"middle\">YES \u00b7 All required registration fields valid \u2192 Proceed to Review Booking</text>\n  <g>\n    <path d=\"M 175 700 L 175 645 L 120 645 L 120 440 L 645 440 L 645 365 L 660 365\" fill=\"none\" stroke=\"#627498\" stroke-width=\"2.5\" stroke-dasharray=\"7 5\"/>\n    <polygon points=\"660,365 649,359 649,371\" fill=\"#627498\"/>\n  </g>\n  <rect x=\"56.4\" y=\"548\" width=\"127.2\" height=\"24\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"120\" y=\"564\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#B8C2D9\" text-anchor=\"middle\">Edit Jump-Back</text>\n  <g>\n    <path d=\"M 380 770 L 470 770\" fill=\"none\" stroke=\"#93BB7D\" stroke-width=\"2.5\"/>\n    <polygon points=\"470,770 459,764 459,776\" fill=\"#93BB7D\"/>\n  </g>\n  <rect x=\"388.7\" y=\"733\" width=\"72.6\" height=\"24\" fill=\"#336F1F\" stroke=\"#509630\" stroke-width=\"1.5\"/>\n  <text x=\"425\" y=\"749\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#FFFFFF\" text-anchor=\"middle\">Terms \u2713</text>\n  <g>\n    <path d=\"M 740 770 L 810 770\" fill=\"none\" stroke=\"#81A1D7\" stroke-width=\"2.5\"/>\n    <polygon points=\"810,770 799,764 799,776\" fill=\"#81A1D7\"/>\n  </g>\n  <g>\n    <path d=\"M 1070 770 L 1130 770\" fill=\"none\" stroke=\"#81A1D7\" stroke-width=\"2.5\"/>\n    <polygon points=\"1130,770 1119,764 1119,776\" fill=\"#81A1D7\"/>\n  </g>\n  <g>\n    <path d=\"M 1215 830 L 1215 935\" fill=\"none\" stroke=\"#B33F2E\" stroke-width=\"2.5\"/>\n    <polygon points=\"1215,935 1209,924 1221,924\" fill=\"#B33F2E\"/>\n  </g>\n  <rect x=\"1124.1\" y=\"870\" width=\"181.79999999999998\" height=\"24\" fill=\"#B33F2E\" stroke=\"#B33F2E\" stroke-width=\"1.5\"/>\n  <text x=\"1215\" y=\"886\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#FFFFFF\" text-anchor=\"middle\">NO \u00b7 FAILED (FPX-408)</text>\n  <g>\n    <path d=\"M 1075 985 L 605 985 L 605 846\" fill=\"none\" stroke=\"#B33F2E\" stroke-width=\"2.5\" stroke-dasharray=\"7 5\"/>\n    <polygon points=\"605,846 599,857 611,857\" fill=\"#B33F2E\"/>\n  </g>\n  <rect x=\"627.1\" y=\"973\" width=\"415.8\" height=\"24\" fill=\"#2B1311\" stroke=\"#B33F2E\" stroke-width=\"1.5\"/>\n  <text x=\"835\" y=\"989\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#E3DAC4\" text-anchor=\"middle\">Retry / Switch Method \u00b7 Form data &amp; seats preserved</text>\n  <g>\n    <path d=\"M 1300 770 L 1390 770\" fill=\"none\" stroke=\"#93BB7D\" stroke-width=\"2.5\"/>\n    <polygon points=\"1390,770 1379,764 1379,776\" fill=\"#93BB7D\"/>\n  </g>\n  <rect x=\"1317.0\" y=\"733\" width=\"56\" height=\"24\" fill=\"#336F1F\" stroke=\"#509630\" stroke-width=\"1.5\"/>\n  <text x=\"1345\" y=\"749\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#FFFFFF\" text-anchor=\"middle\">YES</text>\n  <g>\n    <path d=\"M 1540 845 L 1540 935\" fill=\"none\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n    <polygon points=\"1540,935 1534,924 1546,924\" fill=\"#E6D071\"/>\n  </g>\n  <g>\n    <path d=\"M 1690 770 L 1785 770\" fill=\"none\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n    <polygon points=\"1785,770 1774,764 1774,776\" fill=\"#E6D071\"/>\n  </g>\n  <rect x=\"1693.9\" y=\"733\" width=\"88.2\" height=\"24\" fill=\"#0F1114\" stroke=\"#E6D071\" stroke-width=\"1.5\"/>\n  <text x=\"1738\" y=\"749\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#E6D071\" text-anchor=\"middle\">Live Sync</text>\n  <g>\n    <path d=\"M 2105 770 L 2195 770\" fill=\"none\" stroke=\"#93BB7D\" stroke-width=\"2.5\"/>\n    <polygon points=\"2195,770 2184,764 2184,776\" fill=\"#93BB7D\"/>\n  </g>\n  <g id=\"START\">\n  <rect x=\"85\" y=\"275\" width=\"198\" height=\"90\" fill=\"#0F1114\"/>\n  <rect x=\"80\" y=\"270\" width=\"198\" height=\"90\" fill=\"#E6D071\" stroke=\"#0F1114\" stroke-width=\"2\"/>\n  <text x=\"179\" y=\"304\" font-family=\"Pixelify Sans\" font-size=\"17\" font-weight=\"700\" fill=\"#0F1114\" text-anchor=\"middle\">START \u00b7 ENTRY</text>\n  <text x=\"179\" y=\"326\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#0F1114\" text-anchor=\"middle\">Brochure QR / Direct Web</text>\n  <text x=\"179\" y=\"344\" font-family=\"Inter\" font-size=\"11\" font-weight=\"500\" fill=\"#27221F\" text-anchor=\"middle\">Replaces SCO@UTHM gap</text>\n  </g>\n  <g id=\"hf01\" class=\"uf-node\" data-screen=\"hf01\">\n  <rect x=\"345\" y=\"253\" width=\"250\" height=\"140\" fill=\"#0F1114\"/>\n  <rect x=\"340\" y=\"248\" width=\"250\" height=\"140\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <rect x=\"342\" y=\"250\" width=\"246\" height=\"30\" fill=\"#2665CB\"/>\n  <text x=\"354\" y=\"270\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">HF-01 \u00b7 HOME</text>\n  <text x=\"354\" y=\"306\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Landing &amp; Value Prop</text>\n  <text x=\"354\" y=\"330\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Hero: From player to creator.</text>\n  <text x=\"354\" y=\"350\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Interactive Unity scene preview</text>\n  <text x=\"354\" y=\"370\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Pricing: RM49 / RM99 / USD39</text>\n  </g>\n  <g id=\"hf02\" class=\"uf-node\" data-screen=\"hf02\">\n  <rect x=\"345\" y=\"465\" width=\"250\" height=\"128\" fill=\"#0F1114\"/>\n  <rect x=\"340\" y=\"460\" width=\"250\" height=\"128\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <rect x=\"342\" y=\"462\" width=\"246\" height=\"30\" fill=\"#114AA7\"/>\n  <text x=\"354\" y=\"482\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">HF-02 \u00b7 PROGRAMME</text>\n  <text x=\"354\" y=\"518\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Syllabus &amp; Policies</text>\n  <text x=\"354\" y=\"542\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 2-day Mon\u2013Tue curriculum</text>\n  <text x=\"354\" y=\"562\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 IsianPadu Studio &amp; PIC info</text>\n  <text x=\"354\" y=\"582\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 FAQ &amp; Cancellation Policy</text>\n  </g>\n  <g id=\"hf03\" class=\"uf-node\" data-screen=\"hf03\">\n  <rect x=\"665\" y=\"253\" width=\"260\" height=\"140\" fill=\"#0F1114\"/>\n  <rect x=\"660\" y=\"248\" width=\"260\" height=\"140\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <rect x=\"662\" y=\"250\" width=\"256\" height=\"30\" fill=\"#2665CB\"/>\n  <text x=\"674\" y=\"270\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">HF-03 \u00b7 STEP 1/5</text>\n  <text x=\"674\" y=\"306\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Choose Session</text>\n  <text x=\"674\" y=\"330\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Filter Mon\u2013Tue 2027 dates</text>\n  <text x=\"674\" y=\"350\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Real-time seat counters</text>\n  <text x=\"674\" y=\"370\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Full sessions disabled</text>\n  </g>\n  <g id=\"Decision/SeatsAvailable\">\n    <polygon points=\"1064,260 1149,319 1064,378 979,319\" fill=\"#0F1114\"/>\n    <polygon points=\"1060,256 1145,315 1060,374 975,315\" fill=\"#212026\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n  <text x=\"1060\" y=\"312\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#E6D071\" text-anchor=\"middle\">Seats</text>\n  <text x=\"1060\" y=\"331\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#E6D071\" text-anchor=\"middle\">Available?</text>\n  </g>\n  <g id=\"Waitlist\">\n  <rect x=\"955\" y=\"465\" width=\"214\" height=\"96\" fill=\"#0F1114\"/>\n  <rect x=\"950\" y=\"460\" width=\"214\" height=\"96\" fill=\"#2B1311\" stroke=\"#B33F2E\" stroke-width=\"2\"/>\n  <text x=\"1057\" y=\"488\" font-family=\"Pixelify Sans\" font-size=\"15\" font-weight=\"700\" fill=\"#E3DAC4\" text-anchor=\"middle\">SESSION FULL</text>\n  <text x=\"1057\" y=\"512\" font-family=\"Inter\" font-size=\"13\" font-weight=\"500\" fill=\"#FFFFFF\" text-anchor=\"middle\">Waitlist via FSKTM PIC</text>\n  <text x=\"1057\" y=\"534\" font-family=\"Inter\" font-size=\"12\" font-weight=\"500\" fill=\"#E6D071\" text-anchor=\"middle\">fakri@uthm.edu.my</text>\n  </g>\n  <g id=\"hf04\" class=\"uf-node\" data-screen=\"hf04\">\n  <rect x=\"1225\" y=\"253\" width=\"270\" height=\"140\" fill=\"#0F1114\"/>\n  <rect x=\"1220\" y=\"248\" width=\"270\" height=\"140\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <rect x=\"1222\" y=\"250\" width=\"266\" height=\"30\" fill=\"#2665CB\"/>\n  <text x=\"1234\" y=\"270\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">HF-04 \u00b7 STEP 2/5</text>\n  <text x=\"1234\" y=\"306\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Participants &amp; Tier</text>\n  <text x=\"1234\" y=\"330\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Individual vs School Group</text>\n  <text x=\"1234\" y=\"350\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 School RM49 / Local RM99</text>\n  <text x=\"1234\" y=\"370\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Int'l USD39 + Seat-cap Qty</text>\n  </g>\n  <g id=\"Decision/BookingMode\">\n    <polygon points=\"1634,260 1719,319 1634,378 1549,319\" fill=\"#0F1114\"/>\n    <polygon points=\"1630,256 1715,315 1630,374 1545,315\" fill=\"#212026\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n  <text x=\"1630\" y=\"312\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#E6D071\" text-anchor=\"middle\">Individual</text>\n  <text x=\"1630\" y=\"331\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#E6D071\" text-anchor=\"middle\">or Group?</text>\n  </g>\n  <g id=\"hf05\" class=\"uf-node\" data-screen=\"hf05\">\n  <rect x=\"1795\" y=\"253\" width=\"270\" height=\"140\" fill=\"#0F1114\"/>\n  <rect x=\"1790\" y=\"248\" width=\"270\" height=\"140\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <rect x=\"1792\" y=\"250\" width=\"266\" height=\"30\" fill=\"#2665CB\"/>\n  <text x=\"1804\" y=\"270\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">HF-05 \u00b7 STEP 3/5</text>\n  <text x=\"1804\" y=\"306\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Registration Details</text>\n  <text x=\"1804\" y=\"330\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Adaptive Teacher / Indiv form</text>\n  <text x=\"1804\" y=\"350\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Visible WCAG top labels</text>\n  <text x=\"1804\" y=\"370\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Inline per-field validation</text>\n  </g>\n  <g id=\"Decision/FormValid\">\n    <polygon points=\"2209,260 2294,319 2209,378 2124,319\" fill=\"#0F1114\"/>\n    <polygon points=\"2205,256 2290,315 2205,374 2120,315\" fill=\"#212026\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n  <text x=\"2205\" y=\"312\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#E6D071\" text-anchor=\"middle\">Form</text>\n  <text x=\"2205\" y=\"331\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#E6D071\" text-anchor=\"middle\">Valid?</text>\n  </g>\n  <g id=\"hf06\" class=\"uf-node\" data-screen=\"hf06\">\n  <rect x=\"105\" y=\"705\" width=\"280\" height=\"142\" fill=\"#0F1114\"/>\n  <rect x=\"100\" y=\"700\" width=\"280\" height=\"142\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <rect x=\"102\" y=\"702\" width=\"276\" height=\"30\" fill=\"#2665CB\"/>\n  <text x=\"114\" y=\"722\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">HF-06 \u00b7 STEP 4/5</text>\n  <text x=\"114\" y=\"758\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Review Booking</text>\n  <text x=\"114\" y=\"782\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Itemized total &amp; seat review</text>\n  <text x=\"114\" y=\"802\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Inline Edit links (HF-03/04/05)</text>\n  <text x=\"114\" y=\"822\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Required policy checkbox</text>\n  </g>\n  <g id=\"hf07\" class=\"uf-node\" data-screen=\"hf07\">\n  <rect x=\"475\" y=\"705\" width=\"270\" height=\"142\" fill=\"#0F1114\"/>\n  <rect x=\"470\" y=\"700\" width=\"270\" height=\"142\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <rect x=\"472\" y=\"702\" width=\"266\" height=\"30\" fill=\"#2665CB\"/>\n  <text x=\"484\" y=\"722\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">HF-07 \u00b7 STEP 5/5</text>\n  <text x=\"484\" y=\"758\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Simulated Payment</text>\n  <text x=\"484\" y=\"782\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Option tiles: FPX / Card / QR</text>\n  <text x=\"484\" y=\"802\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Clear HCI simulation notice</text>\n  <text x=\"484\" y=\"822\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Test toggle: Success / Failure</text>\n  </g>\n  <g id=\"hf08\" class=\"uf-node\" data-screen=\"hf08\">\n  <rect x=\"815\" y=\"705\" width=\"260\" height=\"142\" fill=\"#0F1114\"/>\n  <rect x=\"810\" y=\"700\" width=\"260\" height=\"142\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <rect x=\"812\" y=\"702\" width=\"256\" height=\"30\" fill=\"#114AA7\"/>\n  <text x=\"824\" y=\"722\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">HF-08 \u00b7 STATUS</text>\n  <text x=\"824\" y=\"758\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Payment Status</text>\n  <text x=\"824\" y=\"782\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Animated pixel processing</text>\n  <text x=\"824\" y=\"802\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Branch to Success / Failure</text>\n  <text x=\"824\" y=\"822\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Seat lock verification</text>\n  </g>\n  <g id=\"Decision/PaySuccess\">\n    <polygon points=\"1219,715 1304,774 1219,833 1134,774\" fill=\"#0F1114\"/>\n    <polygon points=\"1215,711 1300,770 1215,829 1130,770\" fill=\"#212026\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n  <text x=\"1215\" y=\"767\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#E6D071\" text-anchor=\"middle\">Payment</text>\n  <text x=\"1215\" y=\"786\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#E6D071\" text-anchor=\"middle\">Success?</text>\n  </g>\n  <g id=\"PaymentFailed\">\n  <rect x=\"1080\" y=\"940\" width=\"274\" height=\"96\" fill=\"#0F1114\"/>\n  <rect x=\"1075\" y=\"935\" width=\"274\" height=\"96\" fill=\"#2B1311\" stroke=\"#B33F2E\" stroke-width=\"2\"/>\n  <text x=\"1212\" y=\"963\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#E3DAC4\" text-anchor=\"middle\">PAYMENT FAILED \u00b7 RECOVERY</text>\n  <text x=\"1212\" y=\"986\" font-family=\"Inter\" font-size=\"13\" font-weight=\"600\" fill=\"#FFFFFF\" text-anchor=\"middle\">Code FPX-408 \u00b7 No charge made</text>\n  <text x=\"1212\" y=\"1008\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#E3DAC4\" text-anchor=\"middle\">Seats held 15m \u00b7 Retry or switch</text>\n  </g>\n  <g id=\"hf09\" class=\"uf-node\" data-screen=\"hf09\">\n  <rect x=\"1395\" y=\"705\" width=\"300\" height=\"142\" fill=\"#E6D071\"/>\n  <rect x=\"1390\" y=\"700\" width=\"300\" height=\"142\" fill=\"#1A1A23\" stroke=\"#E6D071\" stroke-width=\"2\"/>\n  <rect x=\"1392\" y=\"702\" width=\"296\" height=\"30\" fill=\"#E3DAC4\"/>\n  <text x=\"1404\" y=\"722\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#0F1114\">HF-09 \u00b7 CONFIRMATION</text>\n  <text x=\"1404\" y=\"758\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Curb/Cream E-Ticket</text>\n  <text x=\"1404\" y=\"782\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Tactile #E3DAC4 ticket + QR</text>\n  <text x=\"1404\" y=\"802\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Booking ref GC-2026-XXXX</text>\n  <text x=\"1404\" y=\"822\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Day 1 FSKTM check-in guide</text>\n  </g>\n  <g id=\"TicketOutputs\">\n  <rect x=\"1390\" y=\"935\" width=\"300\" height=\"96\" fill=\"#1A1A23\" stroke=\"#E6D071\" stroke-width=\"2\"/>\n  <text x=\"1540\" y=\"964\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#E6D071\" text-anchor=\"middle\">PARTICIPANT EXPORTS</text>\n  <text x=\"1540\" y=\"988\" font-family=\"Inter\" font-size=\"13\" font-weight=\"500\" fill=\"#FFFFFF\" text-anchor=\"middle\">Print / Save PDF E-Ticket</text>\n  <text x=\"1540\" y=\"1010\" font-family=\"Inter\" font-size=\"13\" font-weight=\"500\" fill=\"#B8C2D9\" text-anchor=\"middle\">Download Calendar Invite (.ics)</text>\n  </g>\n  <g id=\"hf10\" class=\"uf-node\" data-screen=\"hf10\">\n  <rect x=\"1790\" y=\"705\" width=\"320\" height=\"142\" fill=\"#0F1114\"/>\n  <rect x=\"1785\" y=\"700\" width=\"320\" height=\"142\" fill=\"#1A1A23\" stroke=\"#E6D071\" stroke-width=\"2\"/>\n  <rect x=\"1787\" y=\"702\" width=\"316\" height=\"30\" fill=\"#E6D071\"/>\n  <text x=\"1799\" y=\"722\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#0F1114\">HF-10 \u00b7 ORGANISER (OPT)</text>\n  <text x=\"1799\" y=\"758\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">FSKTM PIC Dashboard</text>\n  <text x=\"1799\" y=\"782\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Live KPIs &amp; seat capacity bars</text>\n  <text x=\"1799\" y=\"802\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 New booking auto-synced live</text>\n  <text x=\"1799\" y=\"822\" font-family=\"Inter\" font-size=\"13\" font-weight=\"400\" fill=\"#B8C2D9\">\u2022 Filter, toggle status &amp; CSV</text>\n  </g>\n  <g id=\"END\">\n  <rect x=\"2200\" y=\"725\" width=\"290\" height=\"96\" fill=\"#0F1114\"/>\n  <rect x=\"2195\" y=\"720\" width=\"290\" height=\"96\" fill=\"#336F1F\" stroke=\"#93BB7D\" stroke-width=\"2.5\"/>\n  <text x=\"2340\" y=\"754\" font-family=\"Pixelify Sans\" font-size=\"17\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">END \u00b7 READY FOR DAY 1</text>\n  <text x=\"2340\" y=\"778\" font-family=\"Inter\" font-size=\"13\" font-weight=\"600\" fill=\"#FFFFFF\" text-anchor=\"middle\">Check-in at IsianPadu Studio</text>\n  <text x=\"2340\" y=\"798\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#E3DAC4\" text-anchor=\"middle\">FSKTM, UTHM \u00b7 Mon 8.45 AM</text>\n  </g>\n</svg>\n");
  uf1Node.name = 'UF-1 · User Flow';
  uf1Node.x = 120;
  uf1Node.y = 180;
  ufSection.appendChild(uf1Node);

  const uf2Node = figma.createNodeFromSvg("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1800\" height=\"1200\" viewBox=\"0 0 1800 1200\" fill=\"none\">\n  <title>UF-2 \u00b7 GameCraft Sitemap &amp; Information Architecture</title>\n  <rect x=\"0\" y=\"0\" width=\"1800\" height=\"1200\" fill=\"#0F1114\"/>\n  <g id=\"Header\">\n  <g id=\"Logo Mark\" transform=\"translate(56,40) scale(2.5)\">\n    <g fill=\"#050A3C\" transform=\"translate(0,2)\"><rect x=\"2\" y=\"2\" width=\"9\" height=\"2\"/><rect x=\"1\" y=\"4\" width=\"3\" height=\"8\"/><rect x=\"2\" y=\"11\" width=\"9\" height=\"2\"/><rect x=\"9\" y=\"7\" width=\"3\" height=\"5\"/><rect x=\"6\" y=\"7\" width=\"6\" height=\"2\"/></g>\n    <g fill=\"#0A2769\" transform=\"translate(0,1)\"><rect x=\"2\" y=\"2\" width=\"9\" height=\"2\"/><rect x=\"1\" y=\"4\" width=\"3\" height=\"8\"/><rect x=\"2\" y=\"11\" width=\"9\" height=\"2\"/><rect x=\"9\" y=\"7\" width=\"3\" height=\"5\"/><rect x=\"6\" y=\"7\" width=\"6\" height=\"2\"/></g>\n    <g fill=\"#2665CB\"><rect x=\"2\" y=\"2\" width=\"9\" height=\"2\"/><rect x=\"1\" y=\"4\" width=\"3\" height=\"8\"/><rect x=\"2\" y=\"11\" width=\"9\" height=\"2\"/><rect x=\"9\" y=\"7\" width=\"3\" height=\"5\"/><rect x=\"6\" y=\"7\" width=\"6\" height=\"2\"/></g>\n    <g fill=\"#81A1D7\"><rect x=\"2\" y=\"2\" width=\"8\" height=\"1\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"6\"/><rect x=\"6\" y=\"7\" width=\"5\" height=\"1\"/></g>\n    <g fill=\"#E6D071\"><rect x=\"13\" y=\"1\" width=\"1\" height=\"3\"/><rect x=\"12\" y=\"2\" width=\"3\" height=\"1\"/></g>\n  </g>\n  <g id=\"Badge/UF-2 \u00b7 SITEMAP\">\n  <rect x=\"112\" y=\"36\" width=\"150\" height=\"28\" fill=\"#E6D071\"/>\n  <text x=\"187.0\" y=\"55\" font-family=\"Pixelify Sans\" font-size=\"13\" font-weight=\"600\" fill=\"#0F1114\" text-anchor=\"middle\">UF-2 \u00b7 SITEMAP</text>\n  </g>\n  <g id=\"Badge/INFORMATION ARCHITECTURE\">\n  <rect x=\"272\" y=\"36\" width=\"240\" height=\"28\" fill=\"#2665CB\"/>\n  <text x=\"392.0\" y=\"55\" font-family=\"Pixelify Sans\" font-size=\"13\" font-weight=\"600\" fill=\"#FFFFFF\" text-anchor=\"middle\">INFORMATION ARCHITECTURE</text>\n  </g>\n  <text x=\"112\" y=\"100\" font-family=\"Pixelify Sans\" font-size=\"34\" font-weight=\"700\" fill=\"#FFFFFF\">GameCraft \u2014 Website Sitemap &amp; Screen Hierarchy</text>\n  <text x=\"112\" y=\"126\" font-family=\"Inter\" font-size=\"15\" font-weight=\"400\" fill=\"#B8C2D9\">Complete 4-pillar navigation tree mapping all 10 Desktop 1440 Hi-Fi screens, interactive states, and downloadable deliverables.</text>\n  </g>\n  <rect x=\"48\" y=\"152\" width=\"1704\" height=\"1004\" fill=\"#27221F\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"EditorGridLines\" opacity=\"0.75\">\n    <line x1=\"112\" y1=\"152\" x2=\"112\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"176\" y1=\"152\" x2=\"176\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"240\" y1=\"152\" x2=\"240\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"304\" y1=\"152\" x2=\"304\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"368\" y1=\"152\" x2=\"368\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"432\" y1=\"152\" x2=\"432\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"496\" y1=\"152\" x2=\"496\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"560\" y1=\"152\" x2=\"560\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"624\" y1=\"152\" x2=\"624\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"688\" y1=\"152\" x2=\"688\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"752\" y1=\"152\" x2=\"752\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"816\" y1=\"152\" x2=\"816\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"880\" y1=\"152\" x2=\"880\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"944\" y1=\"152\" x2=\"944\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1008\" y1=\"152\" x2=\"1008\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1072\" y1=\"152\" x2=\"1072\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1136\" y1=\"152\" x2=\"1136\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1200\" y1=\"152\" x2=\"1200\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1264\" y1=\"152\" x2=\"1264\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1328\" y1=\"152\" x2=\"1328\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1392\" y1=\"152\" x2=\"1392\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1456\" y1=\"152\" x2=\"1456\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1520\" y1=\"152\" x2=\"1520\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1584\" y1=\"152\" x2=\"1584\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1648\" y1=\"152\" x2=\"1648\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"1712\" y1=\"152\" x2=\"1712\" y2=\"1156\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"216\" x2=\"1752\" y2=\"216\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"280\" x2=\"1752\" y2=\"280\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"344\" x2=\"1752\" y2=\"344\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"408\" x2=\"1752\" y2=\"408\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"472\" x2=\"1752\" y2=\"472\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"536\" x2=\"1752\" y2=\"536\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"600\" x2=\"1752\" y2=\"600\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"664\" x2=\"1752\" y2=\"664\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"728\" x2=\"1752\" y2=\"728\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"792\" x2=\"1752\" y2=\"792\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"856\" x2=\"1752\" y2=\"856\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"920\" x2=\"1752\" y2=\"920\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"984\" x2=\"1752\" y2=\"984\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"1048\" x2=\"1752\" y2=\"1048\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n    <line x1=\"48\" y1=\"1112\" x2=\"1752\" y2=\"1112\" stroke=\"#2E281E\" stroke-width=\"1\"/>\n  </g>\n  <g id=\"Root\">\n  <rect x=\"686\" y=\"202\" width=\"440\" height=\"92\" fill=\"#E6D071\"/>\n  <rect x=\"680\" y=\"196\" width=\"440\" height=\"92\" fill=\"#1A1A23\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n  <text x=\"900\" y=\"232\" font-family=\"Pixelify Sans\" font-size=\"24\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">0.0 \u00b7 GameCraft Website</text>\n  <text x=\"900\" y=\"260\" font-family=\"Inter\" font-size=\"13\" font-weight=\"500\" fill=\"#E6D071\" text-anchor=\"middle\">EduTourism @ UTHM \u00b7 Promotion, Booking &amp; Organiser Portal</text>\n  </g>\n  <path d=\"M 900 288 L 900 330 M 270 330 L 1530 330\" fill=\"none\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n  <g>\n    <path d=\"M 270 330 L 270 372\" fill=\"none\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n    <polygon points=\"270,372 264,361 276,361\" fill=\"#E6D071\"/>\n  </g>\n  <g>\n    <path d=\"M 690 330 L 690 372\" fill=\"none\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n    <polygon points=\"690,372 684,361 696,361\" fill=\"#E6D071\"/>\n  </g>\n  <g>\n    <path d=\"M 1110 330 L 1110 372\" fill=\"none\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n    <polygon points=\"1110,372 1104,361 1116,361\" fill=\"#E6D071\"/>\n  </g>\n  <g>\n    <path d=\"M 1530 330 L 1530 372\" fill=\"none\" stroke=\"#E6D071\" stroke-width=\"2.5\"/>\n    <polygon points=\"1530,372 1524,361 1536,361\" fill=\"#E6D071\"/>\n  </g>\n  <g id=\"hf01\" class=\"uf-node\" data-screen=\"hf01\">\n  <rect x=\"95\" y=\"381\" width=\"360\" height=\"92\" fill=\"#0F1114\"/>\n  <rect x=\"90\" y=\"376\" width=\"360\" height=\"92\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <rect x=\"92\" y=\"378\" width=\"356\" height=\"30\" fill=\"#2665CB\"/>\n  <text x=\"104\" y=\"398\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">1.0 \u00b7 HOME</text>\n  <text x=\"104\" y=\"434\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Landing Page (HF-01)</text>\n  </g>\n  <line x1=\"112\" y1=\"468\" x2=\"112\" y2=\"874\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <line x1=\"112\" y1=\"530\" x2=\"132\" y2=\"530\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/1.1 Hero &amp; Unity Preview\">\n  <rect x=\"132\" y=\"496\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"146\" y=\"523\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">1.1 Hero &amp; Unity Preview</text>\n  <text x=\"146\" y=\"546\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Interactive scene play/stop + quick facts</text>\n  </g>\n  <line x1=\"112\" y1=\"616\" x2=\"132\" y2=\"616\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/1.2 4-Step Pipeline\">\n  <rect x=\"132\" y=\"582\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"146\" y=\"609\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">1.2 4-Step Pipeline</text>\n  <text x=\"146\" y=\"632\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Unity Learn, Objects, Movement, Prototype</text>\n  </g>\n  <line x1=\"112\" y1=\"702\" x2=\"132\" y2=\"702\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/1.3 Pricing Categories\">\n  <rect x=\"132\" y=\"668\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"146\" y=\"695\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">1.3 Pricing Categories</text>\n  <text x=\"146\" y=\"718\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">School RM49 \u00b7 Local RM99 \u00b7 Int'l USD39</text>\n  </g>\n  <line x1=\"112\" y1=\"788\" x2=\"132\" y2=\"788\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/1.4 School Group Banner\">\n  <rect x=\"132\" y=\"754\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"146\" y=\"781\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">1.4 School Group Banner</text>\n  <text x=\"146\" y=\"804\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Fast-track 10\u201330 seat booking CTA</text>\n  </g>\n  <line x1=\"112\" y1=\"874\" x2=\"132\" y2=\"874\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/1.5 Global Footer\">\n  <rect x=\"132\" y=\"840\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"146\" y=\"867\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">1.5 Global Footer</text>\n  <text x=\"146\" y=\"890\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">SDG 11\u201315, Venue &amp; PIC contact</text>\n  </g>\n  <g id=\"hf02\" class=\"uf-node\" data-screen=\"hf02\">\n  <rect x=\"515\" y=\"381\" width=\"360\" height=\"92\" fill=\"#0F1114\"/>\n  <rect x=\"510\" y=\"376\" width=\"360\" height=\"92\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <rect x=\"512\" y=\"378\" width=\"356\" height=\"30\" fill=\"#114AA7\"/>\n  <text x=\"524\" y=\"398\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">2.0 \u00b7 PROGRAMME</text>\n  <text x=\"524\" y=\"434\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">Programme Details (HF-02)</text>\n  </g>\n  <line x1=\"532\" y1=\"468\" x2=\"532\" y2=\"874\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <line x1=\"532\" y1=\"530\" x2=\"552\" y2=\"530\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/2.1 2-Day Curriculum\">\n  <rect x=\"552\" y=\"496\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"566\" y=\"523\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">2.1 2-Day Curriculum</text>\n  <text x=\"566\" y=\"546\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Day 1 Mon &amp; Day 2 Tue schedule</text>\n  </g>\n  <line x1=\"532\" y1=\"616\" x2=\"552\" y2=\"616\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/2.2 Outcomes &amp; Included\">\n  <rect x=\"552\" y=\"582\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"566\" y=\"609\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">2.2 Outcomes &amp; Included</text>\n  <text x=\"566\" y=\"632\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">4 outcomes + campus PC &amp; cert</text>\n  </g>\n  <line x1=\"532\" y1=\"702\" x2=\"552\" y2=\"702\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/2.3 Venue &amp; PIC Card\">\n  <rect x=\"552\" y=\"668\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"566\" y=\"695\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">2.3 Venue &amp; PIC Card</text>\n  <text x=\"566\" y=\"718\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">IsianPadu Studio, FSKTM \u00b7 Mr. Fakri</text>\n  </g>\n  <line x1=\"532\" y1=\"788\" x2=\"552\" y2=\"788\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/2.4 SDG Mapping\">\n  <rect x=\"552\" y=\"754\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"566\" y=\"781\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">2.4 SDG Mapping</text>\n  <text x=\"566\" y=\"804\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">UNESCO-IHP Ecohydrology SDG 11\u201315</text>\n  </g>\n  <line x1=\"532\" y1=\"874\" x2=\"552\" y2=\"874\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/2.5 FAQ &amp; Policies\">\n  <rect x=\"552\" y=\"840\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"566\" y=\"867\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">2.5 FAQ &amp; Policies</text>\n  <text x=\"566\" y=\"890\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Eligibility, laptops, 7-day reschedule</text>\n  </g>\n  <g id=\"hf03\" class=\"uf-node\" data-screen=\"hf03\">\n  <rect x=\"935\" y=\"381\" width=\"360\" height=\"92\" fill=\"#0F1114\"/>\n  <rect x=\"930\" y=\"376\" width=\"360\" height=\"92\" fill=\"#1A1A23\" stroke=\"#E6D071\" stroke-width=\"2\"/>\n  <rect x=\"932\" y=\"378\" width=\"356\" height=\"30\" fill=\"#E6D071\"/>\n  <text x=\"944\" y=\"398\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#0F1114\">3.0 \u00b7 BOOKING FLOW</text>\n  <text x=\"944\" y=\"434\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">5-Step Checkout (HF-03..09)</text>\n  </g>\n  <line x1=\"952\" y1=\"468\" x2=\"952\" y2=\"1046\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <line x1=\"952\" y1=\"530\" x2=\"972\" y2=\"530\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/3.1 Choose Session (HF-03)\" class=\"uf-node\" data-screen=\"hf03\">\n  <rect x=\"972\" y=\"496\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"986\" y=\"523\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">3.1 Choose Session (HF-03)</text>\n  <text x=\"986\" y=\"546\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Mon\u2013Tue dates, filters &amp; live seats</text>\n  </g>\n  <line x1=\"952\" y1=\"616\" x2=\"972\" y2=\"616\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/3.2 Participants &amp; Tier (HF-04)\" class=\"uf-node\" data-screen=\"hf04\">\n  <rect x=\"972\" y=\"582\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"986\" y=\"609\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">3.2 Participants &amp; Tier (HF-04)</text>\n  <text x=\"986\" y=\"632\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Individual/Group, category &amp; qty</text>\n  </g>\n  <line x1=\"952\" y1=\"702\" x2=\"972\" y2=\"702\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/3.3 Registration Details (HF-05)\" class=\"uf-node\" data-screen=\"hf05\">\n  <rect x=\"972\" y=\"668\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"986\" y=\"695\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">3.3 Registration Details (HF-05)</text>\n  <text x=\"986\" y=\"718\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Adaptive form + WCAG error states</text>\n  </g>\n  <line x1=\"952\" y1=\"788\" x2=\"972\" y2=\"788\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/3.4 Review Booking (HF-06)\" class=\"uf-node\" data-screen=\"hf06\">\n  <rect x=\"972\" y=\"754\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"986\" y=\"781\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">3.4 Review Booking (HF-06)</text>\n  <text x=\"986\" y=\"804\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Edit jump-backs + policy checkbox</text>\n  </g>\n  <line x1=\"952\" y1=\"874\" x2=\"972\" y2=\"874\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/3.5 Payment (HF-07)\" class=\"uf-node\" data-screen=\"hf07\">\n  <rect x=\"972\" y=\"840\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"986\" y=\"867\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">3.5 Payment (HF-07)</text>\n  <text x=\"986\" y=\"890\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">FPX / Card / DuitNow QR (sim)</text>\n  </g>\n  <line x1=\"952\" y1=\"960\" x2=\"972\" y2=\"960\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/3.6 Payment Status (HF-08)\" class=\"uf-node\" data-screen=\"hf08\">\n  <rect x=\"972\" y=\"926\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"986\" y=\"953\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">3.6 Payment Status (HF-08)</text>\n  <text x=\"986\" y=\"976\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Processing \u2192 Success / Failed</text>\n  </g>\n  <line x1=\"952\" y1=\"1046\" x2=\"972\" y2=\"1046\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/3.7 E-Ticket Confirm (HF-09)\" class=\"uf-node\" data-screen=\"hf09\">\n  <rect x=\"972\" y=\"1012\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"986\" y=\"1039\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">3.7 E-Ticket Confirm (HF-09)</text>\n  <text x=\"986\" y=\"1062\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Cream ticket, QR, PDF &amp; .ics</text>\n  </g>\n  <g id=\"hf10\" class=\"uf-node\" data-screen=\"hf10\">\n  <rect x=\"1355\" y=\"381\" width=\"360\" height=\"92\" fill=\"#0F1114\"/>\n  <rect x=\"1350\" y=\"376\" width=\"360\" height=\"92\" fill=\"#1A1A23\" stroke=\"#509630\" stroke-width=\"2\"/>\n  <rect x=\"1352\" y=\"378\" width=\"356\" height=\"30\" fill=\"#336F1F\"/>\n  <text x=\"1364\" y=\"398\" font-family=\"Pixelify Sans\" font-size=\"14\" font-weight=\"700\" fill=\"#FFFFFF\">4.0 \u00b7 ORGANISER</text>\n  <text x=\"1364\" y=\"434\" font-family=\"Pixelify Sans\" font-size=\"19\" font-weight=\"600\" fill=\"#FFFFFF\">PIC Dashboard (HF-10)</text>\n  </g>\n  <line x1=\"1372\" y1=\"468\" x2=\"1372\" y2=\"874\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <line x1=\"1372\" y1=\"530\" x2=\"1392\" y2=\"530\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/4.1 Live KPI Cards\">\n  <rect x=\"1392\" y=\"496\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"1406\" y=\"523\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">4.1 Live KPI Cards</text>\n  <text x=\"1406\" y=\"546\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Bookings, seats, revenue, pending</text>\n  </g>\n  <line x1=\"1372\" y1=\"616\" x2=\"1392\" y2=\"616\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/4.2 Capacity Monitor\">\n  <rect x=\"1392\" y=\"582\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"1406\" y=\"609\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">4.2 Capacity Monitor</text>\n  <text x=\"1406\" y=\"632\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">4 session progress bars synced live</text>\n  </g>\n  <line x1=\"1372\" y1=\"702\" x2=\"1392\" y2=\"702\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/4.3 Bookings Table\">\n  <rect x=\"1392\" y=\"668\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"1406\" y=\"695\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">4.3 Bookings Table</text>\n  <text x=\"1406\" y=\"718\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Searchable ref, school &amp; contact</text>\n  </g>\n  <line x1=\"1372\" y1=\"788\" x2=\"1392\" y2=\"788\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/4.4 Status Manager\">\n  <rect x=\"1392\" y=\"754\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"1406\" y=\"781\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">4.4 Status Manager</text>\n  <text x=\"1406\" y=\"804\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Confirmed / Pending / Cancelled</text>\n  </g>\n  <line x1=\"1372\" y1=\"874\" x2=\"1392\" y2=\"874\" stroke=\"#413E3B\" stroke-width=\"2\"/>\n  <g id=\"Node/4.5 CSV Roster Export\">\n  <rect x=\"1392\" y=\"840\" width=\"318\" height=\"68\" fill=\"#1A1A23\" stroke=\"#413E3B\" stroke-width=\"1.5\"/>\n  <text x=\"1406\" y=\"867\" font-family=\"Inter\" font-size=\"14\" font-weight=\"600\" fill=\"#FFFFFF\">4.5 CSV Roster Export</text>\n  <text x=\"1406\" y=\"890\" font-family=\"Inter\" font-size=\"12\" font-weight=\"400\" fill=\"#B8C2D9\">Download attendance sheet (.csv)</text>\n  </g>\n</svg>\n");
  uf2Node.name = 'UF-2 · Sitemap';
  uf2Node.x = 2840;
  uf2Node.y = 180;
  ufSection.appendChild(uf2Node);

  ufSection.resizeWithoutConstraints(4760, 1520);
  figma.viewport.scrollAndZoomIntoView(Object.values(screens));
  figma.notify('✅ Built 14 GameCraft Hi-Fi screens (100% 1:1 with index.html) + User Flow!');
  figma.closePlugin();
}

run().catch((err) => {
  figma.notify('❌ GameCraft Plugin Error: ' + (err && err.message ? err.message : String(err)), { error: true });
  figma.closePlugin();
});
