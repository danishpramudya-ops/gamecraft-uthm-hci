/* GameCraft — EduTourism @ UTHM
 * Interactive 10-Screen High-Fidelity HCI Prototype (HF-01 through HF-10)
 * 1:1 aligned with Figma MAIN DESIGN · SYLE GUIDE (SG-1..SG-5) & GameCraft PDF brochure.
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. EXACT SG-1 PIXEL LOGO MARK (3-Layer Sprite-Stacked "G" + Gold "+")
  // =========================================================================
  function renderLogoMark(size) {
    var s = size || 40;
    // Pixel G shape on a 16x16 crisp grid, stacked at offsets (0,2), (0,1), (0,0)
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">' +
        // Layer 3 · cobalt/950 (#050A3C) — bottom depth
        '<g fill="#050A3C" transform="translate(0, 2)">' +
          '<rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/>' +
          '<rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/>' +
          '<rect x="6" y="7" width="6" height="2"/>' +
        '</g>' +
        // Layer 2 · cobalt/800 (#0A2769) — mid bevel
        '<g fill="#0A2769" transform="translate(0, 1)">' +
          '<rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/>' +
          '<rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/>' +
          '<rect x="6" y="7" width="6" height="2"/>' +
        '</g>' +
        // Layer 1 · cobalt/500 (#2665CB) — front face
        '<g fill="#2665CB">' +
          '<rect x="2" y="2" width="9" height="2"/><rect x="1" y="4" width="3" height="8"/>' +
          '<rect x="2" y="11" width="9" height="2"/><rect x="9" y="7" width="3" height="5"/>' +
          '<rect x="6" y="7" width="6" height="2"/>' +
        '</g>' +
        // Highlight · cobalt/300 (#81A1D7)
        '<g fill="#81A1D7">' +
          '<rect x="2" y="2" width="8" height="1"/><rect x="1" y="4" width="1" height="6"/>' +
          '<rect x="6" y="7" width="5" height="1"/>' +
        '</g>' +
        // Plus spark · gold/400 (#E6D071)
        '<g fill="#E6D071">' +
          '<rect x="13" y="1" width="1" height="3"/><rect x="12" y="2" width="3" height="1"/>' +
        '</g>' +
      '</svg>'
    );
  }

  // =========================================================================
  // 2. SG-5 PIXEL ICON SET (12x12 Crisp Grid rendered at 20px / 24px)
  // =========================================================================
  var PIXEL_ICONS = {
    'arrow-right': '<path d="M2 5h6V3h1v1h1v1h1v2h-1v1H9v1H8V7H2V5z"/>',
    'arrow-left':  '<path d="M10 5H4V3H3v1H2v1H1v2h1v1h1v1h1V7h6V5z"/>',
    'chevron-down':'<path d="M2 4h2v1h1v1h2V5h1V4h2v2H9v1H8v1H7v1H5V8H4V7H3V6H2V4z"/>',
    'chevron-up':  '<path d="M2 8h2V7h1V6h2v1h1v1h2V6H9V5H8V4H7V3H5v1H4v1H3v1H2v2z"/>',
    'check':       '<path d="M9 3h2v2h-1v1H9v1H8v1H7v1H6v1H4V9H3V8H2V6h2v1h1v1h1V7h1V6h1V5h1V3z"/>',
    'alert':       '<path d="M5 1h2v2h1v2h1v2h1v2h1v2H1V9h1V7h1V5h1V3h1V1zm0 4v3h2V5H5zm0 4v1h2V9H5z"/>',
    'info':        '<path d="M2 1h8v1h1v8h-1v1H2v-1H1V2h1V1zm3 2v1h2V3H5zm0 2v4h2V5H5z"/>',
    'calendar':    '<path d="M3 1h1v1h4V1h1v1h2v9H1V2h2V1zm-1 4v5h8V5H2zm1 1h2v2H3V6zm3 0h2v2H6V6z"/>',
    'clock':       '<path d="M3 1h6v1h1v1h1v6h-1v1H9v1H3v-1H2V9H1V3h1V2h1V1zm0 2v6h6V3H3zm2 1h1v2h2v1H5V4z"/>',
    'pin':         '<path d="M4 1h4v1h1v4H8v2H7v2H5V8H4V6H3V2h1V1zm1 2v2h2V3H5z"/>',
    'user':        '<path d="M4 1h4v4H4V1zM2 7h8v1h1v3H1V8h1V7z"/>',
    'users':       '<path d="M2 2h3v3H2V2zm5 0h3v3H7V2zM1 7h5v4H1V7zm5 0h5v4H6V7z"/>',
    'school':      '<path d="M5 1h2v1h2v1h2v2H1V3h2V2h2V1zM2 6h8v5H7V8H5v3H2V6z"/>',
    'globe':       '<path d="M3 1h6v1h1v1h1v6h-1v1H9v1H3v-1H2V9H1V3h1V2h1V1zm0 2v2h2V3H3zm3 0v2h3V3H6zM3 6v3h2V6H3zm3 0v3h3V6H6z"/>',
    'gamepad':     '<path d="M2 3h8v1h1v5H9V8H3v1H1V4h1V3zm1 2v1H2v1h1v1h1V7h1V6H4V5H3zm5 0v1h1V5H8zm1 1v1h1V6H9z"/>',
    'layers':      '<path d="M5 1h2v1h2v1h2v2H9v1H7v1H5V6H3V5H1V3h2V2h2V1zM1 7h2v1h2v1h2V8h2V7h2v2H9v1H7v1H5v-1H3V9H1V7z"/>',
    'terminal':    '<path d="M1 2h10v8H1V2zm1 1v6h8V3H2zm1 1h1v1h1v1H4v1H3V6h1V5H3V4zm3 3h3v1H6V7z"/>',
    'trophy':      '<path d="M3 1h6v1h2v3H9v1H8v2H7v1h2v2H3V9h2V8H4V6H3V5H1V2h2V1zm1 2v2h4V3H4z"/>',
    'bank':        '<path d="M5 1h2v1h2v1h2v1H1V3h2V2h2V1zM2 5h2v4H2V5zm3 0h2v4H5V5zm3 0h2v4H8V5zM1 10h10v1H1v-1z"/>',
    'card':        '<path d="M1 2h10v8H1V2zm1 1v1h8V3H2zm0 3v3h8V6H2zm1 1h3v1H3V7z"/>',
    'qr':          '<path d="M1 1h4v4H1V1zm1 1v2h2V2H2zm5-1h4v4H7V1zm1 1v2h2V2H8zM1 7h4v4H1V7zm1 1v2h2V8H2zm5-1h2v2H7V7zm2 2h2v2H9V9zm0-2h2v1H9V7zm-2 3h1v1H7v-1z"/>',
    'wallet':      '<path d="M1 2h9v2h1v6H1V2zm1 2v5h8V4H2zm5 2h2v1H7V6z"/>',
    'ticket':      '<path d="M1 3h10v2H9v2h2v2H1V7h2V5H1V3zm3 2v2h4V5H4z"/>',
    'download':    '<path d="M5 1h2v5h2v1H8v1H7v1H5V8H4V7H3V6h2V1zM1 10h10v1H1v-1z"/>',
    'edit':        '<path d="M8 1h2v2H9v1H8v1H7v1H6v1H5v1H4v1H2V7h1V6h1V5h1V4h1V3h1V2h1V1zM1 10h10v1H1v-1z"/>',
    'lock':        '<path d="M4 1h4v1h1v3h1v6H2V5h1V2h1V1zm1 2v2h2V3H5zm0 4v2h2V7H5z"/>',
    'mail':        '<path d="M1 2h10v8H1V2zm1 1v1h1v1h2v1h2V5h2V4h1V3H2zm0 2v4h8V5H9v1H7v1H5V6H3V5H2z"/>',
    'phone':       '<path d="M3 1h6v10H3V1zm1 1v6h4V2H4zm1 7v1h2V9H5z"/>',
    'plus':        '<path d="M5 2h2v3h3v2H7v3H5V7H2V5h3V2z"/>',
    'minus':       '<path d="M2 5h8v2H2V5z"/>',
    'play':        '<path d="M3 2h2v1h2v1h2v1h1v2H9v1H7v1H5v1H3V2z"/>',
    'leaf':        '<path d="M6 1h5v5h-1v2H9v1H7v1H4v1H2V9h1V7h1V5h1V3h1V1z"/>',
    'star':        '<path d="M5 1h2v3h3v2H8v2h1v3H7V9H5v2H3V8h1V6H2V4h3V1z"/>',
    'flag':        '<path d="M2 1h1v10H2V1zm1 1h7v5H3V2z"/>',
    'close':       '<path d="M2 2h2v1h1v1h2V3h1V2h2v2H9v1H8v2h1v1h1v2H8V9H7V8H5v1H4v1H2V8h1V7h1V5H3V4H2V2z"/>'
  };

  function icon(name, color, size) {
    var path = PIXEL_ICONS[name] || PIXEL_ICONS['info'];
    var c = color || 'currentColor';
    var sz = size || 18;
    return (
      '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 12 12" fill="' + c + '" shape-rendering="crispEdges" aria-hidden="true" style="flex-shrink:0;">' +
        path +
      '</svg>'
    );
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // 3. DATA MODEL (Grounded in Official GameCraft PDF & GROUP PROJECT HCI.docx)
  // =========================================================================
  var CATEGORIES = {
    school: {
      id: 'school',
      name: 'School Student',
      badge: 'BEST FOR SCHOOLS',
      badgeTone: 'gold',
      currency: 'RM',
      price: 49,
      unit: 'RM49 / participant',
      eligibility: 'Primary or secondary school students (individual or school-coordinated group). Requires school name & teacher contact for group bookings.',
      icon: 'school'
    },
    local: {
      id: 'local',
      name: 'Local Participant',
      badge: 'MALAYSIAN',
      badgeTone: 'blue',
      currency: 'RM',
      price: 99,
      unit: 'RM99 / participant',
      eligibility: 'Malaysian citizens, university students, and local residents aged 13+. Includes campus lab access & certificate.',
      icon: 'user'
    },
    international: {
      id: 'international',
      name: 'International Visitor',
      badge: 'EDUTOURISM',
      badgeTone: 'outline',
      currency: 'USD',
      price: 39,
      unit: 'USD39 / participant',
      eligibility: 'International EduTourism visitors & exchange students. Includes English guidance, Unity assets, and official UTHM certificate.',
      icon: 'globe'
    }
  };

  var INITIAL_SESSIONS = [
    {
      id: 'sess-jan18',
      code: 'GC-2027-01',
      dates: 'Mon 18 – Tue 19 Jan 2027',
      month: 'Jan 2027',
      time: '9.00 AM – 5.00 PM (2 Days)',
      venue: 'IsianPadu Studio, FSKTM, UTHM',
      capacity: 30,
      booked: 16,
      tag: 'OPEN · POPULAR'
    },
    {
      id: 'sess-feb01',
      code: 'GC-2027-02',
      dates: 'Mon 1 – Tue 2 Feb 2027',
      month: 'Feb 2027',
      time: '9.00 AM – 5.00 PM (2 Days)',
      venue: 'IsianPadu Studio, FSKTM, UTHM',
      capacity: 30,
      booked: 26,
      tag: '4 SEATS LEFT'
    },
    {
      id: 'sess-feb15',
      code: 'GC-2027-03',
      dates: 'Mon 15 – Tue 16 Feb 2027',
      month: 'Feb 2027',
      time: '9.00 AM – 5.00 PM (2 Days)',
      venue: 'IsianPadu Studio, FSKTM, UTHM',
      capacity: 30,
      booked: 30,
      tag: 'FULL'
    },
    {
      id: 'sess-mar01',
      code: 'GC-2027-04',
      dates: 'Mon 1 – Tue 2 Mar 2027',
      month: 'Mar 2027',
      time: '9.00 AM – 5.00 PM (2 Days)',
      venue: 'IsianPadu Studio, FSKTM, UTHM',
      capacity: 30,
      booked: 8,
      tag: 'IDEAL FOR SCHOOL GROUPS'
    }
  ];

  var INITIAL_BOOKINGS = [
    {
      ref: 'GC-2026-8412',
      sessionId: 'sess-jan18',
      sessionDates: 'Mon 18 – Tue 19 Jan 2027',
      mode: 'group',
      category: 'school',
      qty: 12,
      contactName: 'Pn. Nurul Huda binti Razak',
      orgName: 'SMK Batu Pahat (STEM Club)',
      email: 'nurulhuda@smkbp.edu.my',
      phone: '019-7724109',
      method: 'FPX Online Banking',
      totalDisplay: 'RM588',
      amountRM: 588,
      status: 'Confirmed',
      createdAt: '12 Dec 2026'
    },
    {
      ref: 'GC-2026-8419',
      sessionId: 'sess-feb01',
      sessionDates: 'Mon 1 – Tue 2 Feb 2027',
      mode: 'individual',
      category: 'local',
      qty: 2,
      contactName: 'Amirul Hakim bin Azman',
      orgName: 'Individual',
      email: 'amirul.hakim@gmail.com',
      phone: '013-8841290',
      method: 'DuitNow QR / E-Wallet',
      totalDisplay: 'RM198',
      amountRM: 198,
      status: 'Confirmed',
      createdAt: '14 Dec 2026'
    },
    {
      ref: 'GC-2026-8425',
      sessionId: 'sess-feb01',
      sessionDates: 'Mon 1 – Tue 2 Feb 2027',
      mode: 'group',
      category: 'international',
      qty: 4,
      contactName: 'Dr. Kenji Takahashi',
      orgName: 'Kyushu Tech Exchange Delegation',
      email: 'k.takahashi@kyutech.ac.jp',
      phone: '+81 93-884-3000',
      method: 'Credit / Debit Card',
      totalDisplay: 'USD156',
      amountRM: 702,
      status: 'Confirmed',
      createdAt: '15 Dec 2026'
    },
    {
      ref: 'GC-2026-8431',
      sessionId: 'sess-mar01',
      sessionDates: 'Mon 1 – Tue 2 Mar 2027',
      mode: 'group',
      category: 'school',
      qty: 8,
      contactName: 'En. Farhan Iskandar',
      orgName: 'MRSM Batu Pahat',
      email: 'farhan@mrsmbp.edu.my',
      phone: '017-6632018',
      method: 'FPX Online Banking',
      totalDisplay: 'RM392',
      amountRM: 392,
      status: 'Pending',
      createdAt: '16 Dec 2026'
    }
  ];

  // =========================================================================
  // 4. APPLICATION STATE
  // =========================================================================
  function createFreshState() {
    return {
      screen: 'hf01',
      overviewMode: false,
      unityPlaying: true,
      sessionFilter: 'all',
      openFaq: 0,
      sessions: JSON.parse(JSON.stringify(INITIAL_SESSIONS)),
      bookings: JSON.parse(JSON.stringify(INITIAL_BOOKINGS)),
      orgSearch: '',
      orgCategoryFilter: 'all',
      booking: {
        sessionId: 'sess-jan18',
        mode: 'group', // 'individual' | 'group'
        category: 'school', // 'school' | 'local' | 'international'
        qty: 5,
        schoolName: '',
        contactName: '',
        email: '',
        phone: '',
        idNumber: '',
        experience: 'Complete beginner (never used Unity)',
        notes: '',
        agreedPolicy: false,
        paymentMethod: 'fpx', // 'fpx' | 'card' | 'qr'
        fpxBank: 'Maybank2u',
        cardNumber: '4532 •••• •••• 8841',
        cardExpiry: '09/29',
        cardCvv: '412',
        simulateOutcome: 'success', // 'success' | 'failed'
        paymentPhase: 'processing', // 'processing' | 'success' | 'failed'
        confirmedRef: null
      },
      formErrors: {}
    };
  }

  var state = createFreshState();
  var paymentTimer = null;

  function getSelectedSession() {
    for (var i = 0; i < state.sessions.length; i++) {
      if (state.sessions[i].id === state.booking.sessionId) return state.sessions[i];
    }
    return state.sessions[0];
  }

  function getRemainingSeats(sess) {
    return Math.max(0, sess.capacity - sess.booked);
  }

  function getCategory() {
    return CATEGORIES[state.booking.category] || CATEGORIES.school;
  }

  function getTotalFormatted() {
    var cat = getCategory();
    return cat.currency + (cat.price * state.booking.qty);
  }

  function formatMethodLabel(m) {
    if (m === 'fpx') return 'Online Banking (FPX · ' + state.booking.fpxBank + ')';
    if (m === 'card') return 'Credit / Debit Card';
    return 'DuitNow QR / E-Wallet';
  }

  function navigate(target) {
    if (paymentTimer) {
      clearTimeout(paymentTimer);
      paymentTimer = null;
    }
    state.overviewMode = false;
    state.screen = target;
    if (window.history && window.history.replaceState) {
      try { window.history.replaceState(null, '', '#' + target); } catch (e) {}
    }
    document.body.classList.remove('is-overview-mode');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
    if (target === 'hf08') {
      startSimulatedPayment();
    }
  }

  function startSimulatedPayment() {
    state.booking.paymentPhase = 'processing';
    render();
    paymentTimer = setTimeout(function () {
      if (state.booking.simulateOutcome === 'success') {
        state.booking.paymentPhase = 'success';
        if (!state.booking.confirmedRef) {
          var rand = Math.floor(1000 + Math.random() * 8999);
          var ref = 'GC-2026-' + rand;
          state.booking.confirmedRef = ref;
          var sess = getSelectedSession();
          var cat = getCategory();
          sess.booked = Math.min(sess.capacity, sess.booked + state.booking.qty);
          var totalVal = cat.price * state.booking.qty;
          state.bookings.unshift({
            ref: ref,
            sessionId: sess.id,
            sessionDates: sess.dates,
            mode: state.booking.mode,
            category: cat.id,
            qty: state.booking.qty,
            contactName: state.booking.contactName || (state.booking.mode === 'group' ? 'Cikgu Aisyah Rahman' : 'Danish Ghozian'),
            orgName: state.booking.mode === 'group' ? (state.booking.schoolName || 'SMK Seri Gading') : 'Individual',
            email: state.booking.email || 'participant@uthm.edu.my',
            phone: state.booking.phone || '012-3456789',
            method: formatMethodLabel(state.booking.paymentMethod),
            totalDisplay: cat.currency + totalVal,
            amountRM: cat.currency === 'USD' ? Math.round(totalVal * 4.5) : totalVal,
            status: 'Confirmed',
            createdAt: 'Just now'
          });
        }
      } else {
        state.booking.paymentPhase = 'failed';
      }
      render();
    }, 1500);
  }

  // =========================================================================
  // 5. SHARED BOOKING STEPPER & STICKY SUMMARY
  // =========================================================================
  function renderBookingStepper(activeIndex) {
    var steps = [
      { id: 'hf03', num: '01', title: 'Choose Session', sub: 'Dates & seats' },
      { id: 'hf04', num: '02', title: 'Participants', sub: 'Category & qty' },
      { id: 'hf05', num: '03', title: 'Details', sub: 'Contact form' },
      { id: 'hf06', num: '04', title: 'Review', sub: 'Verify & terms' },
      { id: 'hf07', num: '05', title: 'Payment', sub: 'Simulated checkout' }
    ];
    var html = '<nav class="gc-stepper" aria-label="Booking progress">';
    for (var i = 0; i < steps.length; i++) {
      var st = steps[i];
      var cls = i === activeIndex ? 'is-active' : (i < activeIndex ? 'is-done' : '');
      var numContent = i < activeIndex ? icon('check', '#FFFFFF', 14) : st.num;
      html +=
        '<button type="button" class="gc-step ' + cls + '" data-nav="' + st.id + '">' +
          '<span class="gc-step-num">' + numContent + '</span>' +
          '<span>' +
            '<div class="gc-step-label">' + st.title + '</div>' +
            '<div class="gc-step-sub">' + st.sub + '</div>' +
          '</span>' +
        '</button>';
    }
    html += '</nav>';
    return html;
  }

  function renderBookingSummary(ctaHtml) {
    var sess = getSelectedSession();
    var cat = getCategory();
    var rem = getRemainingSeats(sess);
    return (
      '<aside class="gc-summary" aria-label="Booking summary">' +
        '<div class="gc-between" style="margin-bottom:14px;">' +
          '<span class="gc-label-px gc-gold">Booking Summary</span>' +
          '<span class="gc-badge gc-badge-outline">' + (state.booking.mode === 'group' ? 'SCHOOL GROUP' : 'INDIVIDUAL') + '</span>' +
        '</div>' +
        '<div class="gc-summary-row">' +
          '<span class="gc-muted">Workshop</span>' +
          '<strong style="text-align:right;">GameCraft · Unity 2-Day</strong>' +
        '</div>' +
        '<div class="gc-summary-row">' +
          '<span class="gc-muted">Session</span>' +
          '<strong style="text-align:right;">' + esc(sess.dates) + '</strong>' +
        '</div>' +
        '<div class="gc-summary-row">' +
          '<span class="gc-muted">Venue</span>' +
          '<span style="text-align:right;">IsianPadu Studio, FSKTM</span>' +
        '</div>' +
        '<div class="gc-summary-row">' +
          '<span class="gc-muted">Category</span>' +
          '<strong>' + esc(cat.name) + ' (' + esc(cat.currency + cat.price) + ')</strong>' +
        '</div>' +
        '<div class="gc-summary-row">' +
          '<span class="gc-muted">Participants</span>' +
          '<strong>' + state.booking.qty + ' seat' + (state.booking.qty > 1 ? 's' : '') + ' <span class="gc-muted">(' + rem + ' left)</span></strong>' +
        '</div>' +
        '<div class="gc-summary-row">' +
          '<span class="gc-muted">Lab, Assets &amp; Cert</span>' +
          '<span class="gc-green" style="font-weight:600;">Included</span>' +
        '</div>' +
        '<div class="gc-summary-total">' +
          '<div>' +
            '<div class="gc-caption gc-muted">Estimated Total</div>' +
            '<div class="gc-caption gc-muted">Per participant × ' + state.booking.qty + '</div>' +
          '</div>' +
          '<div class="gc-h2 gc-gold">' + esc(getTotalFormatted()) + '</div>' +
        '</div>' +
        (ctaHtml ? '<div style="margin-top:20px;">' + ctaHtml + '</div>' : '') +
        '<div class="gc-caption gc-muted" style="margin-top:14px; display:flex; align-items:center; gap:6px;">' +
          icon('lock', '#81A1D7', 14) +
          '<span>Free reschedule up to 7 days before session.</span>' +
        '</div>' +
      '</aside>'
    );
  }

  // =========================================================================
  // 6. ALL 10 HI-FI SCREENS (HF-01 .. HF-10)
  // =========================================================================

  // --- HF-01 · HOME ---
  function renderHF01() {
    return (
      // Hero Section (Editor Grid)
      '<section class="gc-editor-grid gc-hero">' +
        '<div class="gc-container gc-hero-grid">' +
          '<div class="gc-stack-lg">' +
            '<div class="gc-row">' +
              '<span class="gc-badge gc-badge-gold">EDUTOURISM @ UTHM</span>' +
              '<span class="gc-badge gc-badge-green">SEATS OPEN · 2027</span>' +
            '</div>' +
            '<h1 class="gc-display-xl">From player to <span class="gc-gold">creator.</span></h1>' +
            '<p class="gc-body-l gc-muted" style="max-width:560px;">' +
              'A two-day, hands-on Unity workshop at IsianPadu Studio, FSKTM where beginners build their very first playable game prototype—from coding logic to game environments.' +
            '</p>' +
            '<div class="gc-row">' +
              '<button type="button" class="gc-btn gc-btn-primary" data-nav="hf03">' +
                '<span>Book a seat</span>' + icon('arrow-right', '#FFFFFF', 18) +
              '</button>' +
              '<button type="button" class="gc-btn gc-btn-secondary" data-nav="hf02">' +
                '<span>Explore programme</span>' + icon('gamepad', '#0F1114', 18) +
              '</button>' +
            '</div>' +
            '<div class="gc-row" style="padding-top:6px;">' +
              '<div class="gc-fact-chip">' + icon('calendar', '#E6D071', 18) + '<span>Monday – Tuesday</span></div>' +
              '<div class="gc-fact-chip">' + icon('clock', '#81A1D7', 18) + '<span>9.00 AM – 5.00 PM</span></div>' +
              '<div class="gc-fact-chip">' + icon('pin', '#93BB7D', 18) + '<span>IsianPadu Studio, FSKTM</span></div>' +
            '</div>' +
          '</div>' +

          // Right Visual: Interactive Unity Editor Scene Window
          '<div class="gc-unity-window">' +
            '<div class="gc-unity-bar">' +
              '<div class="gc-row" style="gap:8px;">' +
                '<span class="gc-unity-dots">' +
                  '<span class="gc-unity-dot" style="background:#B33F2E;"></span>' +
                  '<span class="gc-unity-dot" style="background:#E6D071;"></span>' +
                  '<span class="gc-unity-dot" style="background:#509630;"></span>' +
                '</span>' +
                '<span>GameCraft_Prototype.unity — Scene</span>' +
              '</div>' +
              '<button type="button" class="gc-proto-mini ' + (state.unityPlaying ? 'is-active' : '') + '" id="toggle-unity-play">' +
                (state.unityPlaying ? '■ Stop' : '▶ Play') +
              '</button>' +
            '</div>' +
            '<div class="gc-unity-body">' +
              '<div class="gc-unity-viewport ' + (state.unityPlaying ? 'is-playing' : '') + '">' +
                '<div class="gc-between">' +
                  '<span class="gc-badge gc-badge-blue">LEVEL 01 · PLAYABLE</span>' +
                  '<span class="gc-caption gc-gold">FPS: 60</span>' +
                '</div>' +
                '<div class="gc-unity-scene">' +
                  '<div class="gc-pixel-platform" style="bottom:86px; left:105px; width:82px;"></div>' +
                  '<div class="gc-pixel-platform" style="bottom:136px; left:215px; width:96px;"></div>' +
                  '<div style="position:absolute; bottom:158px; left:252px;">' + icon('trophy', '#E6D071', 26) + '</div>' +
                  '<div class="gc-pixel-player">' + renderLogoMark(34) + '</div>' +
                  '<div class="gc-pixel-ground"></div>' +
                '</div>' +
                '<div class="gc-between gc-caption gc-muted">' +
                  '<span>PlayerController.cs</span>' +
                  '<span>Assets / Sprites</span>' +
                '</div>' +
              '</div>' +
              '<div class="gc-unity-inspector">' +
                '<div class="gc-label-px gc-gold" style="font-size:13px;">Inspector</div>' +
                '<div class="gc-insp-row"><span class="gc-muted">Engine</span><strong>Unity 2026</strong></div>' +
                '<div class="gc-insp-row"><span class="gc-muted">Duration</span><strong>2 Days</strong></div>' +
                '<div class="gc-insp-row"><span class="gc-muted">School</span><strong class="gc-gold">RM49</strong></div>' +
                '<div class="gc-insp-row"><span class="gc-muted">Local</span><strong>RM99</strong></div>' +
                '<div class="gc-insp-row"><span class="gc-muted">Int\'l</span><strong>USD39</strong></div>' +
                '<div class="gc-insp-row"><span class="gc-muted">Cert</span><strong class="gc-green">Included</strong></div>' +
                '<div style="margin-top:auto; padding-top:8px; border-top:1px dashed var(--gc-asphalt-600);" class="gc-caption gc-muted">' +
                  'All campus PCs &amp; Unity Editor access provided.' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      // Section 2: What You'll Build (4 Official Key Activities)
      '<section class="gc-section">' +
        '<div class="gc-container gc-stack-lg">' +
          '<div class="gc-between">' +
            '<div class="gc-stack-sm">' +
              '<span class="gc-label-px gc-gold">4-STEP WORKSHOP PIPELINE</span>' +
              '<h2 class="gc-h2">What you\'ll build</h2>' +
            '</div>' +
            '<button type="button" class="gc-btn gc-btn-ghost" data-nav="hf02">' +
              '<span>Full 2-day syllabus</span>' + icon('arrow-right', '#FFFFFF', 16) +
            '</button>' +
          '</div>' +
          '<div class="gc-grid-4">' +
            renderStepCard('LEVEL 01', 'terminal', '#81A1D7', 'Unity Editor & Learn', 'Navigate the Unity interface, workspace panels, and guided Unity Learn tutorials with campus mentors.') +
            renderStepCard('LEVEL 02', 'layers', '#E6D071', 'Build Game Objects', 'Create, transform, and assemble 2D/3D game worlds using prefabs, colliders, and scene hierarchies.') +
            renderStepCard('LEVEL 03', 'gamepad', '#93BB7D', 'Make it move', 'Script your character to drive, jump, and respond to player input with beginner-friendly C# logic.') +
            renderStepCard('LEVEL 04', 'trophy', '#E6D071', 'Assets & Prototype', 'Import curated game assets, polish your playable prototype, and connect game craft to digital tourism.') +
          '</div>' +
        '</div>' +
      '</section>' +

      // Section 3: Transparent Pricing & Eligibility (Directly solves Brochure Problem Statement)
      '<section class="gc-section gc-editor-grid">' +
        '<div class="gc-container gc-stack-lg">' +
          '<div class="gc-stack-sm">' +
            '<span class="gc-label-px gc-gold">CLEAR PER-PARTICIPANT PRICING</span>' +
            '<h2 class="gc-h2">Choose the right participant category</h2>' +
            '<p class="gc-body-m gc-muted" style="max-width:720px;">' +
              'Every fee is per participant and includes full campus Unity Editor access, curated game assets, step-by-step training modules, and an official UTHM certificate.' +
            '</p>' +
          '</div>' +
          '<div class="gc-grid-3">' +
            renderPricingCard('school', true) +
            renderPricingCard('local', false) +
            renderPricingCard('international', false) +
          '</div>' +
        '</div>' +
      '</section>' +

      // Section 4: Outcomes + School Group Banner
      '<section class="gc-section">' +
        '<div class="gc-container">' +
          '<div class="gc-card gc-card-featured">' +
            '<div class="gc-between">' +
              '<div class="gc-stack-sm" style="max-width:680px;">' +
                '<div class="gc-row">' +
                  '<span class="gc-badge gc-badge-gold">FOR TEACHERS &amp; SCHOOLS</span>' +
                  '<span class="gc-badge gc-badge-green">UP TO 30 SEATS / SESSION</span>' +
                '</div>' +
                '<h2 class="gc-h2">Bringing a school STEM club or class?</h2>' +
                '<p class="gc-body-m gc-muted">' +
                  'Register up to 30 students in a single school group booking at <strong class="gc-gold">RM49 / student</strong>. Receive one consolidated booking confirmation and official UTHM participation certificates for every student.' +
                '</p>' +
              '</div>' +
              '<button type="button" class="gc-btn gc-btn-secondary" data-quick-group="school">' +
                icon('school', '#0F1114', 18) + '<span>Book for a school group</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderStepCard(badge, ic, color, title, desc) {
    return (
      '<article class="gc-card">' +
        '<div class="gc-between">' +
          '<span class="gc-badge gc-badge-neutral">' + badge + '</span>' +
          '<span class="gc-tile-icon" style="width:36px;height:36px;">' + icon(ic, color, 20) + '</span>' +
        '</div>' +
        '<h3 class="gc-h3">' + esc(title) + '</h3>' +
        '<p class="gc-body-m gc-muted">' + esc(desc) + '</p>' +
      '</article>'
    );
  }

  function renderPricingCard(catKey, featured) {
    var cat = CATEGORIES[catKey];
    return (
      '<article class="gc-card ' + (featured ? 'gc-card-featured' : '') + '">' +
        '<div class="gc-between">' +
          '<span class="gc-badge gc-badge-' + cat.badgeTone + '">' + cat.badge + '</span>' +
          icon(cat.icon, featured ? '#E6D071' : '#81A1D7', 22) +
        '</div>' +
        '<h3 class="gc-h3">' + esc(cat.name) + '</h3>' +
        '<div>' +
          '<div class="gc-display-l gc-gold">' + esc(cat.currency + cat.price) + '</div>' +
          '<div class="gc-caption gc-muted">per participant · 2 full days</div>' +
        '</div>' +
        '<p class="gc-caption gc-muted" style="min-height:60px;">' + esc(cat.eligibility) + '</p>' +
        '<hr class="gc-divider"/>' +
        '<ul class="gc-stack-sm" style="list-style:none;">' +
          '<li class="gc-check-item gc-caption">' + icon('check', '#93BB7D', 14) + '<span>Full Unity Editor access on campus</span></li>' +
          '<li class="gc-check-item gc-caption">' + icon('check', '#93BB7D', 14) + '<span>Game assets &amp; step-by-step modules</span></li>' +
          '<li class="gc-check-item gc-caption">' + icon('check', '#93BB7D', 14) + '<span>Official UTHM Certificate</span></li>' +
        '</ul>' +
        '<div style="margin-top:auto; padding-top:8px;">' +
          '<button type="button" class="gc-btn ' + (featured ? 'gc-btn-secondary' : 'gc-btn-primary') + '" style="width:100%;" data-pick-category="' + cat.id + '">' +
            '<span>Book ' + esc(cat.name) + '</span>' + icon('arrow-right', featured ? '#0F1114' : '#FFFFFF', 16) +
          '</button>' +
        '</div>' +
      '</article>'
    );
  }

  // --- HF-02 · PROGRAMME DETAILS ---
  function renderHF02() {
    var faqs = [
      {
        q: 'Do participants need prior coding or Unity experience?',
        a: 'No prior programming experience is required. GameCraft is built specifically for complete beginners, starting from Unity Learn fundamentals and progressing step-by-step to a working game prototype.'
      },
      {
        q: 'Are laptops required or provided at IsianPadu Studio?',
        a: 'Desktop workstations with Unity Editor pre-installed and all training assets are provided on campus at IsianPadu Studio, FSKTM. Participants may optionally bring a USB drive to take home their finished project.'
      },
      {
        q: 'How do School (RM49), Local (RM99), and International (USD39) categories work?',
        a: 'All prices are per participant for the full 2-day workshop. School rate applies to primary and secondary school students (individual or school group). Local rate applies to Malaysian public/university participants. International rate applies to non-Malaysian EduTourism participants.'
      },
      {
        q: 'What is the cancellation, substitution, or rescheduling policy?',
        a: 'Bookings can be rescheduled free of charge up to 7 days before the Monday session start date, or transferred to another participant name at any time up to 24 hours before check-in. Refunds are subject to UTHM EduTourism organiser confirmation.'
      }
    ];

    var faqHtml = '';
    for (var i = 0; i < faqs.length; i++) {
      var isOpen = state.openFaq === i;
      faqHtml +=
        '<div class="gc-acc-item ' + (isOpen ? 'is-open' : '') + '">' +
          '<button type="button" class="gc-acc-trigger" data-faq="' + i + '">' +
            '<span>' + esc(faqs[i].q) + '</span>' +
            icon(isOpen ? 'chevron-up' : 'chevron-down', '#E6D071', 16) +
          '</button>' +
          '<div class="gc-acc-body">' + esc(faqs[i].a) + '</div>' +
        '</div>';
    }

    return (
      '<section class="gc-editor-grid" style="padding:48px 0;">' +
        '<div class="gc-container gc-between">' +
          '<div class="gc-stack-sm" style="max-width:740px;">' +
            '<span class="gc-badge gc-badge-blue">PROGRAMME DETAILS · SYLABUS &amp; POLICY</span>' +
            '<h1 class="gc-h1">GameCraft: A Beginner\'s Journey into Unity Development</h1>' +
            '<p class="gc-body-l gc-muted">Beyond standard tourism, EduTourism @ UTHM embraces digital innovation—guiding participants through the full beginner game development pipeline in two structured days.</p>' +
          '</div>' +
          '<button type="button" class="gc-btn gc-btn-primary" data-nav="hf03">' +
            '<span>Choose a session</span>' + icon('arrow-right', '#FFFFFF', 18) +
          '</button>' +
        '</div>' +
      '</section>' +

      '<section class="gc-section">' +
        '<div class="gc-container gc-stack-lg">' +
          // 2-Day Schedule
          '<div class="gc-stack-sm">' +
            '<span class="gc-label-px gc-gold">TWO-DAY SCHEDULE · MON – TUE · 9.00 AM – 5.00 PM</span>' +
            '<h2 class="gc-h2">Hands-on workshop itinerary</h2>' +
          '</div>' +
          '<div class="gc-grid-2">' +
            '<div class="gc-card">' +
              '<div class="gc-between">' +
                '<span class="gc-badge gc-badge-gold">DAY 01 · MONDAY</span>' +
                '<span class="gc-caption gc-muted">9.00 AM – 5.00 PM</span>' +
              '</div>' +
              '<h3 class="gc-h3">Unity Foundations &amp; Game Objects</h3>' +
              '<div class="gc-stack-sm">' +
                '<div class="gc-summary-row"><strong>09:00 – 10:30</strong><span class="gc-muted">Welcome, EduTourism briefing &amp; Unity Learn intro</span></div>' +
                '<div class="gc-summary-row"><strong>10:45 – 12:30</strong><span class="gc-muted">Exploring Unity Editor, Scene view, Hierarchy &amp; Inspector</span></div>' +
                '<div class="gc-summary-row"><strong>14:00 – 15:30</strong><span class="gc-muted">Creating and manipulating 2D/3D game objects</span></div>' +
                '<div class="gc-summary-row"><strong>15:45 – 17:00</strong><span class="gc-muted">Level blocking &amp; digital tourism world concept</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="gc-card">' +
              '<div class="gc-between">' +
                '<span class="gc-badge gc-badge-blue">DAY 02 · TUESDAY</span>' +
                '<span class="gc-caption gc-muted">9.00 AM – 5.00 PM</span>' +
              '</div>' +
              '<h3 class="gc-h3">Character Movement, Assets &amp; Showcase</h3>' +
              '<div class="gc-stack-sm">' +
                '<div class="gc-summary-row"><strong>09:00 – 11:00</strong><span class="gc-muted">Character movement, physics &amp; control scripts</span></div>' +
                '<div class="gc-summary-row"><strong>11:15 – 12:30</strong><span class="gc-muted">Importing &amp; applying curated game assets</span></div>' +
                '<div class="gc-summary-row"><strong>14:00 – 15:45</strong><span class="gc-muted">Playtesting, debugging &amp; polishing prototype</span></div>' +
                '<div class="gc-summary-row"><strong>16:00 – 17:00</strong><span class="gc-muted">Mini showcase &amp; Certificate of Participation</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          // Outcomes + Included
          '<div class="gc-grid-2" style="margin-top:16px;">' +
            '<div class="gc-card">' +
              '<span class="gc-label-px gc-gold">EXPECTED OUTCOMES</span>' +
              '<h3 class="gc-h3">What participants achieve</h3>' +
              '<ul class="gc-stack-sm" style="list-style:none;">' +
                '<li class="gc-check-item">' + icon('trophy', '#E6D071', 18) + '<span>Understand the full game development pipeline</span></li>' +
                '<li class="gc-check-item">' + icon('gamepad', '#81A1D7', 18) + '<span>Create a simple functional game prototype</span></li>' +
                '<li class="gc-check-item">' + icon('terminal', '#93BB7D', 18) + '<span>Develop basic problem-solving and coding skills</span></li>' +
                '<li class="gc-check-item">' + icon('globe', '#E6D071', 18) + '<span>Gain insight into digital tourism applications</span></li>' +
              '</ul>' +
            '</div>' +
            '<div class="gc-card">' +
              '<span class="gc-label-px gc-green">WHAT IS INCLUDED</span>' +
              '<h3 class="gc-h3">Everything prepared on campus</h3>' +
              '<ul class="gc-stack-sm" style="list-style:none;">' +
                '<li class="gc-check-item">' + icon('check', '#93BB7D', 18) + '<span>Full access to Unity Editor on campus (IsianPadu Studio)</span></li>' +
                '<li class="gc-check-item">' + icon('check', '#93BB7D', 18) + '<span>All necessary game assets and starter materials</span></li>' +
                '<li class="gc-check-item">' + icon('check', '#93BB7D', 18) + '<span>Structured training modules and step-by-step guides</span></li>' +
                '<li class="gc-check-item">' + icon('check', '#93BB7D', 18) + '<span>Official UTHM Certificate of Participation</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +

          // Venue, PIC & SDG Mapping
          '<div class="gc-grid-2">' +
            '<div class="gc-card">' +
              '<span class="gc-label-px gc-gold">VENUE &amp; PERSON IN CHARGE</span>' +
              '<h3 class="gc-h3">IsianPadu Studio, FSKTM</h3>' +
              '<p class="gc-body-m gc-muted">Faculty of Computer Science and Information Technology (FSKTM), Universiti Tun Hussein Onn Malaysia (UTHM), Parit Raja, Johor.</p>' +
              '<div class="gc-row" style="margin-top:6px;">' +
                '<div class="gc-fact-chip">' + icon('user', '#E6D071', 16) + '<span>Mr. Muhammad Fakri Othman</span></div>' +
                '<div class="gc-fact-chip">' + icon('phone', '#81A1D7', 16) + '<span>07-9508974</span></div>' +
                '<div class="gc-fact-chip">' + icon('mail', '#93BB7D', 16) + '<span>fakri@uthm.edu.my</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="gc-card">' +
              '<span class="gc-label-px gc-green">SDG MAPPING · UNESCO-IHP ECOHYDROLOGY</span>' +
              '<h3 class="gc-h3">Aligned with 4 UN SDGs</h3>' +
              '<div class="gc-grid-2" style="gap:10px;">' +
                '<div class="gc-fact-chip">' + icon('flag', '#E6D071', 16) + '<span>SDG 11 · Sustainable Cities</span></div>' +
                '<div class="gc-fact-chip">' + icon('layers', '#E6D071', 16) + '<span>SDG 12 · Responsible Production</span></div>' +
                '<div class="gc-fact-chip">' + icon('leaf', '#93BB7D', 16) + '<span>SDG 13 · Climate Action</span></div>' +
                '<div class="gc-fact-chip">' + icon('leaf', '#93BB7D', 16) + '<span>SDG 15 · Life on Land</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          // FAQ & Policies Accordion
          '<div class="gc-stack-md" style="margin-top:16px;">' +
            '<div class="gc-stack-sm">' +
              '<span class="gc-label-px gc-gold">FREQUENTLY ASKED QUESTIONS &amp; POLICIES</span>' +
              '<h2 class="gc-h2">Before you book</h2>' +
            '</div>' +
            '<div class="gc-accordion">' + faqHtml + '</div>' +
          '</div>' +

          '<div class="gc-between" style="padding-top:12px;">' +
            '<button type="button" class="gc-btn gc-btn-ghost" data-nav="hf01">' + icon('arrow-left', '#FFFFFF', 16) + '<span>Back to Home</span></button>' +
            '<button type="button" class="gc-btn gc-btn-primary" data-nav="hf03"><span>Proceed to Choose Session</span>' + icon('arrow-right', '#FFFFFF', 16) + '</button>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  // --- HF-03 · CHOOSE SESSION ---
  function renderHF03() {
    var filtered = state.sessions.filter(function (s) {
      if (state.sessionFilter === 'available') return getRemainingSeats(s) > 0;
      if (state.sessionFilter === 'group') return getRemainingSeats(s) >= 10;
      return true;
    });

    var cards = '';
    for (var i = 0; i < filtered.length; i++) {
      var s = filtered[i];
      var rem = getRemainingSeats(s);
      var isFull = rem === 0;
      var isLow = rem > 0 && rem <= 5;
      var isSel = state.booking.sessionId === s.id;
      var badgeTone = isFull ? 'red' : (isLow ? 'gold' : 'green');
      var badgeLabel = isFull ? 'SESSION FULL' : (rem + ' SEATS LEFT');

      cards +=
        '<button type="button" class="gc-option-tile ' + (isSel ? 'is-selected' : '') + '" data-select-session="' + s.id + '" ' + (isFull ? 'disabled' : '') + '>' +
          '<span class="gc-radio-box">' + (isSel ? icon('check', '#0F1114', 14) : '') + '</span>' +
          '<span class="gc-tile-icon">' + icon('calendar', isFull ? '#B33F2E' : (isSel ? '#E6D071' : '#81A1D7'), 20) + '</span>' +
          '<div style="flex:1;">' +
            '<div class="gc-between">' +
              '<strong style="font-size:17px;">' + esc(s.dates) + '</strong>' +
              '<span class="gc-badge gc-badge-' + badgeTone + '">' + badgeLabel + '</span>' +
            '</div>' +
            '<div class="gc-row gc-caption gc-muted" style="margin-top:6px;">' +
              '<span>' + esc(s.time) + '</span>' +
              '<span>·</span>' +
              '<span>' + esc(s.venue) + '</span>' +
              '<span>·</span>' +
              '<span>' + s.booked + '/' + s.capacity + ' filled</span>' +
            '</div>' +
          '</div>' +
        '</button>';
    }

    var sess = getSelectedSession();
    var canContinue = getRemainingSeats(sess) > 0;

    return (
      '<section class="gc-container">' +
        renderBookingStepper(0) +
        '<div class="gc-booking-grid">' +
          '<div class="gc-stack-lg">' +
            '<div class="gc-stack-sm">' +
              '<span class="gc-label-px gc-gold">STEP 1 OF 5 · SESSION SCHEDULE</span>' +
              '<h1 class="gc-h1">Choose your session</h1>' +
              '<p class="gc-body-m gc-muted">Workshops run every selected Monday and Tuesday (9.00 AM – 5.00 PM) at IsianPadu Studio, FSKTM. Real-time seat capacity is displayed below.</p>' +
            '</div>' +

            '<div class="gc-row">' +
              '<button type="button" class="gc-btn gc-btn-sm ' + (state.sessionFilter === 'all' ? 'gc-btn-secondary' : 'gc-btn-ghost') + '" data-sess-filter="all">All Sessions (' + state.sessions.length + ')</button>' +
              '<button type="button" class="gc-btn gc-btn-sm ' + (state.sessionFilter === 'available' ? 'gc-btn-secondary' : 'gc-btn-ghost') + '" data-sess-filter="available">Available Only</button>' +
              '<button type="button" class="gc-btn gc-btn-sm ' + (state.sessionFilter === 'group' ? 'gc-btn-secondary' : 'gc-btn-ghost') + '" data-sess-filter="group">10+ Seats (School Groups)</button>' +
            '</div>' +

            '<div class="gc-stack-md">' + cards + '</div>' +

            '<div class="gc-alert gc-alert-info">' +
              icon('info', '#81A1D7', 20) +
              '<div>' +
                '<div class="gc-alert-title">Need a private date for a school trip?</div>' +
                '<div class="gc-alert-body">School delegations of 20+ students may request custom Mon–Tue dates via Mr. Muhammad Fakri Othman (fakri@uthm.edu.my).</div>' +
              '</div>' +
            '</div>' +

            '<div class="gc-between">' +
              '<button type="button" class="gc-btn gc-btn-ghost" data-nav="hf02">' + icon('arrow-left', '#FFFFFF', 16) + '<span>Back to Programme</span></button>' +
              '<button type="button" class="gc-btn gc-btn-primary" data-nav="hf04" ' + (canContinue ? '' : 'disabled') + '><span>Continue to Participants</span>' + icon('arrow-right', '#FFFFFF', 18) + '</button>' +
            '</div>' +
          '</div>' +

          renderBookingSummary(
            '<button type="button" class="gc-btn gc-btn-primary" style="width:100%;" data-nav="hf04" ' + (canContinue ? '' : 'disabled') + '>' +
              '<span>Continue to Participants</span>' + icon('arrow-right', '#FFFFFF', 18) +
            '</button>'
          ) +
        '</div>' +
      '</section>'
    );
  }

  // --- HF-04 · PARTICIPANTS & CATEGORY ---
  function renderHF04() {
    var sess = getSelectedSession();
    var rem = getRemainingSeats(sess);
    var catKeys = ['school', 'local', 'international'];
    var catTiles = '';

    for (var i = 0; i < catKeys.length; i++) {
      var c = CATEGORIES[catKeys[i]];
      var isSel = state.booking.category === c.id;
      catTiles +=
        '<button type="button" class="gc-option-tile ' + (isSel ? 'is-selected' : '') + '" data-select-cat="' + c.id + '">' +
          '<span class="gc-radio-box">' + (isSel ? icon('check', '#0F1114', 14) : '') + '</span>' +
          '<span class="gc-tile-icon">' + icon(c.icon, isSel ? '#E6D071' : '#81A1D7', 20) + '</span>' +
          '<div style="flex:1;">' +
            '<div class="gc-between">' +
              '<div class="gc-row" style="gap:10px;">' +
                '<strong style="font-size:17px;">' + esc(c.name) + '</strong>' +
                '<span class="gc-badge gc-badge-' + c.badgeTone + '">' + c.badge + '</span>' +
              '</div>' +
              '<span class="gc-h3 gc-gold">' + esc(c.currency + c.price) + '<span class="gc-caption gc-muted"> /pax</span></span>' +
            '</div>' +
            '<div class="gc-caption gc-muted" style="margin-top:6px;">' + esc(c.eligibility) + '</div>' +
          '</div>' +
        '</button>';
    }

    var overCap = state.booking.qty > rem;

    return (
      '<section class="gc-container">' +
        renderBookingStepper(1) +
        '<div class="gc-booking-grid">' +
          '<div class="gc-stack-lg">' +
            '<div class="gc-stack-sm">' +
              '<span class="gc-label-px gc-gold">STEP 2 OF 5 · WHO IS ATTENDING?</span>' +
              '<h1 class="gc-h1">Participants &amp; category</h1>' +
              '<p class="gc-body-m gc-muted">Select whether you are booking as an individual or coordinating a school/group delegation, then pick the matching fee category.</p>' +
            '</div>' +

            // SG-4 Segmented Control
            '<div class="gc-card">' +
              '<div class="gc-label">Booking Type</div>' +
              '<div class="gc-segmented" role="tablist" style="max-width:420px;">' +
                '<button type="button" class="gc-seg-btn ' + (state.booking.mode === 'individual' ? 'is-active' : '') + '" data-set-mode="individual">' +
                  icon('user', state.booking.mode === 'individual' ? '#0F1114' : '#B8C2D9', 16) +
                  '<span>Individual</span>' +
                '</button>' +
                '<button type="button" class="gc-seg-btn ' + (state.booking.mode === 'group' ? 'is-active' : '') + '" data-set-mode="group">' +
                  icon('users', state.booking.mode === 'group' ? '#0F1114' : '#B8C2D9', 16) +
                  '<span>School / Group</span>' +
                '</button>' +
              '</div>' +
              '<p class="gc-caption gc-muted">' +
                (state.booking.mode === 'group'
                  ? 'Group mode lets a teacher or coordinator register multiple students in one checkout and manage one consolidated receipt.'
                  : 'Individual mode registers 1 to 4 personal seats under a single participant contact.') +
              '</p>' +
            '</div>' +

            // Category Option Tiles
            '<div class="gc-stack-md">' +
              '<div class="gc-label">Participant Fee Category (per participant)</div>' +
              catTiles +
            '</div>' +

            // SG-4 Quantity Stepper
            '<div class="gc-card">' +
              '<div class="gc-between">' +
                '<div>' +
                  '<div class="gc-label">Number of Participants</div>' +
                  '<div class="gc-caption gc-muted">Selected session has <strong class="gc-gold">' + rem + ' seats remaining</strong>.</div>' +
                '</div>' +
                '<div class="gc-qty" aria-label="Participant quantity">' +
                  '<button type="button" class="gc-qty-btn" id="qty-minus" ' + (state.booking.qty <= 1 ? 'disabled' : '') + ' aria-label="Decrease quantity">' + icon('minus', '#FFFFFF', 16) + '</button>' +
                  '<span class="gc-qty-val">' + state.booking.qty + '</span>' +
                  '<button type="button" class="gc-qty-btn" id="qty-plus" ' + (state.booking.qty >= rem ? 'disabled' : '') + ' aria-label="Increase quantity">' + icon('plus', '#FFFFFF', 16) + '</button>' +
                '</div>' +
              '</div>' +
              (overCap
                ? '<div class="gc-alert gc-alert-error">' + icon('alert', '#B33F2E', 18) + '<div><div class="gc-alert-title">Quantity exceeds remaining seats</div><div class="gc-alert-body">Please lower the quantity to ' + rem + ' or choose another session with more seats.</div></div></div>'
                : '') +
            '</div>' +

            '<div class="gc-between">' +
              '<button type="button" class="gc-btn gc-btn-ghost" data-nav="hf03">' + icon('arrow-left', '#FFFFFF', 16) + '<span>Back to Session</span></button>' +
              '<button type="button" class="gc-btn gc-btn-primary" data-nav="hf05" ' + (overCap ? 'disabled' : '') + '><span>Continue to Registration Details</span>' + icon('arrow-right', '#FFFFFF', 18) + '</button>' +
            '</div>' +
          '</div>' +

          renderBookingSummary(
            '<button type="button" class="gc-btn gc-btn-primary" style="width:100%;" data-nav="hf05" ' + (overCap ? 'disabled' : '') + '>' +
              '<span>Continue to Registration Details</span>' + icon('arrow-right', '#FFFFFF', 18) +
            '</button>'
          ) +
        '</div>' +
      '</section>'
    );
  }

  // --- HF-05 · REGISTRATION DETAILS ---
  function renderHF05() {
    var isGroup = state.booking.mode === 'group';
    var errs = state.formErrors || {};
    var hasErrs = Object.keys(errs).length > 0;

    function field(name, label, placeholder, value, helper, type, required) {
      var err = errs[name];
      return (
        '<div class="gc-field ' + (err ? 'is-error' : '') + '">' +
          '<label class="gc-label" for="f-' + name + '"><span>' + esc(label) + (required ? '<span class="req">*</span>' : '') + '</span></label>' +
          '<input class="gc-input" id="f-' + name + '" name="' + name + '" type="' + (type || 'text') + '" placeholder="' + esc(placeholder) + '" value="' + esc(value) + '" />' +
          (helper ? '<span class="gc-helper">' + esc(helper) + '</span>' : '') +
          '<span class="gc-error-msg">' + icon('alert', '#B33F2E', 15) + '<span>' + esc(err || '') + '</span></span>' +
        '</div>'
      );
    }

    return (
      '<section class="gc-container">' +
        renderBookingStepper(2) +
        '<div class="gc-booking-grid">' +
          '<form class="gc-stack-lg" id="reg-details-form" novalidate>' +
            '<div class="gc-between">' +
              '<div class="gc-stack-sm">' +
                '<span class="gc-label-px gc-gold">STEP 3 OF 5 · CONTACT &amp; ATTENDEE INFO</span>' +
                '<h1 class="gc-h1">Registration details</h1>' +
              '</div>' +
              '<button type="button" class="gc-btn gc-btn-secondary gc-btn-sm" id="fill-sample-btn">' +
                icon('star', '#0F1114', 15) + '<span>Fill sample data</span>' +
              '</button>' +
            '</div>' +

            (hasErrs
              ? '<div class="gc-alert gc-alert-error">' +
                  icon('alert', '#B33F2E', 20) +
                  '<div><div class="gc-alert-title">Please fix the highlighted fields</div><div class="gc-alert-body">Required registration information is missing or formatted incorrectly.</div></div>' +
                '</div>'
              : '') +

            '<div class="gc-card gc-stack-md">' +
              '<div class="gc-between">' +
                '<h2 class="gc-h3">' + (isGroup ? 'School &amp; Teacher in Charge' : 'Participant Information') + '</h2>' +
                '<span class="gc-badge gc-badge-outline">' + state.booking.qty + ' SEAT' + (state.booking.qty > 1 ? 'S' : '') + '</span>' +
              '</div>' +

              (isGroup
                ? field('schoolName', 'School / Institution Name', 'e.g. SMK Batu Pahat', state.booking.schoolName, 'Printed on your consolidated confirmation and group certificates.', 'text', true)
                : '') +

              field(
                'contactName',
                isGroup ? 'Teacher in charge (main contact)' : 'Full Name (as on certificate)',
                isGroup ? 'e.g. Cikgu Aisyah binti Rahman' : 'e.g. Danish Ghozian Pramudya',
                state.booking.contactName,
                isGroup ? 'Main person coordinating check-in with UTHM PIC.' : 'Exactly how your name will appear on the UTHM certificate.',
                'text',
                true
              ) +

              '<div class="gc-grid-2">' +
                field('email', 'Email address', 'name@school.edu.my', state.booking.email, 'We will send your E-Ticket and pre-workshop guide here.', 'email', true) +
                field('phone', 'Mobile / WhatsApp Number', 'e.g. 012-3456789', state.booking.phone, 'For urgent session day updates from FSKTM.', 'tel', true) +
              '</div>' +

              '<div class="gc-grid-2">' +
                field(
                  'idNumber',
                  isGroup ? 'Student Age / Form Level' : 'IC / Student ID / Passport',
                  isGroup ? 'e.g. Form 3 – Form 5 (Ages 15–17)' : 'e.g. JI260004 or 050812-01-XXXX',
                  state.booking.idNumber,
                  isGroup ? 'Helps trainers tailor pacing to student level.' : 'Used for campus check-in verification.',
                  'text',
                  true
                ) +
                '<div class="gc-field">' +
                  '<label class="gc-label" for="f-experience">Unity / Coding Experience</label>' +
                  '<select class="gc-select" id="f-experience" name="experience">' +
                    ['Complete beginner (never used Unity)', 'Basic Scratch / Block coding', 'Some Python / C# / Unity experience'].map(function (opt) {
                      return '<option value="' + esc(opt) + '" ' + (state.booking.experience === opt ? 'selected' : '') + '>' + esc(opt) + '</option>';
                    }).join('') +
                  '</select>' +
                  '<span class="gc-helper">No prior coding is required — helps mentors prepare.</span>' +
                '</div>' +
              '</div>' +

              '<div class="gc-field">' +
                '<label class="gc-label" for="f-notes">Accessibility / Special Notes (Optional)</label>' +
                '<textarea class="gc-textarea" id="f-notes" name="notes" placeholder="e.g. Dietary preferences, wheelchair access, or group roster notes...">' + esc(state.booking.notes) + '</textarea>' +
              '</div>' +
            '</div>' +

            '<div class="gc-between">' +
              '<button type="button" class="gc-btn gc-btn-ghost" data-nav="hf04">' + icon('arrow-left', '#FFFFFF', 16) + '<span>Back to Participants</span></button>' +
              '<button type="submit" class="gc-btn gc-btn-primary"><span>Review Booking</span>' + icon('arrow-right', '#FFFFFF', 18) + '</button>' +
            '</div>' +
          '</form>' +

          renderBookingSummary(
            '<button type="button" class="gc-btn gc-btn-primary" style="width:100%;" id="summary-submit-details">' +
              '<span>Review Booking</span>' + icon('arrow-right', '#FFFFFF', 18) +
            '</button>'
          ) +
        '</div>' +
      '</section>'
    );
  }

  // --- HF-06 · REVIEW BOOKING ---
  function renderHF06() {
    var sess = getSelectedSession();
    var cat = getCategory();
    var isGroup = state.booking.mode === 'group';

    return (
      '<section class="gc-container">' +
        renderBookingStepper(3) +
        '<div class="gc-booking-grid">' +
          '<div class="gc-stack-lg">' +
            '<div class="gc-stack-sm">' +
              '<span class="gc-label-px gc-gold">STEP 4 OF 5 · VERIFY BEFORE PAYMENT</span>' +
              '<h1 class="gc-h1">Review your booking</h1>' +
              '<p class="gc-body-m gc-muted">Double-check your session date, participant category, and contact information. You can edit any section without losing your progress.</p>' +
            '</div>' +

            // Session Review Card
            '<div class="gc-card">' +
              '<div class="gc-between">' +
                '<div class="gc-row">' + icon('calendar', '#E6D071', 20) + '<h3 class="gc-h3">Session &amp; Venue</h3></div>' +
                '<button type="button" class="gc-btn gc-btn-ghost gc-btn-sm" data-nav="hf03">' + icon('edit', '#FFFFFF', 14) + '<span>Edit</span></button>' +
              '</div>' +
              '<div class="gc-summary-row"><span class="gc-muted">Dates</span><strong>' + esc(sess.dates) + '</strong></div>' +
              '<div class="gc-summary-row"><span class="gc-muted">Time</span><span>' + esc(sess.time) + '</span></div>' +
              '<div class="gc-summary-row"><span class="gc-muted">Venue</span><span>' + esc(sess.venue) + '</span></div>' +
            '</div>' +

            // Participants & Category Review Card
            '<div class="gc-card">' +
              '<div class="gc-between">' +
                '<div class="gc-row">' + icon('users', '#81A1D7', 20) + '<h3 class="gc-h3">Participants &amp; Fee Breakdown</h3></div>' +
                '<button type="button" class="gc-btn gc-btn-ghost gc-btn-sm" data-nav="hf04">' + icon('edit', '#FFFFFF', 14) + '<span>Edit</span></button>' +
              '</div>' +
              '<div class="gc-summary-row"><span class="gc-muted">Booking Type</span><strong>' + (isGroup ? 'School / Group Booking' : 'Individual Participant') + '</strong></div>' +
              '<div class="gc-summary-row"><span class="gc-muted">Category</span><strong>' + esc(cat.name) + ' (' + esc(cat.unit) + ')</strong></div>' +
              '<div class="gc-summary-row"><span class="gc-muted">Quantity</span><strong>' + state.booking.qty + ' participant' + (state.booking.qty > 1 ? 's' : '') + '</strong></div>' +
              '<div class="gc-summary-row"><span class="gc-muted">Total Payable</span><strong class="gc-gold" style="font-size:18px;">' + esc(getTotalFormatted()) + '</strong></div>' +
            '</div>' +

            // Contact Review Card
            '<div class="gc-card">' +
              '<div class="gc-between">' +
                '<div class="gc-row">' + icon('user', '#93BB7D', 20) + '<h3 class="gc-h3">Registration Contact</h3></div>' +
                '<button type="button" class="gc-btn gc-btn-ghost gc-btn-sm" data-nav="hf05">' + icon('edit', '#FFFFFF', 14) + '<span>Edit</span></button>' +
              '</div>' +
              (isGroup ? '<div class="gc-summary-row"><span class="gc-muted">School / Org</span><strong>' + esc(state.booking.schoolName || 'SMK Seri Gading (Sample)') + '</strong></div>' : '') +
              '<div class="gc-summary-row"><span class="gc-muted">' + (isGroup ? 'Teacher in charge' : 'Participant Name') + '</span><strong>' + esc(state.booking.contactName || 'Cikgu Aisyah binti Rahman (Sample)') + '</strong></div>' +
              '<div class="gc-summary-row"><span class="gc-muted">Email</span><span>' + esc(state.booking.email || 'aisyah@smksg.edu.my') + '</span></div>' +
              '<div class="gc-summary-row"><span class="gc-muted">Phone</span><span>' + esc(state.booking.phone || '012-7748910') + '</span></div>' +
            '</div>' +

            // Cancellation & Policy Checkbox
            '<div class="gc-card">' +
              '<div class="gc-label-px gc-gold">CANCELLATION &amp; PARTICIPANT TERMS</div>' +
              '<p class="gc-caption gc-muted">Free rescheduling is available up to 7 days prior to Monday start date. Participant name substitution is allowed up to 24 hours before check-in. Prices are per participant and confirmed by UTHM EduTourism.</p>' +
              '<div class="gc-check-wrap ' + (state.booking.agreedPolicy ? 'is-checked' : '') + '" id="agree-policy-toggle" role="checkbox" aria-checked="' + state.booking.agreedPolicy + '" tabindex="0">' +
                '<span class="gc-check-box">' + (state.booking.agreedPolicy ? icon('check', '#FFFFFF', 16) : '') + '</span>' +
                '<span class="gc-body-m">I confirm the participant details are accurate and agree to the GameCraft cancellation &amp; campus workshop guidelines.</span>' +
              '</div>' +
            '</div>' +

            '<div class="gc-between">' +
              '<button type="button" class="gc-btn gc-btn-ghost" data-nav="hf05">' + icon('arrow-left', '#FFFFFF', 16) + '<span>Back to Details</span></button>' +
            '</div>' +
          '</div>' +

          renderBookingSummary(
            '<button type="button" class="gc-btn gc-btn-primary" style="width:100%;" data-nav="hf07" ' + (state.booking.agreedPolicy ? '' : 'disabled') + '>' +
              '<span>Proceed to Payment</span>' + icon('arrow-right', '#FFFFFF', 18) +
            '</button>' +
            (!state.booking.agreedPolicy ? '<p class="gc-caption gc-gold" style="margin-top:8px; text-align:center;">Tick the terms checkbox to continue.</p>' : '')
          ) +
        '</div>' +
      '</section>'
    );
  }

  // --- HF-07 · PAYMENT ---
  function renderHF07() {
    var m = state.booking.paymentMethod;
    var methods = [
      { id: 'fpx', icon: 'bank', title: 'Online banking (FPX)', desc: 'Pay straight from your Malaysian bank account via FPX network.' },
      { id: 'card', icon: 'card', title: 'Credit / Debit card', desc: 'Visa or Mastercard — ideal for local or international USD39 bookings.' },
      { id: 'qr', icon: 'qr', title: 'DuitNow QR / E-Wallet', desc: 'Scan instant QR using Touch \'n Go eWallet, GrabPay, or banking app.' }
    ];

    var methodHtml = '';
    for (var i = 0; i < methods.length; i++) {
      var item = methods[i];
      var isSel = m === item.id;
      methodHtml +=
        '<button type="button" class="gc-option-tile ' + (isSel ? 'is-selected' : '') + '" data-pay-method="' + item.id + '">' +
          '<span class="gc-radio-box">' + (isSel ? icon('check', '#0F1114', 14) : '') + '</span>' +
          '<span class="gc-tile-icon">' + icon(item.icon, isSel ? '#E6D071' : '#81A1D7', 20) + '</span>' +
          '<div>' +
            '<div class="gc-body-strong">' + esc(item.title) + '</div>' +
            '<div class="gc-caption gc-muted">' + esc(item.desc) + '</div>' +
          '</div>' +
        '</button>';
    }

    var detailPanel = '';
    if (m === 'fpx') {
      detailPanel =
        '<div class="gc-card gc-stack-sm">' +
          '<label class="gc-label" for="fpx-bank">Select FPX Bank</label>' +
          '<select class="gc-select" id="fpx-bank">' +
            ['Maybank2u', 'CIMB Clicks', 'Public Bank', 'RHB Now', 'Bank Islam', 'AmBank'].map(function (b) {
              return '<option value="' + b + '" ' + (state.booking.fpxBank === b ? 'selected' : '') + '>' + b + '</option>';
            }).join('') +
          '</select>' +
          '<span class="gc-caption gc-muted">You will see a simulated FPX confirmation screen in the next step.</span>' +
        '</div>';
    } else if (m === 'card') {
      detailPanel =
        '<div class="gc-card gc-stack-md">' +
          '<div class="gc-field"><label class="gc-label">Card Number (Simulated)</label><input class="gc-input" value="' + esc(state.booking.cardNumber) + '" readonly/></div>' +
          '<div class="gc-grid-2">' +
            '<div class="gc-field"><label class="gc-label">Expiry</label><input class="gc-input" value="' + esc(state.booking.cardExpiry) + '" readonly/></div>' +
            '<div class="gc-field"><label class="gc-label">CVV</label><input class="gc-input" value="' + esc(state.booking.cardCvv) + '" readonly/></div>' +
          '</div>' +
        '</div>';
    } else {
      detailPanel =
        '<div class="gc-card gc-between">' +
          '<div class="gc-stack-sm" style="max-width:440px;">' +
            '<span class="gc-badge gc-badge-gold">DUITNOW QR · SIMULATED</span>' +
            '<div class="gc-body-strong">UTHM EduTourism Merchant QR</div>' +
            '<p class="gc-caption gc-muted">In the live deployment, scan this QR with any DuitNow-supported app, then click Confirm Payment below.</p>' +
          '</div>' +
          '<div style="padding:12px; background:#E3DAC4; border:2px solid #0F1114;">' + renderPixelQR(84) + '</div>' +
        '</div>';
    }

    return (
      '<section class="gc-container">' +
        renderBookingStepper(4) +
        '<div class="gc-booking-grid">' +
          '<div class="gc-stack-lg">' +
            '<div class="gc-stack-sm">' +
              '<span class="gc-label-px gc-gold">STEP 5 OF 5 · SIMULATED CHECKOUT</span>' +
              '<h1 class="gc-h1">Payment method</h1>' +
            '</div>' +

            '<div class="gc-alert gc-alert-info">' +
              icon('info', '#81A1D7', 20) +
              '<div>' +
                '<div class="gc-alert-title">Simulated payment for HCI prototype testing</div>' +
                '<div class="gc-alert-body">No real transaction occurs. You can simulate both a successful payment and a payment failure recovery flow below.</div>' +
              '</div>' +
            '</div>' +

            '<div class="gc-stack-md">' + methodHtml + '</div>' +
            detailPanel +

            // Prototype Outcome Toggle (Directly tests Scope requirement: Processing / Success / Failure)
            '<div class="gc-card">' +
              '<div class="gc-between">' +
                '<div>' +
                  '<div class="gc-label-px gc-gold">HCI TEST OUTCOME SIMULATOR</div>' +
                  '<div class="gc-caption gc-muted">Choose which payment result to simulate for usability testing:</div>' +
                '</div>' +
                '<div class="gc-segmented">' +
                  '<button type="button" class="gc-seg-btn ' + (state.booking.simulateOutcome === 'success' ? 'is-active' : '') + '" data-sim-outcome="success">' +
                    icon('check', state.booking.simulateOutcome === 'success' ? '#0F1114' : '#93BB7D', 15) + '<span>Success</span>' +
                  '</button>' +
                  '<button type="button" class="gc-seg-btn ' + (state.booking.simulateOutcome === 'failed' ? 'is-active' : '') + '" data-sim-outcome="failed">' +
                    icon('alert', state.booking.simulateOutcome === 'failed' ? '#0F1114' : '#B33F2E', 15) + '<span>Failure</span>' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="gc-between">' +
              '<button type="button" class="gc-btn gc-btn-ghost" data-nav="hf06">' + icon('arrow-left', '#FFFFFF', 16) + '<span>Back to Review</span></button>' +
            '</div>' +
          '</div>' +

          renderBookingSummary(
            '<button type="button" class="gc-btn gc-btn-secondary" style="width:100%;" id="pay-now-btn">' +
              icon('lock', '#0F1114', 16) + '<span>Pay ' + esc(getTotalFormatted()) + ' Now</span>' +
            '</button>'
          ) +
        '</div>' +
      '</section>'
    );
  }

  // --- HF-08 · PAYMENT STATUS (Processing / Success / Failed) ---
  function renderHF08() {
    var phase = state.booking.paymentPhase;
    var body = '';

    if (phase === 'processing') {
      body =
        '<div class="gc-card gc-stack-lg" style="max-width:680px; margin:0 auto; text-align:center; padding:44px 36px;">' +
          '<div style="margin:0 auto;">' + renderLogoMark(56) + '</div>' +
          '<span class="gc-badge gc-badge-blue" style="margin:0 auto;">PROCESSING TRANSACTION</span>' +
          '<h1 class="gc-h1">Verifying your payment...</h1>' +
          '<p class="gc-body-m gc-muted">Connecting to ' + esc(formatMethodLabel(state.booking.paymentMethod)) + ' and holding ' + state.booking.qty + ' seat(s) at IsianPadu Studio.</p>' +
          '<div class="gc-progress-track"><div class="gc-progress-fill" style="width:68%;"></div></div>' +
          '<p class="gc-caption gc-muted">Please do not close this window (simulated 1.5s verification)...</p>' +
        '</div>';
    } else if (phase === 'success') {
      body =
        '<div class="gc-card gc-card-featured gc-stack-lg" style="max-width:700px; margin:0 auto; padding:44px 36px;">' +
          '<div class="gc-row">' +
            '<span class="gc-tile-icon" style="border-color:var(--gc-grass-500); background:#10240e;">' + icon('check', '#93BB7D', 24) + '</span>' +
            '<div>' +
              '<span class="gc-badge gc-badge-green">PAYMENT CONFIRMED</span>' +
              '<h1 class="gc-h1" style="margin-top:6px;">Payment successful!</h1>' +
            '</div>' +
          '</div>' +
          '<div class="gc-alert gc-alert-success">' +
            icon('check', '#93BB7D', 20) +
            '<div>' +
              '<div class="gc-alert-title">Seats locked &amp; booking recorded</div>' +
              '<div class="gc-alert-body">Reference <strong>' + esc(state.booking.confirmedRef) + '</strong> has been logged in the UTHM GameCraft Organiser Dashboard.</div>' +
            '</div>' +
          '</div>' +
          '<div class="gc-summary-row"><span class="gc-muted">Amount Paid</span><strong class="gc-gold">' + esc(getTotalFormatted()) + '</strong></div>' +
          '<div class="gc-summary-row"><span class="gc-muted">Method</span><span>' + esc(formatMethodLabel(state.booking.paymentMethod)) + '</span></div>' +
          '<div class="gc-summary-row"><span class="gc-muted">Session</span><span>' + esc(getSelectedSession().dates) + '</span></div>' +
          '<div class="gc-row" style="padding-top:8px;">' +
            '<button type="button" class="gc-btn gc-btn-secondary" data-nav="hf09">' + icon('ticket', '#0F1114', 18) + '<span>Open E-Ticket &amp; Confirmation</span></button>' +
            '<button type="button" class="gc-btn gc-btn-ghost" data-nav="hf10"><span>Inspect in Organiser View</span></button>' +
          '</div>' +
        '</div>';
    } else {
      body =
        '<div class="gc-card gc-stack-lg" style="max-width:700px; margin:0 auto; padding:44px 36px; border-color:var(--gc-curb-red);">' +
          '<div class="gc-row">' +
            '<span class="gc-tile-icon" style="border-color:var(--gc-curb-red); background:#2b1311;">' + icon('alert', '#B33F2E', 24) + '</span>' +
            '<div>' +
              '<span class="gc-badge gc-badge-red">PAYMENT FAILED</span>' +
              '<h1 class="gc-h1" style="margin-top:6px;">Authorization did not complete</h1>' +
            '</div>' +
          '</div>' +
          '<div class="gc-alert gc-alert-error">' +
            icon('alert', '#B33F2E', 20) +
            '<div>' +
              '<div class="gc-alert-title">Simulated gateway timeout (Code: FPX-408)</div>' +
              '<div class="gc-alert-body">No charge was made and all your registration details are safely saved. Your ' + state.booking.qty + ' seat(s) remain held for 15 minutes while you retry.</div>' +
            '</div>' +
          '</div>' +
          '<div class="gc-row" style="padding-top:8px;">' +
            '<button type="button" class="gc-btn gc-btn-primary" id="retry-payment-success">' + icon('arrow-right', '#FFFFFF', 18) + '<span>Retry Payment (Simulate Success)</span></button>' +
            '<button type="button" class="gc-btn gc-btn-ghost" data-nav="hf07">' + icon('arrow-left', '#FFFFFF', 16) + '<span>Change Payment Method</span></button>' +
          '</div>' +
        '</div>';
    }

    return '<section class="gc-section gc-editor-grid"><div class="gc-container">' + body + '</div></section>';
  }

  // --- HF-09 · BOOKING CONFIRMATION (Curb/Cream E-Ticket) ---
  function renderPixelQR(size) {
    var s = size || 120;
    var cells = [
      '1111101011111',
      '1000100110001',
      '1010101010101',
      '1000101110001',
      '1111101011111',
      '0000001100000',
      '1011010110110',
      '0100111001001',
      '1111100111010',
      '1000101000101',
      '1010101110111',
      '1000100101001',
      '1111101011101'
    ];
    var rects = '';
    for (var r = 0; r < cells.length; r++) {
      for (var c = 0; c < cells[r].length; c++) {
        if (cells[r][c] === '1') {
          rects += '<rect x="' + (c + 1) + '" y="' + (r + 1) + '" width="1" height="1"/>';
        }
      }
    }
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 15 15" fill="#0F1114" shape-rendering="crispEdges" aria-label="Check-in QR code">' + rects + '</svg>';
  }

  function renderHF09() {
    var sess = getSelectedSession();
    var cat = getCategory();
    var ref = state.booking.confirmedRef || 'GC-2026-DEMO';
    var contact = state.booking.contactName || (state.booking.mode === 'group' ? 'Cikgu Aisyah binti Rahman' : 'Danish Ghozian Pramudya');
    var org = state.booking.mode === 'group' ? (state.booking.schoolName || 'SMK Seri Gading') : 'Individual Participant';

    return (
      '<section class="gc-section">' +
        '<div class="gc-container gc-stack-lg" style="max-width:1020px;">' +
          '<div class="gc-between no-print">' +
            '<div class="gc-stack-sm">' +
              '<span class="gc-badge gc-badge-green">BOOKING CONFIRMED · READY FOR CHECK-IN</span>' +
              '<h1 class="gc-h1">Your GameCraft E-Ticket</h1>' +
            '</div>' +
            '<div class="gc-row">' +
              '<button type="button" class="gc-btn gc-btn-secondary" id="print-ticket-btn">' + icon('download', '#0F1114', 18) + '<span>Print / Save PDF</span></button>' +
              '<button type="button" class="gc-btn gc-btn-ghost" id="download-ics-btn">' + icon('calendar', '#FFFFFF', 18) + '<span>Add to Calendar (.ics)</span></button>' +
            '</div>' +
          '</div>' +

          // Tactile Curb/Cream E-Ticket (SG-2: curb/cream #E3DAC4 specifically designated for E-Ticket!)
          '<article class="gc-eticket">' +
            '<div class="gc-eticket-main">' +
              '<div class="gc-between">' +
                '<div class="gc-row">' +
                  renderLogoMark(38) +
                  '<div>' +
                    '<div style="font-family:var(--gc-font-pixel); font-weight:700; font-size:22px; color:#0F1114;">GameCraft · UTHM</div>' +
                    '<div style="font-size:12px; font-weight:600; letter-spacing:1px; color:#3E3937;">EDUTOURISM UNITY WORKSHOP E-TICKET</div>' +
                  '</div>' +
                '</div>' +
                '<span class="gc-badge gc-badge-green">PAID · ' + esc(getTotalFormatted()) + '</span>' +
              '</div>' +

              '<div class="gc-eticket-kv">' +
                '<div><div class="gc-eticket-label">Booking Reference</div><div class="gc-eticket-val" style="font-family:var(--gc-font-pixel); font-size:20px;">' + esc(ref) + '</div></div>' +
                '<div><div class="gc-eticket-label">Workshop Dates</div><div class="gc-eticket-val">' + esc(sess.dates) + '</div></div>' +
                '<div><div class="gc-eticket-label">' + (state.booking.mode === 'group' ? 'Teacher in Charge' : 'Participant') + '</div><div class="gc-eticket-val">' + esc(contact) + '</div></div>' +
                '<div><div class="gc-eticket-label">Institution / Type</div><div class="gc-eticket-val">' + esc(org) + '</div></div>' +
                '<div><div class="gc-eticket-label">Category &amp; Seats</div><div class="gc-eticket-val">' + esc(cat.name) + ' · ' + state.booking.qty + ' Seat(s)</div></div>' +
                '<div><div class="gc-eticket-label">Venue &amp; Time</div><div class="gc-eticket-val">IsianPadu Studio, FSKTM · 9 AM–5 PM</div></div>' +
              '</div>' +
            '</div>' +

            '<div class="gc-eticket-stub">' +
              '<div class="gc-eticket-label">SCAN AT FSKTM DESK</div>' +
              '<div style="padding:10px; background:#FFFFFF; border:2px solid #0F1114;">' + renderPixelQR(126) + '</div>' +
              '<div style="font-family:var(--gc-font-pixel); font-size:16px; font-weight:700;">' + esc(ref) + '</div>' +
              '<div style="font-size:12px; color:#3E3937;">Valid for ' + state.booking.qty + ' entrant(s)</div>' +
            '</div>' +
          '</article>' +

          '<div class="gc-grid-2 no-print">' +
            '<div class="gc-card">' +
              '<span class="gc-label-px gc-gold">DAY 1 CHECK-IN CHECKLIST</span>' +
              '<ul class="gc-stack-sm" style="list-style:none;">' +
                '<li class="gc-check-item gc-caption">' + icon('check', '#93BB7D', 15) + '<span>Arrive at IsianPadu Studio, FSKTM by 8.45 AM Monday</span></li>' +
                '<li class="gc-check-item gc-caption">' + icon('check', '#93BB7D', 15) + '<span>Show this E-Ticket QR on phone or printed copy</span></li>' +
                '<li class="gc-check-item gc-caption">' + icon('check', '#93BB7D', 15) + '<span>Optional: bring a USB flash drive to copy your Unity game</span></li>' +
              '</ul>' +
            '</div>' +
            '<div class="gc-card">' +
              '<span class="gc-label-px gc-gold">NEED ASSISTANCE?</span>' +
              '<div class="gc-body-strong">Mr. Muhammad Fakri Othman (PIC)</div>' +
              '<div class="gc-caption gc-muted">Phone: 07-9508974 · Email: fakri@uthm.edu.my</div>' +
              '<div class="gc-row" style="margin-top:8px;">' +
                '<button type="button" class="gc-btn gc-btn-primary gc-btn-sm" data-nav="hf10"><span>View in Organiser Dashboard</span></button>' +
                '<button type="button" class="gc-btn gc-btn-ghost gc-btn-sm" data-nav="hf01"><span>Back to Home</span></button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  // --- HF-10 · ORGANISER DASHBOARD ---
  function renderHF10() {
    var totalBookings = state.bookings.length;
    var confirmedSeats = 0;
    var revenueRM = 0;
    var pendingCount = 0;

    for (var i = 0; i < state.bookings.length; i++) {
      var b = state.bookings[i];
      if (b.status === 'Confirmed') {
        confirmedSeats += b.qty;
        revenueRM += b.amountRM;
      } else if (b.status === 'Pending') {
        pendingCount++;
      }
    }

    var q = state.orgSearch.toLowerCase().trim();
    var filtered = state.bookings.filter(function (b) {
      var matchCat = state.orgCategoryFilter === 'all' || b.category === state.orgCategoryFilter;
      var matchQ = !q ||
        b.ref.toLowerCase().indexOf(q) !== -1 ||
        b.contactName.toLowerCase().indexOf(q) !== -1 ||
        b.orgName.toLowerCase().indexOf(q) !== -1 ||
        b.sessionDates.toLowerCase().indexOf(q) !== -1;
      return matchCat && matchQ;
    });

    var sessionRows = state.sessions.map(function (s) {
      var pct = Math.round((s.booked / s.capacity) * 100);
      var rem = getRemainingSeats(s);
      var tone = rem === 0 ? 'red' : (rem <= 5 ? 'gold' : 'green');
      return (
        '<div class="gc-card" style="padding:18px;">' +
          '<div class="gc-between">' +
            '<strong>' + esc(s.dates) + '</strong>' +
            '<span class="gc-badge gc-badge-' + tone + '">' + s.booked + '/' + s.capacity + '</span>' +
          '</div>' +
          '<div class="gc-progress-track"><div class="gc-progress-fill" style="width:' + pct + '%; background:' + (rem === 0 ? 'var(--gc-curb-red)' : (rem <= 5 ? 'var(--gc-gold-400)' : 'var(--gc-grass-500)')) + ';"></div></div>' +
          '<div class="gc-caption gc-muted">' + (rem === 0 ? 'Full capacity reached' : rem + ' seats remaining · ' + s.code) + '</div>' +
        '</div>'
      );
    }).join('');

    var rowsHtml = filtered.map(function (b) {
      var stTone = b.status === 'Confirmed' ? 'green' : (b.status === 'Pending' ? 'gold' : 'red');
      return (
        '<tr>' +
          '<td class="gc-nowrap"><strong style="font-family:var(--gc-font-pixel); font-size:15px;">' + esc(b.ref) + '</strong><div class="gc-caption gc-muted">' + esc(b.createdAt) + '</div></td>' +
          '<td><strong>' + esc(b.contactName) + '</strong><div class="gc-caption gc-muted">' + esc(b.orgName) + ' · ' + esc(b.email) + '</div></td>' +
          '<td class="gc-nowrap">' + esc(b.sessionDates) + '</td>' +
          '<td><span class="gc-badge gc-badge-neutral">' + esc(b.category.toUpperCase()) + '</span></td>' +
          '<td><strong>' + b.qty + '</strong></td>' +
          '<td class="gc-gold gc-nowrap"><strong>' + esc(b.totalDisplay) + '</strong></td>' +
          '<td><span class="gc-badge gc-badge-' + stTone + '">' + esc(b.status) + '</span></td>' +
          '<td class="gc-nowrap"><button type="button" class="gc-btn gc-btn-ghost gc-btn-sm" data-cycle-status="' + esc(b.ref) + '">Toggle Status</button></td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<section class="gc-editor-grid" style="padding:36px 0;">' +
        '<div class="gc-container gc-between">' +
          '<div class="gc-stack-sm">' +
            '<div class="gc-row">' +
              '<span class="gc-badge gc-badge-gold">ORGANISER VIEW · FSKTM PIC</span>' +
              '<span class="gc-badge gc-badge-neutral">MR. MUHAMMAD FAKRI OTHMAN</span>' +
            '</div>' +
            '<h1 class="gc-h1">GameCraft Organiser Dashboard</h1>' +
          '</div>' +
          '<div class="gc-row">' +
            '<button type="button" class="gc-btn gc-btn-secondary gc-btn-sm" id="export-csv-btn">' + icon('download', '#0F1114', 16) + '<span>Export CSV</span></button>' +
            '<button type="button" class="gc-btn gc-btn-primary gc-btn-sm" data-nav="hf03">' + icon('plus', '#FFFFFF', 16) + '<span>New Booking</span></button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="gc-section">' +
        '<div class="gc-container gc-stack-lg">' +
          // KPI Row
          '<div class="gc-grid-4">' +
            '<div class="gc-card"><span class="gc-label-px gc-muted">TOTAL BOOKINGS</span><div class="gc-display-l">' + totalBookings + '</div><span class="gc-caption gc-green">Live synced with prototype</span></div>' +
            '<div class="gc-card"><span class="gc-label-px gc-muted">CONFIRMED SEATS</span><div class="gc-display-l gc-gold">' + confirmedSeats + '</div><span class="gc-caption gc-muted">Across 4 scheduled sessions</span></div>' +
            '<div class="gc-card"><span class="gc-label-px gc-muted">EST. REVENUE (RM)</span><div class="gc-display-l">RM' + revenueRM + '</div><span class="gc-caption gc-muted">Includes USD est. conversion</span></div>' +
            '<div class="gc-card"><span class="gc-label-px gc-muted">PENDING APPROVAL</span><div class="gc-display-l" style="color:var(--gc-gold-400);">' + pendingCount + '</div><span class="gc-caption gc-muted">School/delegation checks</span></div>' +
          '</div>' +

          // Session Capacity Grid
          '<div class="gc-stack-md">' +
            '<h2 class="gc-h2">Session Capacity Monitor</h2>' +
            '<div class="gc-grid-4">' + sessionRows + '</div>' +
          '</div>' +

          // Bookings Table
          '<div class="gc-stack-md">' +
            '<div class="gc-between">' +
              '<h2 class="gc-h2">Participant &amp; School Bookings</h2>' +
              '<div class="gc-row">' +
                '<input type="search" class="gc-input" id="org-search-input" style="width:260px; min-height:40px;" placeholder="Search ref, name, school..." value="' + esc(state.orgSearch) + '" />' +
                '<select class="gc-select" id="org-cat-filter" style="width:180px; min-height:40px;">' +
                  '<option value="all" ' + (state.orgCategoryFilter === 'all' ? 'selected' : '') + '>All Categories</option>' +
                  '<option value="school" ' + (state.orgCategoryFilter === 'school' ? 'selected' : '') + '>School (RM49)</option>' +
                  '<option value="local" ' + (state.orgCategoryFilter === 'local' ? 'selected' : '') + '>Local (RM99)</option>' +
                  '<option value="international" ' + (state.orgCategoryFilter === 'international' ? 'selected' : '') + '>International (USD39)</option>' +
                '</select>' +
              '</div>' +
            '</div>' +

            '<div class="gc-table-wrap">' +
              '<table class="gc-table">' +
                '<thead><tr>' +
                  '<th>Ref</th><th>Contact / School</th><th>Session</th><th>Category</th><th>Seats</th><th>Total</th><th>Status</th><th>Action</th>' +
                '</tr></thead>' +
                '<tbody>' + (rowsHtml || '<tr><td colspan="8" style="text-align:center; padding:32px;" class="gc-muted">No matching bookings found.</td></tr>') + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  // --- ALL 10 SCREENS FLOW MAP OVERVIEW ---
  function renderFlowMap() {
    var screens = [
      { id: 'hf01', name: 'HF-01 · Home', desc: 'Hero ("From player to creator."), interactive Unity editor preview, 4-step pipeline, clear per-participant pricing strip, school CTA.' },
      { id: 'hf02', name: 'HF-02 · Programme Details', desc: 'Full 2-day Mon–Tue curriculum, Expected Outcomes, Included facilities, IsianPadu Studio venue & PIC card, SDG 11–15, Policy/FAQ accordion.' },
      { id: 'hf03', name: 'HF-03 · Choose Session', desc: '5-step booking stepper, filterable Mon–Tue dates, real-time seat availability (Open / 4 Seats Left / Full disabled) + sticky summary.' },
      { id: 'hf04', name: 'HF-04 · Participants & Category', desc: 'SG-4 Individual vs School Group segmented toggle, School RM49 / Local RM99 / Int\'l USD39 option tiles with eligibility, seat-capped quantity stepper.' },
      { id: 'hf05', name: 'HF-05 · Registration Details', desc: 'Adaptive form (Teacher in charge vs Individual), accessible top labels, inline WCAG error state validation + Fill sample data helper.' },
      { id: 'hf06', name: 'HF-06 · Review Booking', desc: 'Complete booking summary with inline Edit jump-links back to steps 1–3, itemized fee calculation, required cancellation policy checkbox.' },
      { id: 'hf07', name: 'HF-07 · Payment', desc: 'Simulated checkout with SG-4 Option tiles (FPX, Credit/Debit Card, DuitNow QR) + HCI test toggle for Success vs Failure simulation.' },
      { id: 'hf08', name: 'HF-08 · Payment Status', desc: 'Animated pixel processing progress bar branching to Payment Confirmed OR Payment Failed with full error recovery (retry / switch method).' },
      { id: 'hf09', name: 'HF-09 · Booking Confirmation', desc: 'Tactile curb/cream (#E3DAC4) E-Ticket with check-in QR, print/PDF stylesheet, real .ics calendar download, and Day-1 checklist.' },
      { id: 'hf10', name: 'HF-10 · Organiser Dashboard', desc: 'FSKTM PIC dashboard with KPI cards, session capacity progress bars synced live with new bookings, searchable table & CSV export.' }
    ];

    var grid = screens.map(function (sc) {
      return (
        '<div class="gc-artboard-card">' +
          '<div class="gc-artboard-head">' +
            '<strong style="font-family:var(--gc-font-pixel); font-size:18px; color:var(--gc-gold-400);">' + sc.name + '</strong>' +
            '<button type="button" class="gc-btn gc-btn-primary gc-btn-sm" data-nav="' + sc.id + '">Open Screen</button>' +
          '</div>' +
          '<div class="gc-artboard-body">' +
            '<p>' + sc.desc + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="gc-overview-banner">' +
        '<div>' +
          '<span class="gc-badge gc-badge-gold">10-SCREEN ARCHITECTURE · DESKTOP 1440</span>' +
          '<h1 class="gc-h2" style="margin-top:6px;">GameCraft Hi-Fi Prototype Flow Map</h1>' +
        '</div>' +
        '<button type="button" class="gc-btn gc-btn-secondary gc-btn-sm" id="close-flow-map">Return to Interactive Screen</button>' +
      '</div>' +
      '<div class="gc-artboard-grid">' + grid + '</div>'
    );
  }

  // =========================================================================
  // 7. RENDER & EVENT BINDING
  // =========================================================================
  function render() {
    var main = document.getElementById('app-main');
    var select = document.getElementById('proto-screen-select');
    var mapBtn = document.getElementById('proto-map-btn');

    if (state.overviewMode) {
      main.innerHTML = renderFlowMap();
      mapBtn.classList.add('is-active');
    } else {
      mapBtn.classList.remove('is-active');
      select.value = state.screen;
      switch (state.screen) {
        case 'hf01': main.innerHTML = renderHF01(); break;
        case 'hf02': main.innerHTML = renderHF02(); break;
        case 'hf03': main.innerHTML = renderHF03(); break;
        case 'hf04': main.innerHTML = renderHF04(); break;
        case 'hf05': main.innerHTML = renderHF05(); break;
        case 'hf06': main.innerHTML = renderHF06(); break;
        case 'hf07': main.innerHTML = renderHF07(); break;
        case 'hf08': main.innerHTML = renderHF08(); break;
        case 'hf09': main.innerHTML = renderHF09(); break;
        case 'hf10': main.innerHTML = renderHF10(); break;
        default: main.innerHTML = renderHF01();
      }
    }

    // Highlight active top nav link
    var navLinks = document.querySelectorAll('.gc-nav-link[data-nav]');
    for (var i = 0; i < navLinks.length; i++) {
      var target = navLinks[i].getAttribute('data-nav');
      var isBookingFlow = ['hf03', 'hf04', 'hf05', 'hf06', 'hf07', 'hf08', 'hf09'].indexOf(state.screen) !== -1;
      var active = !state.overviewMode && (target === state.screen || (target === 'hf03' && isBookingFlow));
      navLinks[i].classList.toggle('is-active', active);
    }

    bindScreenEvents();
  }

  function validateDetailsForm() {
    var b = state.booking;
    var errs = {};
    if (b.mode === 'group' && !b.schoolName.trim()) {
      errs.schoolName = 'Please enter the school or institution name.';
    }
    if (!b.contactName.trim()) {
      errs.contactName = b.mode === 'group' ? 'Please enter the teacher in charge name.' : 'Please enter your full name.';
    }
    if (!b.email.trim() || b.email.indexOf('@') === -1 || b.email.indexOf('.') === -1) {
      errs.email = 'Please enter a valid email address (e.g. name@school.edu.my).';
    }
    if (!b.phone.trim() || b.phone.trim().length < 8) {
      errs.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!b.idNumber.trim()) {
      errs.idNumber = b.mode === 'group' ? 'Please state student age or form level.' : 'Please enter your IC, Student ID, or Passport.';
    }
    state.formErrors = errs;
    return Object.keys(errs).length === 0;
  }

  function syncFormInputsFromDOM() {
    var fields = ['schoolName', 'contactName', 'email', 'phone', 'idNumber', 'experience', 'notes'];
    for (var i = 0; i < fields.length; i++) {
      var el = document.getElementById('f-' + fields[i]);
      if (el) state.booking[fields[i]] = el.value;
    }
  }

  function downloadICS() {
    var sess = getSelectedSession();
    var ref = state.booking.confirmedRef || 'GC-2026-DEMO';
    var ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//UTHM EduTourism//GameCraft//EN',
      'BEGIN:VEVENT',
      'SUMMARY:GameCraft Unity Workshop (' + ref + ')',
      'LOCATION:IsianPadu Studio, FSKTM, UTHM',
      'DESCRIPTION:GameCraft: A Beginner\'s Journey into Unity Development. Session: ' + sess.dates + '. PIC: Mr. Muhammad Fakri Othman (fakri@uthm.edu.my)',
      'DTSTART:20270118T090000',
      'DTEND:20270119T170000',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'GameCraft-' + ref + '.ics';
    a.click();
  }

  function exportBookingsCSV() {
    var header = ['Ref', 'Date Created', 'Contact Name', 'School/Org', 'Email', 'Session', 'Category', 'Seats', 'Total', 'Status'];
    var lines = [header.join(',')];
    for (var i = 0; i < state.bookings.length; i++) {
      var b = state.bookings[i];
      lines.push([b.ref, b.createdAt, b.contactName, b.orgName, b.email, b.sessionDates, b.category, b.qty, b.totalDisplay, b.status]
        .map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(','));
    }
    var blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'GameCraft-Bookings-UTHM.csv';
    a.click();
  }

  function bindScreenEvents() {
    var main = document.getElementById('app-main');

    // Note: [data-nav] clicks are handled via delegated listener on #app-main in init()

    // HF-01 Unity Preview Toggle
    var playBtn = document.getElementById('toggle-unity-play');
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        state.unityPlaying = !state.unityPlaying;
        render();
      });
    }

    // HF-01 Quick category pickers
    var catPicks = main.querySelectorAll('[data-pick-category]');
    for (var c = 0; c < catPicks.length; c++) {
      catPicks[c].addEventListener('click', function () {
        var catId = this.getAttribute('data-pick-category');
        state.booking.category = catId;
        state.booking.mode = catId === 'school' ? 'group' : 'individual';
        state.booking.qty = catId === 'school' ? 5 : 1;
        navigate('hf03');
      });
    }

    var groupCta = main.querySelector('[data-quick-group]');
    if (groupCta) {
      groupCta.addEventListener('click', function () {
        state.booking.mode = 'group';
        state.booking.category = 'school';
        state.booking.qty = 10;
        navigate('hf03');
      });
    }

    // HF-02 FAQ accordion
    var faqBtns = main.querySelectorAll('[data-faq]');
    for (var f = 0; f < faqBtns.length; f++) {
      faqBtns[f].addEventListener('click', function () {
        var idx = parseInt(this.getAttribute('data-faq'), 10);
        state.openFaq = state.openFaq === idx ? -1 : idx;
        render();
      });
    }

    // HF-03 Session filter & select
    var filterBtns = main.querySelectorAll('[data-sess-filter]');
    for (var sf = 0; sf < filterBtns.length; sf++) {
      filterBtns[sf].addEventListener('click', function () {
        state.sessionFilter = this.getAttribute('data-sess-filter');
        render();
      });
    }

    var sessBtns = main.querySelectorAll('[data-select-session]');
    for (var sb = 0; sb < sessBtns.length; sb++) {
      sessBtns[sb].addEventListener('click', function () {
        state.booking.sessionId = this.getAttribute('data-select-session');
        var rem = getRemainingSeats(getSelectedSession());
        if (state.booking.qty > rem && rem > 0) state.booking.qty = rem;
        render();
      });
    }

    // HF-04 Segmented mode, category, qty
    var modeBtns = main.querySelectorAll('[data-set-mode]');
    for (var mb = 0; mb < modeBtns.length; mb++) {
      modeBtns[mb].addEventListener('click', function () {
        state.booking.mode = this.getAttribute('data-set-mode');
        if (state.booking.mode === 'individual' && state.booking.qty > 4) state.booking.qty = 1;
        if (state.booking.mode === 'group' && state.booking.qty < 2) state.booking.qty = Math.min(5, getRemainingSeats(getSelectedSession()));
        render();
      });
    }

    var selCatBtns = main.querySelectorAll('[data-select-cat]');
    for (var sc = 0; sc < selCatBtns.length; sc++) {
      selCatBtns[sc].addEventListener('click', function () {
        state.booking.category = this.getAttribute('data-select-cat');
        render();
      });
    }

    var qtyMinus = document.getElementById('qty-minus');
    var qtyPlus = document.getElementById('qty-plus');
    if (qtyMinus) {
      qtyMinus.addEventListener('click', function () {
        if (state.booking.qty > 1) {
          state.booking.qty--;
          render();
        }
      });
    }
    if (qtyPlus) {
      qtyPlus.addEventListener('click', function () {
        var rem = getRemainingSeats(getSelectedSession());
        if (state.booking.qty < rem) {
          state.booking.qty++;
          render();
        }
      });
    }

    // HF-05 Registration Form
    var regForm = document.getElementById('reg-details-form');
    if (regForm) {
      var submitHandler = function (e) {
        if (e) e.preventDefault();
        syncFormInputsFromDOM();
        if (validateDetailsForm()) {
          navigate('hf06');
        } else {
          render();
        }
      };
      regForm.addEventListener('submit', submitHandler);
      var sumSubmit = document.getElementById('summary-submit-details');
      if (sumSubmit) sumSubmit.addEventListener('click', submitHandler);

      var fillBtn = document.getElementById('fill-sample-btn');
      if (fillBtn) {
        fillBtn.addEventListener('click', function () {
          if (state.booking.mode === 'group') {
            state.booking.schoolName = 'SMK Seri Gading, Batu Pahat';
            state.booking.contactName = 'Cikgu Aisyah binti Rahman';
            state.booking.email = 'aisyah.rahman@smksg.edu.my';
            state.booking.phone = '012-7748910';
            state.booking.idNumber = 'Form 4 STEM Club (Ages 16)';
            state.booking.notes = 'Students bringing USB drives for Unity project backup.';
          } else {
            state.booking.contactName = 'Danish Ghozian Pramudya';
            state.booking.email = 'danish.ghozi@uthm.edu.my';
            state.booking.phone = '011-28491032';
            state.booking.idNumber = 'JI260004';
            state.booking.notes = 'Excited to build a 2D platformer prototype!';
          }
          state.formErrors = {};
          render();
        });
      }
    }

    // HF-06 Policy Checkbox
    var agreeEl = document.getElementById('agree-policy-toggle');
    if (agreeEl) {
      var toggleAgree = function () {
        state.booking.agreedPolicy = !state.booking.agreedPolicy;
        render();
      };
      agreeEl.addEventListener('click', toggleAgree);
      agreeEl.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleAgree(); }
      });
    }

    // HF-07 Payment
    var payMethodBtns = main.querySelectorAll('[data-pay-method]');
    for (var pm = 0; pm < payMethodBtns.length; pm++) {
      payMethodBtns[pm].addEventListener('click', function () {
        state.booking.paymentMethod = this.getAttribute('data-pay-method');
        render();
      });
    }
    var bankSel = document.getElementById('fpx-bank');
    if (bankSel) {
      bankSel.addEventListener('change', function () { state.booking.fpxBank = this.value; });
    }
    var simBtns = main.querySelectorAll('[data-sim-outcome]');
    for (var so = 0; so < simBtns.length; so++) {
      simBtns[so].addEventListener('click', function () {
        state.booking.simulateOutcome = this.getAttribute('data-sim-outcome');
        render();
      });
    }
    var payNow = document.getElementById('pay-now-btn');
    if (payNow) {
      payNow.addEventListener('click', function () {
        state.booking.confirmedRef = null;
        navigate('hf08');
      });
    }

    // HF-08 Retry payment
    var retryBtn = document.getElementById('retry-payment-success');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        state.booking.simulateOutcome = 'success';
        state.booking.confirmedRef = null;
        startSimulatedPayment();
      });
    }

    // HF-09 Print & ICS
    var printBtn = document.getElementById('print-ticket-btn');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
    var icsBtn = document.getElementById('download-ics-btn');
    if (icsBtn) icsBtn.addEventListener('click', downloadICS);

    // HF-10 Organiser Dashboard
    var orgSearch = document.getElementById('org-search-input');
    if (orgSearch) {
      orgSearch.addEventListener('input', function () {
        state.orgSearch = this.value;
        var pos = this.selectionStart;
        render();
        var next = document.getElementById('org-search-input');
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }
    var orgCat = document.getElementById('org-cat-filter');
    if (orgCat) {
      orgCat.addEventListener('change', function () {
        state.orgCategoryFilter = this.value;
        render();
      });
    }
    var cycleBtns = main.querySelectorAll('[data-cycle-status]');
    for (var cb = 0; cb < cycleBtns.length; cb++) {
      cycleBtns[cb].addEventListener('click', function () {
        var ref = this.getAttribute('data-cycle-status');
        var order = ['Confirmed', 'Pending', 'Cancelled'];
        for (var j = 0; j < state.bookings.length; j++) {
          if (state.bookings[j].ref === ref) {
            var cur = order.indexOf(state.bookings[j].status);
            state.bookings[j].status = order[(cur + 1) % order.length];
            break;
          }
        }
        render();
      });
    }
    var csvBtn = document.getElementById('export-csv-btn');
    if (csvBtn) csvBtn.addEventListener('click', exportBookingsCSV);

    // Close Flow Map
    var closeMap = document.getElementById('close-flow-map');
    if (closeMap) {
      closeMap.addEventListener('click', function () {
        state.overviewMode = false;
        document.body.classList.remove('is-overview-mode');
        render();
      });
    }
  }

  // =========================================================================
  // 8. INITIALIZATION
  // =========================================================================
  function init() {
    // Inject SG-1 Logo Marks & static navbar icons
    var navLogo = document.getElementById('nav-logo-mark');
    if (navLogo) navLogo.innerHTML = renderLogoMark(40);
    var footLogo = document.getElementById('footer-logo-mark');
    if (footLogo) footLogo.innerHTML = renderLogoMark(34);

    var iconSlots = document.querySelectorAll('[data-icon]');
    for (var i = 0; i < iconSlots.length; i++) {
      iconSlots[i].innerHTML = icon(iconSlots[i].getAttribute('data-icon'), 'currentColor', 16);
    }

    // Delegated navigation listener on #app-main (works for every button & Booking Summary CTA)
    var appMain = document.getElementById('app-main');
    if (appMain) {
      appMain.addEventListener('click', function (e) {
        var navBtn = e.target && e.target.closest ? e.target.closest('[data-nav]') : null;
        if (navBtn && !navBtn.disabled) {
          var dest = navBtn.getAttribute('data-nav');
          if (dest) navigate(dest);
        }
      });
    }

    // Header & Footer nav listeners
    var globalNav = document.querySelectorAll('header [data-nav], footer [data-nav]');
    for (var g = 0; g < globalNav.length; g++) {
      globalNav[g].addEventListener('click', function () {
        navigate(this.getAttribute('data-nav'));
      });
    }

    // Prototype Dock toggle & listeners
    var dockEl = document.getElementById('proto-dock');
    var toggleDockBtn = document.getElementById('proto-toggle-btn');
    if (dockEl && toggleDockBtn) {
      toggleDockBtn.addEventListener('click', function () {
        var collapsed = dockEl.classList.toggle('is-collapsed');
        toggleDockBtn.textContent = collapsed ? 'HCI Bar ▸' : 'HCI Bar ▾';
      });
    }
    var screenSelect = document.getElementById('proto-screen-select');
    if (screenSelect) {
      screenSelect.addEventListener('change', function () {
        navigate(this.value);
      });
    }
    var mapBtn = document.getElementById('proto-map-btn');
    if (mapBtn) {
      mapBtn.addEventListener('click', function () {
        state.overviewMode = !state.overviewMode;
        document.body.classList.toggle('is-overview-mode', state.overviewMode);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      });
    }
    var resetBtn = document.getElementById('proto-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (paymentTimer) clearTimeout(paymentTimer);
        state = createFreshState();
        document.body.classList.remove('is-overview-mode');
        render();
      });
    }

    // Support deep links like index.html#hf04 from userflow.html
    var initialHash = (window.location.hash || '').replace('#', '').toLowerCase();
    if (/^hf(0[1-9]|10)$/.test(initialHash)) {
      state.screen = initialHash;
    }

    render();
    if (state.screen === 'hf08') {
      startSimulatedPayment();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
