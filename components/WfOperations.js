window.DC_REG=window.DC_REG||{};window.DC_REG['WfOperations']=function(DCLogic){

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { t: 0, paused: false };
    this.G = {"W": 1600, "nodes": {"cpo": {"x": 98, "c": "#ef4444", "inp": true}, "so": {"x": 98, "c": "#818cf8", "inp": true}, "merge": {"x": 250, "c": "#94a3b8", "inp": false}, "aiord": {"x": 450, "c": "#a78bfa", "inp": false}, "bom": {"x": 650, "c": "#2dd4bf", "inp": false}, "stock": {"x": 800, "c": "#22c55e", "inp": false}, "ifmat": {"x": 950, "c": "#f59e0b", "inp": false}, "purreq": {"x": 1100, "c": "#60a5fa", "inp": false}, "labor": {"x": 1100, "c": "#c084fc", "inp": false}, "mach": {"x": 1250, "c": "#94a3b8", "inp": false}, "sched": {"x": 650, "c": "#a78bfa", "inp": false}, "cost": {"x": 870, "c": "#fb923c", "inp": false}, "ifmar": {"x": 1020, "c": "#2dd4bf", "inp": false}, "confirm": {"x": 1170, "c": "#22c55e", "inp": false}, "review": {"x": 1170, "c": "#ef4444", "inp": false}, "prout": {"x": 1500, "c": "#60a5fa", "inp": false}, "custc": {"x": 1500, "c": "#22c55e", "inp": false}, "wo": {"x": 1500, "c": "#22c55e", "inp": false}, "pbi": {"x": 1500, "c": "#f2c811", "inp": false}}, "edges": {"cpo-merge": {"pts": [134.0, 180, 174.0, 180, 174.0, 250, 214.0, 250], "c": "#94a3b8"}, "so-merge": {"pts": [134.0, 330, 174.0, 330, 174.0, 250, 214.0, 250], "c": "#94a3b8"}, "merge-aiord": {"pts": [286.0, 250, 326.0, 250, 308.0, 250, 348.0, 250], "c": "#a78bfa"}, "aiord-bom": {"pts": [552.0, 250, 592.0, 250, 574.0, 250, 614.0, 250], "c": "#2dd4bf"}, "bom-stock": {"pts": [686.0, 250, 726.0, 250, 724.0, 250, 764.0, 250], "c": "#22c55e"}, "stock-ifmat": {"pts": [836.0, 250, 876.0, 250, 874.0, 250, 914.0, 250], "c": "#f59e0b"}, "ifmat-purreq": {"pts": [986.0, 250, 1026.0, 250, 1024.0, 110, 1064.0, 110], "c": "#60a5fa"}, "ifmat-labor": {"pts": [986.0, 250, 1026.0, 250, 1024.0, 250, 1064.0, 250], "c": "#c084fc"}, "labor-mach": {"pts": [1136.0, 250, 1176.0, 250, 1174.0, 250, 1214.0, 250], "c": "#94a3b8"}, "purreq-prout": {"pts": [1136.0, 110, 1300.0, 110, 1300.0, 150, 1464.0, 150], "c": "#60a5fa"}, "sched-cost": {"pts": [752.0, 560, 793.0, 560, 793.0, 560, 834.0, 560], "c": "#fb923c"}, "cost-ifmar": {"pts": [906.0, 560, 946.0, 560, 944.0, 560, 984.0, 560], "c": "#2dd4bf"}, "ifmar-confirm": {"pts": [1056.0, 560, 1096.0, 560, 1094.0, 470, 1134.0, 470], "c": "#22c55e"}, "ifmar-review": {"pts": [1056.0, 560, 1096.0, 560, 1094.0, 650, 1134.0, 650], "c": "#ef4444"}, "confirm-custc": {"pts": [1206.0, 470, 1335.0, 470, 1335.0, 280, 1464.0, 280], "c": "#22c55e"}, "confirm-wo": {"pts": [1206.0, 470, 1335.0, 470, 1335.0, 440, 1464.0, 440], "c": "#22c55e"}, "confirm-pbi": {"pts": [1206.0, 470, 1335.0, 470, 1335.0, 620, 1464.0, 620], "c": "#f2c811"}, "review-pbi": {"pts": [1206.0, 650, 1335.0, 650, 1335.0, 620, 1464.0, 620], "c": "#f2c811"}, "mach-sched": {"pts": [1250, 286, 1250, 430, 650, 410, 650, 524], "c": "#a78bfa"}}, "keys": ["cpo-merge", "so-merge", "merge-aiord", "aiord-bom", "bom-stock", "stock-ifmat", "ifmat-purreq", "ifmat-labor", "labor-mach", "purreq-prout", "sched-cost", "cost-ifmar", "ifmar-confirm", "ifmar-review", "confirm-custc", "confirm-wo", "confirm-pbi", "review-pbi", "mach-sched"], "labels": ["3 POs", "1 SO", "4 orders", "11 lines", "64 parts", "6 short", "58 ok", "capacity", "plan", "3 orders", "1 order", "4 WOs"], "cards": {"bomcard": 1, "scard": 1}, "ops": [["S", 1], ["par", [[["n", "cpo", 1200]], [["n", "so", 1200]]]], ["par", [[["e", "cpo-merge", 900, "3 POs"]], [["e", "so-merge", 900, "1 SO"]]]], ["n", "merge", 700], ["e", "merge-aiord", 900, "4 orders"], ["n", "aiord", 1500], ["S", 2], ["e", "aiord-bom", 900, "11 lines"], ["n", "bom", 1100], ["card", "bomcard", "on"], ["S", 3], ["e", "bom-stock", 900, "64 parts"], ["n", "stock", 1000], ["e", "stock-ifmat", 800], ["n", "ifmat", 600], ["par", [[["e", "ifmat-purreq", 900, "6 short"], ["n", "purreq", 900], ["e", "purreq-prout", 900], ["n", "prout", 700]], [["e", "ifmat-labor", 900, "58 ok"]]]], ["S", 4], ["n", "labor", 1100], ["e", "labor-mach", 800], ["n", "mach", 1000], ["card", "bomcard", "off"], ["S", 5], ["e", "mach-sched", 1300, "capacity"], ["n", "sched", 1700], ["card", "scard", "on"], ["S", 6], ["e", "sched-cost", 900, "plan"], ["n", "cost", 1000], ["e", "cost-ifmar", 800], ["n", "ifmar", 600], ["par", [[["e", "ifmar-confirm", 900, "3 orders"], ["n", "confirm", 900]], [["e", "ifmar-review", 900, "1 order"], ["n", "review", 900, 1]]]], ["S", 7], ["par", [[["e", "confirm-custc", 900], ["n", "custc", 700]], [["e", "confirm-wo", 900, "4 WOs"], ["n", "wo", 700]], [["e", "confirm-pbi", 1000], ["n", "pbi", 900]], [["e", "review-pbi", 1000]]]], ["S", 8]], "stages": [["Order intake", "Orders arrive as customer POs by email and as sales orders from the ERP. The AI Agent reads each order line (product, quantity, delivery date) into a standard format."], ["Bill of materials", "Each product is exploded into its bill of materials through the ERP API, so 4 orders become 64 component lines."], ["Material check", "Every component is checked against stock. Six are short, so n8n raises purchase requests that feed straight into the procurement RFQ flow."], ["Labor & capacity", "Labor is checked by skill and shift (welders, fitters, electricians), and machine capacity by production line."], ["AI schedule", "An AI Agent builds the production schedule from material arrival dates, crew availability and line load, and proposes a delivery date for each order."], ["Cost & margin", "Material and labor are costed. Orders at an 18% margin or higher are confirmed; the rest go to commercial review before anyone commits."], ["Outputs", "Outputs: purchase requests, customer confirmations with delivery dates, work orders with the production schedule, and an operations dashboard in Power BI."], ["Complete", "Done: 4 orders planned end to end in under a minute: 6 purchase requests raised, 3 orders confirmed, 1 sent for review, and the shop floor has its schedule."]]};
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
