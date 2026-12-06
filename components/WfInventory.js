window.DC_REG=window.DC_REG||{};window.DC_REG['WfInventory']=function(DCLogic){

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { t: 0, paused: false };
    this.G = {"W": 1600, "nodes": {"lowst": {"x": 98, "c": "#f59e0b", "inp": true}, "mreq": {"x": 98, "c": "#60a5fa", "inp": true}, "grnin": {"x": 98, "c": "#22c55e", "inp": true}, "invin": {"x": 98, "c": "#ef4444", "inp": true}, "merge": {"x": 250, "c": "#94a3b8", "inp": false}, "reorder": {"x": 400, "c": "#fb923c", "inp": false}, "rfp": {"x": 550, "c": "#ef4444", "inp": false}, "quotes": {"x": 700, "c": "#38bdf8", "inp": false}, "aisel": {"x": 900, "c": "#a78bfa", "inp": false}, "approve": {"x": 1100, "c": "#c084fc", "inp": false}, "createpo": {"x": 1260, "c": "#818cf8", "inp": false}, "grn": {"x": 300, "c": "#22c55e", "inp": false}, "m2": {"x": 450, "c": "#fb923c", "inp": false}, "stockup": {"x": 620, "c": "#818cf8", "inp": false}, "invx": {"x": 300, "c": "#a78bfa", "inp": false}, "m3": {"x": 820, "c": "#fb923c", "inp": false}, "ifm": {"x": 970, "c": "#2dd4bf", "inp": false}, "debit": {"x": 1140, "c": "#ef4444", "inp": false}, "payq": {"x": 1140, "c": "#22c55e", "inp": false}, "poreg": {"x": 1500, "c": "#818cf8", "inp": false}, "ledger": {"x": 1500, "c": "#2dd4bf", "inp": false}, "pbi": {"x": 1500, "c": "#f2c811", "inp": false}, "apq": {"x": 1500, "c": "#22c55e", "inp": false}}, "edges": {"lowst-merge": {"pts": [134.0, 150, 174.0, 150, 174.0, 220, 214.0, 220], "c": "#94a3b8"}, "mreq-merge": {"pts": [134.0, 290, 174.0, 290, 174.0, 220, 214.0, 220], "c": "#94a3b8"}, "merge-reorder": {"pts": [286.0, 220, 326.0, 220, 324.0, 220, 364.0, 220], "c": "#fb923c"}, "reorder-rfp": {"pts": [436.0, 220, 476.0, 220, 474.0, 220, 514.0, 220], "c": "#ef4444"}, "rfp-quotes": {"pts": [586.0, 220, 626.0, 220, 624.0, 220, 664.0, 220], "c": "#38bdf8"}, "quotes-aisel": {"pts": [736.0, 220, 776.0, 220, 758.0, 220, 798.0, 220], "c": "#a78bfa"}, "aisel-approve": {"pts": [1002.0, 220, 1042.0, 220, 1024.0, 220, 1064.0, 220], "c": "#c084fc"}, "approve-createpo": {"pts": [1136.0, 220, 1180.0, 220, 1180.0, 220, 1224.0, 220], "c": "#818cf8"}, "createpo-poreg": {"pts": [1296.0, 220, 1380.0, 220, 1380.0, 180, 1464.0, 180], "c": "#818cf8"}, "grnin-grn": {"pts": [134.0, 470, 199.0, 470, 199.0, 470, 264.0, 470], "c": "#22c55e"}, "grn-m2": {"pts": [336.0, 470, 376.0, 470, 374.0, 470, 414.0, 470], "c": "#fb923c"}, "m2-stockup": {"pts": [486.0, 470, 535.0, 470, 535.0, 370, 584.0, 370], "c": "#818cf8"}, "stockup-ledger": {"pts": [656.0, 370, 1060.0, 370, 1060.0, 330, 1464.0, 330], "c": "#2dd4bf"}, "invin-invx": {"pts": [134.0, 620, 199.0, 620, 199.0, 620, 264.0, 620], "c": "#a78bfa"}, "invx-m3": {"pts": [336.0, 620, 560.0, 620, 560.0, 560, 784.0, 560], "c": "#fb923c"}, "m2-m3": {"pts": [486.0, 470, 635.0, 470, 635.0, 560, 784.0, 560], "c": "#fb923c"}, "m3-ifm": {"pts": [856.0, 560, 896.0, 560, 894.0, 560, 934.0, 560], "c": "#2dd4bf"}, "ifm-payq": {"pts": [1006.0, 560, 1055.0, 560, 1055.0, 640, 1104.0, 640], "c": "#22c55e"}, "ifm-debit": {"pts": [1006.0, 560, 1055.0, 560, 1055.0, 460, 1104.0, 460], "c": "#ef4444"}, "payq-apq": {"pts": [1176.0, 640, 1320.0, 640, 1320.0, 640, 1464.0, 640], "c": "#22c55e"}, "debit-pbi": {"pts": [1176.0, 460, 1320.0, 460, 1320.0, 480, 1464.0, 480], "c": "#f2c811"}, "payq-pbi": {"pts": [1176.0, 640, 1320.0, 640, 1320.0, 480, 1464.0, 480], "c": "#f2c811"}}, "keys": ["lowst-merge", "mreq-merge", "merge-reorder", "reorder-rfp", "rfp-quotes", "quotes-aisel", "aisel-approve", "approve-createpo", "createpo-poreg", "grnin-grn", "grn-m2", "m2-stockup", "stockup-ledger", "invin-invx", "invx-m3", "m2-m3", "m3-ifm", "ifm-payq", "ifm-debit", "payq-apq", "debit-pbi", "payq-pbi"], "labels": ["4 low", "2 requests", "6 items", "6 lines", "3 RFPs", "9 quotes", "6 picks", "PO-4471", "98 of 100", "+98", "INV-2291", "invoice", "PO + GRN", "98 units", "2 units", "paid"], "cards": {"qcard": 1, "mcard": 1}, "ops": [["S", 1], ["par", [[["n", "lowst", 1200]], [["n", "mreq", 1200]]]], ["par", [[["e", "lowst-merge", 900, "4 low"]], [["e", "mreq-merge", 900, "2 requests"]]]], ["n", "merge", 700], ["S", 2], ["e", "merge-reorder", 900, "6 items"], ["n", "reorder", 1000], ["e", "reorder-rfp", 900, "6 lines"], ["n", "rfp", 900], ["S", 3], ["e", "rfp-quotes", 1000, "3 RFPs"], ["n", "quotes", 1300], ["e", "quotes-aisel", 900, "9 quotes"], ["n", "aisel", 1600], ["card", "qcard", "on"], ["S", 4], ["e", "aisel-approve", 900, "6 picks"], ["n", "approve", 1300], ["e", "approve-createpo", 800], ["n", "createpo", 900], ["e", "createpo-poreg", 900, "PO-4471"], ["n", "poreg", 700], ["card", "qcard", "off"], ["S", 5], ["n", "grnin", 1200], ["e", "grnin-grn", 900, "98 of 100"], ["n", "grn", 900], ["e", "grn-m2", 800], ["n", "m2", 900, 1], ["e", "m2-stockup", 800, "+98"], ["n", "stockup", 800], ["e", "stockup-ledger", 1100], ["n", "ledger", 700], ["S", 6], ["n", "invin", 1200], ["e", "invin-invx", 900, "INV-2291"], ["n", "invx", 1000], ["par", [[["e", "invx-m3", 1000, "invoice"]], [["e", "m2-m3", 1000, "PO + GRN"]]]], ["n", "m3", 1200, 1], ["card", "mcard", "on"], ["e", "m3-ifm", 800], ["n", "ifm", 600], ["par", [[["e", "ifm-payq", 900, "98 units"], ["n", "payq", 800], ["e", "payq-apq", 900], ["n", "apq", 700]], [["e", "ifm-debit", 900, "2 units"], ["n", "debit", 800, 1]]]], ["S", 7], ["par", [[["e", "debit-pbi", 900]], [["e", "payq-pbi", 900, "paid"]]]], ["n", "pbi", 900], ["S", 8]], "stages": [["Demand", "Demand comes from two inputs: a nightly stock check that flags items below their minimum, and material requests from site teams."], ["Reorder & RFP", "A Code node works out reorder quantities (max − on hand − on order), then an RFP goes out to the approved vendors for each item."], ["Quotes & AI pick", "Quotes are collected as they arrive, and an AI Agent compares price, lead time and vendor rating to recommend a vendor for each line."], ["Purchase order", "The recommendation goes to the approver with Send & Wait. Once it is approved, the PO is created in the ERP and logged in the PO Register."], ["Goods receipt", "When the truck arrives, the warehouse scans the delivery. The GRN is recorded and checked against the PO (2-way match): 98 of 100 received, and stock is updated."], ["Invoice & 3-way match", "The vendor invoice arrives by email and the AI extracts it. n8n matches PO, GRN and invoice: 98 units are released for payment and a debit note covers the 2 missing."], ["Outputs", "Outputs: the PO Register, the inventory ledger, the AP payment queue and a Power BI inventory dashboard, all updated from one flow."], ["Complete", "Done: 6 items reordered, 1 PO raised and approved, goods received, invoice matched, 98 units paid and 2 debited. Nothing was keyed in by hand."]]};
    this.TL = this.timeline();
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
    try { w.scrollTo({ left: Math.max(0, fx / this.G.W * w.scrollWidth - w.clientWidth / 2), behavior: 'smooth' }); } catch (e) {}
  }
  ease(p) { return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  bez(p, u) {
    const m = 1 - u, a = m * m * m, b = 3 * m * m * u, c = 3 * m * u * u, d = u * u * u;
    return { x: a * p[0] + b * p[2] + c * p[4] + d * p[6], y: a * p[1] + b * p[3] + c * p[5] + d * p[7] };
  }
  timeline() {
    const ev = [], st = [], cards = {};
    Object.keys(this.G.cards).forEach((k) => { cards[k] = { on: -1, off: -1 }; });
    const run = (ops, t) => {
      ops.forEach((op) => {
        const k = op[0];
        if (k === 'S') st.push({ n: op[1], s: t });
        else if (k === 'n') { ev.push({ k: 'n', id: op[1], s: t, d: op[2], w: !!op[3] }); t += op[2]; }
        else if (k === 'e') { ev.push({ k: 'e', key: op[1], s: t, d: op[2], l: op[3] || null, rev: !!op[4] }); t += op[2]; }
        else if (k === 'w') t += op[1];
        else if (k === 'par') { let m = t; op[1].forEach((br) => { m = Math.max(m, run(br, t)); }); t = m; }
        else if (k === 'span') { const s = t; t = run(op[2], t); ev.push({ k: 'n', id: op[1], s: s, d: t - s, w: false }); }
        else if (k === 'card') { cards[op[1]][op[2]] = t; }
      });
      return t;
    };
    const end = run(this.G.ops, 200);
    const doneAt = st.length ? st[st.length - 1].s : end;
    Object.keys(cards).forEach((k) => { if (cards[k].on >= 0 && cards[k].off < 0) cards[k].off = end + 6500; });
    return { ev: ev, st: st, cards: cards, doneAt: doneAt, total: end + 6500 };
  }
  renderVals() {
    const t = this.state.t, paused = this.state.paused;
    const TL = this.TL, G = this.G, ease = this.ease, cl = (x) => Math.max(0, Math.min(1, x));
    const ns = {};
    Object.keys(G.nodes).forEach((id) => { ns[id] = { run: false, done: false, w: false, rs: 0 }; });
    const edone = {}, packets = [];
    let focus = null, focusS = -1;
    TL.ev.forEach((e) => {
      if (t < e.s) return;
      const end = e.s + e.d;
      if (e.k === 'n') {
        const s = ns[e.id];
        if (t < end) { s.run = true; s.rs = e.s; if (e.s > focusS) { focusS = e.s; focus = G.nodes[e.id].x; } }
        else { s.done = true; if (e.w) s.w = true; }
      } else {
        const ed = G.edges[e.key];
        if (t < end) {
          const u = ease((t - e.s) / e.d), q = this.bez(ed.pts, e.rev ? 1 - u : u);
          packets.push({ x: q.x, y: q.y, c: ed.c, l: e.l });
        } else edone[e.key] = true;
      }
    });
    if (focus !== null) this.focus = focus; else if (t < 300) this.focus = 0;
    const ringOff = -((t * 0.045) % 32), flowOff = -((t * 0.029) % 32);
    const nd = {};
    Object.keys(G.nodes).forEach((id) => {
      const g = G.nodes[id], s = ns[id], lit = s.run || s.done;
      let pr = 38, po = 0;
      if (g.inp && s.run) { const f = ((t - s.rs) % 1200) / 1200; pr = 38 + 34 * f; po = 0.9 * (1 - f); }
      nd[id] = { ringOp: s.run ? 1 : 0, body: lit ? g.c : '#2a3456', filt: s.run ? 'url(#wfGlow)' : 'none', icOp: lit ? 1 : 0.6,
        bOp: s.done ? 1 : 0, ckOp: (s.done && !s.run) ? 1 : 0, ckc: s.w ? '#f59e0b' : '#10b981', pr: pr, po: po };
    });
    const eg = {};
    G.keys.forEach((k) => { const dn = !!edone[k]; eg[k.replace(/[^a-zA-Z0-9]/g, '_')] = { st: dn ? '#3d4f86' : '#283356', fop: dn ? 0.9 : 0 }; });
    const pk = {};
    for (let i = 0; i < 8; i++) { const p = packets[i]; pk['p' + i] = p ? { x: p.x, y: p.y, op: 1, c: p.c } : { x: -200, y: -200, op: 0, c: '#000000' }; }
    const lb = {};
    G.labels.forEach((x, j) => { lb['L' + j] = { x: -300, y: -300, op: 0, c: '#000000' }; });
    packets.forEach((p) => { const j = G.labels.indexOf(p.l); if (j >= 0) lb['L' + j] = { x: p.x, y: p.y, op: 1, c: p.c }; });
    const cd = {};
    Object.keys(TL.cards).forEach((k) => {
      const c = TL.cards[k];
      const o = (c.on >= 0 && t >= c.on && t < c.off) ? cl((t - c.on) / 500) : 0;
      cd[k] = { op: o, dy: (1 - o) * 8 };
    });
    let cur = TL.st[0];
    TL.st.forEach((s) => { if (t >= s.s) cur = s; });
    const n = cur ? cur.n : 1, NS = G.stages.length;
    const steps = G.stages.map((x, i) => ({ w: i === n - 1 ? '28px' : '14px', bg: i < n - 1 ? '#4b5a92' : (i === n - 1 ? '#FF6A2B' : '#222b4a') }));
    const running = t < TL.doneAt;
    return {
      nd: nd, eg: eg, pk: pk, lb: lb, cd: cd, ringOff: ringOff, flowOff: flowOff,
      steps: steps, capN: n + '/' + NS, capT: G.stages[n - 1][0], capX: G.stages[n - 1][1],
      statusText: running ? '● Running' : '✓ Succeeded',
      statusStyle: 'font-family: \'JetBrains Mono\', monospace; font-size: 11.5px; font-weight: 700; padding: 6px 10px; border-radius: 999px; white-space: nowrap; border: 1px solid ' + (running ? 'rgba(253,230,138,0.4); color: #fde68a' : 'rgba(52,211,153,0.5); color: #bbf7d0'),
      togglePause: () => this.setState({ paused: !this.state.paused }),
      replay: () => this.setState({ t: 0, paused: false }),
      pauseLabel: paused ? 'Play animation' : 'Pause animation',
      pauseIcon: paused ? 'M7 5l12 7-12 7z' : 'M8 5v14M16 5v14',
      wrapRef: this.wrapRef
    };
  }
}


;return Component;};
