window.DC_REG=window.DC_REG||{};window.DC_REG['WfRequest']=function(DCLogic){

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { t: 0, paused: false };
    this.G = {"W": 1600, "nodes": {"form": {"x": 98, "c": "#60a5fa", "inp": true}, "mreq": {"x": 98, "c": "#ef4444", "inp": true}, "merge": {"x": 260, "c": "#94a3b8", "inp": false}, "classify": {"x": 460, "c": "#a78bfa", "inp": false}, "model1": {"x": 460, "c": "#f472b6", "inp": false}, "budget": {"x": 660, "c": "#818cf8", "inp": false}, "ifb": {"x": 810, "c": "#f59e0b", "inp": false}, "escal": {"x": 960, "c": "#ef4444", "inp": false}, "vm": {"x": 960, "c": "#22c55e", "inp": false}, "filt": {"x": 1110, "c": "#2dd4bf", "inp": false}, "rank": {"x": 1260, "c": "#fb923c", "inp": false}, "loop": {"x": 660, "c": "#94a3b8", "inp": false}, "draft": {"x": 880, "c": "#a78bfa", "inp": false}, "model2": {"x": 880, "c": "#f472b6", "inp": false}, "send": {"x": 1090, "c": "#ef4444", "inp": false}, "log": {"x": 1260, "c": "#22c55e", "inp": false}, "vinbox": {"x": 1500, "c": "#38bdf8", "inp": false}, "rfqreg": {"x": 1500, "c": "#22c55e", "inp": false}, "notify": {"x": 1500, "c": "#60a5fa", "inp": false}}, "edges": {"form-merge": {"pts": [134.0, 180, 179.0, 180, 179.0, 250, 224.0, 250], "c": "#94a3b8"}, "mreq-merge": {"pts": [134.0, 330, 179.0, 330, 179.0, 250, 224.0, 250], "c": "#94a3b8"}, "merge-classify": {"pts": [296.0, 250, 336.0, 250, 318.0, 250, 358.0, 250], "c": "#a78bfa"}, "classify-budget": {"pts": [562.0, 250, 602.0, 250, 584.0, 250, 624.0, 250], "c": "#818cf8"}, "budget-ifb": {"pts": [696.0, 250, 736.0, 250, 734.0, 250, 774.0, 250], "c": "#f59e0b"}, "ifb-escal": {"pts": [846.0, 250, 886.0, 250, 884.0, 110, 924.0, 110], "c": "#ef4444"}, "ifb-vm": {"pts": [846.0, 250, 886.0, 250, 884.0, 250, 924.0, 250], "c": "#22c55e"}, "vm-filt": {"pts": [996.0, 250, 1036.0, 250, 1034.0, 250, 1074.0, 250], "c": "#2dd4bf"}, "filt-rank": {"pts": [1146.0, 250, 1186.0, 250, 1184.0, 250, 1224.0, 250], "c": "#fb923c"}, "loop-draft": {"pts": [696.0, 560, 737.0, 560, 737.0, 560, 778.0, 560], "c": "#a78bfa"}, "draft-send": {"pts": [982.0, 560, 1022.0, 560, 1014.0, 560, 1054.0, 560], "c": "#ef4444"}, "send-log": {"pts": [1126.0, 560, 1175.0, 560, 1175.0, 560, 1224.0, 560], "c": "#22c55e"}, "log-rfqreg": {"pts": [1296.0, 560, 1380.0, 560, 1380.0, 545, 1464.0, 545], "c": "#22c55e"}, "log-notify": {"pts": [1296.0, 560, 1380.0, 560, 1380.0, 675, 1464.0, 675], "c": "#60a5fa"}, "rank-loop": {"pts": [1260, 286, 1260, 430, 660, 410, 660, 524], "c": "#94a3b8"}, "send-vinbox": {"pts": [1090, 524, 1090, 430, 1300, 410, 1464, 410], "c": "#38bdf8"}, "classify-model1": {"pts": [460, 286, 460, 311, 460, 327, 460, 352], "c": "#a78bfa"}, "draft-model2": {"pts": [880, 596, 880, 621, 880, 632, 880, 657], "c": "#a78bfa"}}, "keys": ["form-merge", "mreq-merge", "merge-classify", "classify-budget", "budget-ifb", "ifb-escal", "ifb-vm", "vm-filt", "filt-rank", "loop-draft", "draft-send", "send-log", "log-rfqreg", "log-notify", "rank-loop", "send-vinbox"], "labels": ["3 forms", "2 emails", "5 requests", "prompt", "items", "5 lines", "1 · over", "4 · ok", "9 vendors", "6", "top 3", "email", "12 drafts", "12 RFQs", "5 people"], "cards": {"vcard": 1, "ecard": 1}, "ops": [["S", 1], ["par", [[["n", "form", 1200]], [["n", "mreq", 1200]]]], ["par", [[["e", "form-merge", 900, "3 forms"]], [["e", "mreq-merge", 900, "2 emails"]]]], ["n", "merge", 700], ["e", "merge-classify", 900, "5 requests"], ["S", 2], ["span", "classify", [["w", 300], ["e", "classify-model1", 600, "prompt"], ["n", "model1", 1000], ["e", "classify-model1", 500, "items", 1]]], ["S", 3], ["e", "classify-budget", 900, "5 lines"], ["n", "budget", 1000], ["e", "budget-ifb", 800], ["n", "ifb", 600], ["par", [[["e", "ifb-escal", 900, "1 · over"], ["n", "escal", 800, 1]], [["e", "ifb-vm", 900, "4 · ok"]]]], ["S", 4], ["n", "vm", 900], ["e", "vm-filt", 800, "9 vendors"], ["n", "filt", 900], ["card", "vcard", "on"], ["e", "filt-rank", 800, "6"], ["n", "rank", 900], ["S", 5], ["e", "rank-loop", 1300, "top 3"], ["n", "loop", 600], ["e", "loop-draft", 800], ["span", "draft", [["w", 300], ["e", "draft-model2", 600, "prompt"], ["n", "model2", 1000], ["e", "draft-model2", 500, "email", 1]]], ["card", "ecard", "on"], ["e", "draft-send", 800, "12 drafts"], ["n", "send", 1000], ["S", 6], ["card", "vcard", "off"], ["par", [[["e", "send-vinbox", 1100, "12 RFQs"], ["n", "vinbox", 800]], [["e", "send-log", 800], ["n", "log", 800], ["par", [[["e", "log-rfqreg", 900], ["n", "rfqreg", 700]], [["e", "log-notify", 900, "5 people"], ["n", "notify", 700]]]]]]], ["S", 7]], "stages": [["Intake", "Requests come in from the n8n purchase form (item, quantity, need-by date, cost centre) and from emails to procurement. Both are merged into one standard format."], ["AI classification", "An AI Agent reads each free-text request and assigns a clean item name, category and unit, so \"hose for rig 12 hydraulics\" becomes a proper catalogue line."], ["Budget check", "The ERP budget API checks each cost centre. One request is over budget and is escalated to the manager; four continue."], ["Vendor master", "Approved vendors for each category come from the vendor master, filtered to active, IKTVA-registered vendors rated 3 or higher, then ranked by score."], ["AI-drafted RFQs", "For each request, the top 3 vendors get an RFQ email drafted by the AI with item, quantity, need-by date and quote deadline, asking for price, VAT and lead time."], ["Outputs", "Vendors receive their RFQs, every RFQ is logged with its quote due date in the RFQ Register, and requesters are told their request is out to quote."], ["Complete", "Done: 5 requests, 1 escalated, 12 RFQ emails to approved vendors, all logged. Replies then flow into the RFQ follow-up workflow."]]};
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
