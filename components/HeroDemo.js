window.DC_REG=window.DC_REG||{};window.DC_REG['HeroDemo']=function(DCLogic){

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const m = (props && props.startMode === 'On-prem LLaMA') ? 'int' : 'ext';
    this.state = { t: 0, paused: false, mode: m };
    this.G = {"nodes": {"gmail": {"x": 80, "y": 110, "t": "sq", "c": "#ef4444"}, "upload": {"x": 80, "y": 250, "t": "sq", "c": "#60a5fa"}, "wa": {"x": 80, "y": 390, "t": "sq", "c": "#22c55e"}, "merge": {"x": 240, "y": 250, "t": "sq", "c": "#94a3b8"}, "ocr": {"x": 390, "y": 250, "t": "sq", "c": "#fb923c"}, "ai": {"x": 580, "y": 250, "t": "wide", "c": "#a78bfa"}, "validate": {"x": 780, "y": 250, "t": "sq", "c": "#2dd4bf"}, "dup": {"x": 930, "y": 250, "t": "sq", "c": "#f59e0b"}, "isdup": {"x": 1080, "y": 250, "t": "sq", "c": "#f59e0b"}, "dupflag": {"x": 1230, "y": 110, "t": "sq", "c": "#22c55e"}, "dupalert": {"x": 1380, "y": 110, "t": "sq", "c": "#ef4444"}, "save": {"x": 1230, "y": 250, "t": "sq", "c": "#38bdf8"}, "popo": {"x": 840, "y": 600, "t": "sq", "c": "#60a5fa"}, "fetchpo": {"x": 990, "y": 520, "t": "sq", "c": "#818cf8"}, "match": {"x": 1140, "y": 520, "t": "sq", "c": "#fb923c"}, "matchif": {"x": 1290, "y": 520, "t": "sq", "c": "#2dd4bf"}, "exception": {"x": 1440, "y": 420, "t": "sq", "c": "#ef4444"}, "approver": {"x": 990, "y": 690, "t": "sq", "c": "#c084fc"}, "approve": {"x": 1140, "y": 690, "t": "sq", "c": "#ef4444"}, "register": {"x": 1440, "y": 600, "t": "sq", "c": "#22c55e"}, "pbi": {"x": 1590, "y": 600, "t": "sq", "c": "#f2c811"}, "model": {"x": 540, "y": 385, "t": "sub", "c": "#f472b6"}, "parser": {"x": 625, "y": 385, "t": "sub", "c": "#a78bfa"}, "onprem": {"x": 330, "y": 560, "t": "host", "c": "#34d399"}, "cloud": {"x": 560, "y": 822, "t": "host", "c": "#f472b6"}}, "edges": {"gmail-merge": {"pts": [116.0, 110, 160.0, 110, 160.0, 250, 204.0, 250], "c": "#94a3b8"}, "upload-merge": {"pts": [116.0, 250, 160.0, 250, 160.0, 250, 204.0, 250], "c": "#94a3b8"}, "wa-merge": {"pts": [116.0, 390, 160.0, 390, 160.0, 250, 204.0, 250], "c": "#94a3b8"}, "merge-ocr": {"pts": [276.0, 250, 316.0, 250, 314.0, 250, 354.0, 250], "c": "#fb923c"}, "ocr-ai": {"pts": [426.0, 250, 466.0, 250, 438.0, 250, 478.0, 250], "c": "#a78bfa"}, "ai-validate": {"pts": [682.0, 250, 722.0, 250, 704.0, 250, 744.0, 250], "c": "#2dd4bf"}, "validate-dup": {"pts": [816.0, 250, 856.0, 250, 854.0, 250, 894.0, 250], "c": "#f59e0b"}, "dup-isdup": {"pts": [966.0, 250, 1006.0, 250, 1004.0, 250, 1044.0, 250], "c": "#f59e0b"}, "isdup-dupflag": {"pts": [1116.0, 250, 1156.0, 250, 1154.0, 110, 1194.0, 110], "c": "#22c55e"}, "dupflag-dupalert": {"pts": [1266.0, 110, 1306.0, 110, 1304.0, 110, 1344.0, 110], "c": "#ef4444"}, "isdup-save": {"pts": [1116.0, 250, 1156.0, 250, 1154.0, 250, 1194.0, 250], "c": "#38bdf8"}, "popo-fetchpo": {"pts": [876.0, 600, 916.0, 600, 914.0, 520, 954.0, 520], "c": "#818cf8"}, "popo-approver": {"pts": [876.0, 600, 916.0, 600, 914.0, 690, 954.0, 690], "c": "#c084fc"}, "fetchpo-match": {"pts": [1026.0, 520, 1066.0, 520, 1064.0, 520, 1104.0, 520], "c": "#fb923c"}, "match-matchif": {"pts": [1176.0, 520, 1216.0, 520, 1214.0, 520, 1254.0, 520], "c": "#2dd4bf"}, "matchif-register": {"pts": [1326.0, 520, 1366.0, 520, 1364.0, 600, 1404.0, 600], "c": "#22c55e"}, "matchif-exception": {"pts": [1326.0, 520, 1366.0, 520, 1364.0, 420, 1404.0, 420], "c": "#ef4444"}, "approver-approve": {"pts": [1026.0, 690, 1066.0, 690, 1064.0, 690, 1104.0, 690], "c": "#ef4444"}, "approve-register": {"pts": [1176.0, 690, 1290.0, 690, 1290.0, 600, 1404.0, 600], "c": "#22c55e"}, "register-pbi": {"pts": [1476.0, 600, 1516.0, 600, 1514.0, 600, 1554.0, 600], "c": "#f2c811"}, "save-popo": {"pts": [1230, 286, 1230, 440, 840, 420, 840, 564], "c": "#60a5fa"}, "pbi-dash": {"pts": [1626, 600, 1650, 600, 1666, 600, 1690, 600], "c": "#f2c811"}, "ai-model": {"pts": [540, 286, 540, 320, 540, 325, 540, 357], "c": "#a78bfa"}, "ai-parser": {"pts": [625, 286, 625, 320, 625, 325, 625, 357], "c": "#a78bfa"}, "model-onprem": {"pts": [540, 413, 540, 480, 400, 450, 400, 522], "c": "#a78bfa"}, "model-cloud": {"pts": [540, 413, 540, 600, 560, 650, 560, 784], "c": "#a78bfa"}}, "main": ["gmail-merge", "upload-merge", "wa-merge", "merge-ocr", "ocr-ai", "ai-validate", "validate-dup", "dup-isdup", "isdup-dupflag", "dupflag-dupalert", "isdup-save", "popo-fetchpo", "popo-approver", "fetchpo-match", "match-matchif", "matchif-register", "matchif-exception", "approver-approve", "approve-register", "register-pbi", "save-popo", "pbi-dash"], "labels": ["7 PDFs", "3 files", "2 photos", "12", "12 docs", "12 invoices", "1 · dup", "11 · new", "11 invoices", "8 · PO", "3 · Non-PO", "8", "1 · qty", "7 matched", "3", "3 approved", "10 rows", "refresh", "invoice data →", "← fields", "raw JSON", "structured"], "LL": 257.6};
    this.TL = this.timeline(m);
    this.last = null; this.raf = 0; this.fxp = -1; this.wrap = null; this.focus = 0;
    this.wrapRef = (el) => { this.wrap = el; };
  }
  componentDidMount() {
    let reduce = false;
    try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
    if (reduce) this.setState({ paused: true, t: this.TL.doneAt + 100 });
    const loop = (ts) => {
      const hidden = typeof document !== 'undefined' && document.hidden;
      if (this.last !== null && !this.state.paused && !hidden) {
        let t = this.state.t + Math.min(ts - this.last, 100);
        if (t >= this.TL.total) t = 0;
        this.setState({ t: t });
      }
      this.last = ts;
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); }
  componentDidUpdate() {
    const w = this.wrap;
    if (!w || !w.scrollWidth || w.scrollWidth <= w.clientWidth + 4) return;
    const fx = this.focus || 0;
    if (Math.abs(fx - this.fxp) < 1) return;
    this.fxp = fx;
    try { w.scrollTo({ left: Math.max(0, fx / 2000 * w.scrollWidth - w.clientWidth / 2), behavior: 'smooth' }); } catch (e) {}
  }
  ease(p) { return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  bez(p, u) {
    const m = 1 - u, a = m * m * m, b = 3 * m * m * u, c = 3 * m * u * u, d = u * u * u;
    return { x: a * p[0] + b * p[2] + c * p[4] + d * p[6], y: a * p[1] + b * p[3] + c * p[5] + d * p[7] };
  }
  timeline(mode) {
    const ev = [], st = [], sp = [], ext = mode === 'ext';
    const N = (id, s, d, warn) => { ev.push({ k: 'n', id: id, s: s, d: d, w: !!warn }); return s + d; };
    const E = (key, s, d, l, o) => { o = o || {}; ev.push({ k: 'e', key: key, s: s, d: d, l: l || null, rev: !!o.rev, c: o.c || null }); return s + d; };
    const S = (n, s) => { st.push({ n: n, s: s }); };
    let t = 200, a, b, c;
    S(1, 0); const pulseS = t;
    N('gmail', t, 1300); N('upload', t, 1300); t = N('wa', t, 1300); const pulseE = t;
    a = E('gmail-merge', t, 900, '7 PDFs'); E('upload-merge', t, 900, '3 files'); E('wa-merge', t, 900, '2 photos'); t = a;
    t = N('merge', t, 700);
    S(2, t); t = E('merge-ocr', t, 900, '12 docs'); t = N('ocr', t, 1200); t = E('ocr-ai', t, 900, '12 docs');
    S(3, t); const aiS = t; t += 400;
    const mc = ext ? '#f472b6' : '#34d399';
    t = E('ai-model', t, 700, '12', { c: mc }); const mS = t;
    let breachT = -1, breachX = 0, safeT = -1;
    if (ext) {
      const p = this.G.edges['model-cloud'].pts;
      for (let i = 0; i <= 200; i++) { const q = this.bez(p, this.ease(i / 200)); if (q.y >= 760) { breachT = t + (i / 200) * 1300; breachX = q.x; break; } }
      t = E('model-cloud', t, 1300, 'invoice data →', { c: '#f472b6' }); t = N('cloud', t, 1300); t = E('model-cloud', t, 1100, '← fields', { c: '#f472b6', rev: true });
    } else {
      safeT = t; t = E('model-onprem', t, 1000, 'invoice data →', { c: '#34d399' }); t = N('onprem', t, 1900); t = E('model-onprem', t, 900, '← fields', { c: '#34d399', rev: true });
    }
    N('model', mS, t - mS);
    t = E('ai-model', t, 600, null, { c: mc, rev: true }); t = E('ai-parser', t, 700, 'raw JSON'); t = N('parser', t, 600); t = E('ai-parser', t, 600, 'structured', { rev: true });
    N('ai', aiS, t - aiS); const exT = t; t += 1800;
    S(4, t); t = E('ai-validate', t, 900, '12 invoices'); t = N('validate', t, 1000);
    t = E('validate-dup', t, 900, '12'); t = N('dup', t, 1100, true); t = E('dup-isdup', t, 900, '12'); t = N('isdup', t, 600);
    const dupT = t;
    a = E('isdup-dupflag', t, 900, '1 · dup'); a = N('dupflag', a, 700); a = E('dupflag-dupalert', a, 900); a = N('dupalert', a, 800);
    b = E('isdup-save', t, 900, '11 · new'); S(5, b); b = N('save', b, 1100);
    t = Math.max(a, b);
    S(6, t); t = E('save-popo', t, 1300, '11 invoices'); t = N('popo', t, 700);
    S(7, t);
    a = E('popo-fetchpo', t, 900, '8 · PO'); a = N('fetchpo', a, 1000); a = E('fetchpo-match', a, 900, '8'); a = N('match', a, 1200); const mcT = a;
    a = E('match-matchif', a, 900, '8'); a = N('matchif', a, 600);
    c = E('matchif-exception', a, 900, '1 · qty'); c = N('exception', c, 700, true); a = Math.max(c, E('matchif-register', a, 900, '7 matched'));
    b = E('popo-approver', t, 900, '3 · Non-PO'); b = N('approver', b, 800); b = E('approver-approve', b, 900, '3'); b = N('approve', b, 1500); b = E('approve-register', b, 900, '3 approved');
    t = Math.max(a, b);
    S(8, t); t = N('register', t, 1000);
    S(9, t); const pbiS = t; t = E('register-pbi', t, 900, '10 rows'); t += 500; t = E('pbi-dash', t, 600, 'refresh');
    const loadS = t; t += 1100; N('pbi', pbiS + 900, t - pbiS - 900);
    const D = { load: loadS, live: t, kpi: t + 500, line: t + 1800, prog: t + 3200 }; t += 4400;
    S(10, t); const trS = t, MOD = 1600;
    sp.push({ s: t, d: MOD, ids: ['gmail', 'upload', 'wa', 'merge', 'ocr', 'save', 'register'], f: 300 });
    sp.push({ s: t + MOD, d: MOD, ids: ['ai', 'model', 'parser', 'validate'], f: 600 });
    sp.push({ s: t + 2 * MOD, d: MOD, ids: ['dup', 'isdup', 'fetchpo', 'match', 'matchif', 'exception'], f: 1100 });
    sp.push({ s: t + 3 * MOD, d: MOD, ids: ['pbi'], dash: true, f: 1800 });
    t += 4 * MOD; const certT = t; t += 1500;
    S(11, t); const doneAt = t;
    return { ev: ev, st: st, sp: sp, pulseS: pulseS, pulseE: pulseE, breachT: breachT, breachX: breachX, safeT: safeT, exT: exT, dupT: dupT, mcT: mcT, pbiS: pbiS, D: D, trS: trS, MOD: MOD, certT: certT, doneAt: doneAt, total: t + 6500 };
  }
  setMode(m) {
    if (m === this.state.mode) return;
    this.TL = this.timeline(m);
    this.setState({ mode: m });
  }
  renderVals() {
    const t = this.state.t, mode = this.state.mode, paused = this.state.paused, ext = mode === 'ext';
    const TL = this.TL, G = this.G, ease = this.ease, cl = (x) => Math.max(0, Math.min(1, x));
    const ns = {};
    Object.keys(G.nodes).forEach((id) => { ns[id] = { run: false, done: false, w: false }; });
    const edone = {}, packets = [];
    let focus = null, focusS = -1;
    TL.ev.forEach((e) => {
      if (t < e.s) return;
      const end = e.s + e.d;
      if (e.k === 'n') {
        const s = ns[e.id];
        if (t < end) { s.run = true; if (e.s > focusS) { focusS = e.s; focus = G.nodes[e.id].x; } }
        else { s.done = true; if (e.w) s.w = true; }
      } else {
        const ed = G.edges[e.key];
        if (t < end) {
          const u = ease((t - e.s) / e.d), q = this.bez(ed.pts, e.rev ? 1 - u : u);
          packets.push({ x: q.x, y: q.y, c: e.c || ed.c, l: e.l });
        } else edone[e.key] = true;
      }
    });
    let dashSpot = false, spotF = null;
    TL.sp.forEach((s) => { if (t >= s.s && t < s.s + s.d) { s.ids.forEach((id) => { ns[id].run = true; }); if (s.dash) dashSpot = true; spotF = s.f; } });
    if (spotF !== null) this.focus = spotF;
    else if (t >= TL.D.load - 700 && t < TL.trS) this.focus = 1840;
    else if (focus !== null) this.focus = focus;
    else if (t < 300) this.focus = 0;

    const ringOff = -((t * 0.045) % 32), flowOff = -((t * 0.029) % 32);
    const nd = {};
    Object.keys(G.nodes).forEach((id) => {
      const g = G.nodes[id], s = ns[id];
      const c = id === 'model' ? (ext ? '#f472b6' : '#34d399') : g.c;
      let op = 1;
      if (id === 'cloud' && !ext) op = 0.22;
      if (id === 'onprem' && ext) op = 0.22;
      const lit = s.run || s.done;
      nd[id] = {
        op: op, c: c, ringOp: s.run ? 1 : 0, body: lit ? c : '#2a3456', filt: s.run ? 'url(#hdGlow)' : 'none',
        icOp: lit ? 1 : 0.6, bOp: s.done ? 1 : 0, ckOp: (s.done && !s.run) ? 1 : 0, ckc: s.w ? '#f59e0b' : '#10b981',
        extOp: ext ? 1 : 0, intOp: ext ? 0 : 1
      };
    });
    const eg = {};
    G.main.forEach((k) => { const dn = !!edone[k]; eg[k.replace('-', '_')] = { st: dn ? '#3d4f86' : '#283356', fop: dn ? 0.9 : 0 }; });
    const se = {
      ai_model: { st: '#a78bfa', op: 1 }, ai_parser: { st: '#a78bfa', op: 1 },
      model_onprem: { st: ext ? '#4a3f80' : '#34d399', op: ext ? 0.15 : 1 },
      model_cloud: { st: ext ? '#f472b6' : '#4a3f80', op: ext ? 1 : 0.15 }
    };
    const pk = {};
    for (let i = 0; i < 8; i++) {
      const p = packets[i];
      pk['p' + i] = p ? { x: p.x, y: p.y, op: 1, c: p.c } : { x: -200, y: -200, op: 0, c: '#000000' };
    }
    const lb = {};
    G.labels.forEach((x, j) => { lb['L' + j] = { x: -300, y: -300, op: 0, c: '#000000' }; });
    packets.forEach((p) => { const j = G.labels.indexOf(p.l); if (j >= 0) lb['L' + j] = { x: p.x, y: p.y, op: 1, c: p.c }; });
    const fx = { pr: 38, po: 0, bx: TL.breachX || 0, br: 6, bo: 0 };
    if (t >= TL.pulseS && t < TL.pulseE) { const f = ((t - TL.pulseS) % 1200) / 1200; fx.pr = 38 + 36 * f; fx.po = 0.9 * (1 - f); }
    if (ext && TL.breachT > 0 && t >= TL.breachT && t < TL.breachT + 3000) { const f = ((t - TL.breachT) % 1000) / 1000; fx.br = 6 + 40 * f; fx.bo = 1 - f; }
    const tw = { x: (TL.breachX || 0) + 200, op: (ext && TL.breachT > 0 && t >= TL.breachT && t < TL.trS) ? 1 : 0 };
    const ts = { op: (!ext && TL.safeT > 0 && t >= TL.safeT && t < TL.trS) ? 1 : 0 };
    const td = { op: (t >= TL.dupT && t < TL.mcT) ? 1 : 0 };
    const exo = t >= TL.exT && t < TL.trS ? cl((t - TL.exT) / 500) : 0;
    const ex = { op: exo, dy: (1 - exo) * 8 };
    const mco = t >= TL.mcT && t < TL.pbiS ? cl((t - TL.mcT) / 500) : 0;
    const mcd = { op: mco, dy: (1 - mco) * 8 };
    const D = TL.D, live = t >= D.live, loading = t >= D.load && t < D.live;
    const pk2 = ease(cl((t - D.kpi) / 1300)), pl = ease(cl((t - D.line) / 1400)), pp = ease(cl((t - D.prog) / 900));
    const kOn = t >= D.kpi, LL = G.LL;
    const dash = {
      frame: dashSpot ? '#FF6A2B' : (live ? '#f2c811' : '#2a3150'),
      glow: dashSpot ? 'url(#hdGlowO)' : (live ? 'url(#hdGlowY)' : 'none'),
      cop: live ? 0.35 + 0.65 * cl((t - D.live) / 500) : 0.35,
      s0: (!live && !loading) ? 1 : 0, s1: loading ? 1 : 0, s2: live ? 1 : 0,
      kPend: kOn ? 0 : 1, kOp: kOn ? pk2 : 0, kd: t >= D.kpi + 1300 ? 1 : 0,
      b0: kOn ? 146 * pk2 : 0, b1: kOn ? 146 / 7 * pk2 : 0, b2: kOn ? 146 * 3 / 7 * pk2 : 0, b3: kOn ? 146 / 7 * pk2 : 0,
      lOff: LL * (1 - pl), aOp: pl, eOp: t >= D.line + 1400 ? 1 : 0,
      pw: 268 * 0.64 * pp, pOp: t >= D.prog + 900 ? 1 : 0,
      shOp: loading ? 1 : 0, shX: loading ? (((t - D.load) % 1000) / 1000) * 600 - 300 : -400
    };
    const trOn = t >= TL.trS;
    const tr = { op: trOn ? 1 : 0.5, frame: trOn && t < TL.doneAt ? '#FF6A2B' : (t >= TL.doneAt ? '#2f6b56' : '#2a3456'), glow: trOn && t < TL.certT ? 'url(#hdGlowO)' : 'none' };
    let doneN = 0, prog = 0;
    for (let i = 0; i < 4; i++) {
      const s = TL.trS + i * TL.MOD;
      const state = !trOn || t < s ? 'p' : (t < s + TL.MOD ? 'a' : 'd');
      if (state === 'd') { doneN++; prog += 1; }
      if (state === 'a') prog += (t - s) / TL.MOD;
      tr['r' + i] = {
        hl: state === 'a' ? 0.14 : 0,
        nf: state === 'a' ? '#FF8A55' : (state === 'd' ? '#34d399' : '#5b6688'),
        tf: state === 'a' ? '#ffffff' : (state === 'd' ? '#c6cde3' : '#7a84a3'),
        aOp: state === 'a' ? 1 : 0, dOp: state === 'd' ? 1 : 0
      };
    }
    for (let k = 0; k < 6; k++) tr['p' + k] = 0;
    tr['p' + (trOn ? doneN + 1 : 0)] = 1;
    tr.bar = 124 * prog / 4;
    let cur = TL.st[0];
    TL.st.forEach((s) => { if (t >= s.s) cur = s; });
    const n = cur.n;
    const TITLES = ['Intake', 'Read', 'AI extract', 'Validate & de-dup', 'Save to cloud', 'PO / Non-PO', 'Match & approve', 'Invoice register', 'Power BI', 'Training', 'Complete'];
    const TEXT = [
      'Invoices arrive through three channels at once: emailed PDFs picked up by the Gmail Trigger, files dropped into an n8n upload form, and photos sent by vendors or site staff over WhatsApp Business.',
      'Extract From File reads the text from digital PDFs, and scanned images and photos go through OCR.',
      ext ? 'The AI Agent reads each invoice (vendor, VAT number, invoice no., PO reference, VAT and total) using a cloud LLM. Accuracy is strongest, but supplier and bank data leave your network.'
          : 'Same AI Agent, but the model is Llama on Ollama on your own GPU server. Supplier VAT numbers, IBANs and prices never leave the building.',
      'Each invoice is checked (15-digit VAT number, net + VAT = total, ZATCA QR), then checked against everything already received for vendor, invoice number and amount. One duplicate is blocked and AP is alerted.',
      'The 11 genuine invoices are filed to Google Drive or SharePoint by vendor and month, so every register row links to its original document.',
      'A Switch node splits the invoices: anything with a PO reference goes to 3-way matching, and anything without one goes to the budget owner for approval.',
      'PO invoices are matched against the PO and goods receipt from the ERP (7 match, 1 quantity mismatch goes to the exception queue). Non-PO invoices get an approve/reject email that waits for the budget owner.',
      'Every invoice lands in the Invoice Register with its status, match result, approver, due date and a link to the file. This is the single AP table Finance works from.',
      'n8n refreshes the Power BI dataset. The AP dashboard shows PO vs Non-PO, the 3-way match rate, duplicates blocked, cycle time and the touchless rate.',
      'Hands-on training on your own invoices: the AP team learns to run the workflow, tune the AI extraction, own the duplicate and matching rules, and extend the Power BI dashboard.',
      'Done: 12 invoices from 3 channels, 1 duplicate blocked, 7 auto-matched, 3 approved, a refreshed AP dashboard and a trained team. The AI ran ' + (ext ? 'in the cloud.' : 'inside your own network.')
    ];
    const steps = TITLES.map((x, i) => ({ w: i === n - 1 ? '28px' : '14px', bg: i < n - 1 ? '#4b5a92' : (i === n - 1 ? '#FF6A2B' : '#222b4a') }));
    const running = t < TL.doneAt;
    const segBase = 'display: inline-flex; align-items: center; gap: 7px; min-height: 40px; padding: 0 12px; border-radius: 9px; font-family: inherit; font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap; ';
    const on = (bg, fg, bd) => segBase + 'background: ' + bg + '; color: ' + fg + '; border: 1px solid ' + bd;
    const off = segBase + 'background: transparent; color: #8b95b5; border: 1px solid transparent';
    return {
      nd: nd, eg: eg, se: se, pk: pk, lb: lb, fx: fx, tw: tw, ts: ts, td: td, ex: ex, mc: mcd, dash: dash, tr: tr,
      ringOff: ringOff, flowOff: flowOff,
      steps: steps, capN: n + '/11', capT: TITLES[n - 1], capX: TEXT[n - 1],
      statusText: running ? '● Running' : '✓ Succeeded',
      statusStyle: 'font-family: \'JetBrains Mono\', monospace; font-size: 11.5px; font-weight: 700; padding: 6px 10px; border-radius: 999px; white-space: nowrap; border: 1px solid ' + (running ? 'rgba(253,230,138,0.4); color: #fde68a' : 'rgba(52,211,153,0.5); color: #bbf7d0'),
      extPressed: ext ? 'true' : 'false', intPressed: ext ? 'false' : 'true',
      extStyle: ext ? on('rgba(244,114,182,0.16)', '#fbcfe8', 'rgba(244,114,182,0.5)') : off,
      intStyle: !ext ? on('rgba(52,211,153,0.14)', '#bbf7d0', 'rgba(52,211,153,0.5)') : off,
      pickExt: () => this.setMode('ext'), pickInt: () => this.setMode('int'),
      togglePause: () => this.setState({ paused: !this.state.paused }),
      replay: () => this.setState({ t: 0, paused: false }),
      pauseLabel: paused ? 'Play animation' : 'Pause animation',
      pauseIcon: paused ? 'M7 5l12 7-12 7z' : 'M8 5v14M16 5v14',
      wrapRef: this.wrapRef
    };
  }
}


;return Component;};
