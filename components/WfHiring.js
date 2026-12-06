window.DC_REG=window.DC_REG||{};window.DC_REG['WfHiring']=function(DCLogic){

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { t: 0, paused: false };
    this.G = {"W": 1600, "nodes": {"hreq": {"x": 98, "c": "#60a5fa", "inp": true}, "cvmail": {"x": 98, "c": "#ef4444", "inp": true}, "cvform": {"x": 98, "c": "#38bdf8", "inp": true}, "hcheck": {"x": 250, "c": "#818cf8", "inp": false}, "ifhc": {"x": 400, "c": "#f59e0b", "inp": false}, "back": {"x": 550, "c": "#ef4444", "inp": false}, "pool": {"x": 550, "c": "#22c55e", "inp": false}, "aimatch": {"x": 760, "c": "#a78bfa", "inp": false}, "aijd": {"x": 1010, "c": "#a78bfa", "inp": false}, "post": {"x": 1220, "c": "#818cf8", "inp": false}, "mergecv": {"x": 250, "c": "#94a3b8", "inp": false}, "parse": {"x": 400, "c": "#fb923c", "inp": false}, "aiscr": {"x": 610, "c": "#a78bfa", "inp": false}, "dedup": {"x": 820, "c": "#f59e0b", "inp": false}, "rank": {"x": 970, "c": "#fb923c", "inp": false}, "ifs": {"x": 1120, "c": "#2dd4bf", "inp": false}, "invite": {"x": 1270, "c": "#22c55e", "inp": false}, "regret": {"x": 1270, "c": "#94a3b8", "inp": false}, "jobs": {"x": 1500, "c": "#818cf8", "inp": false}, "cal": {"x": 1500, "c": "#22c55e", "inp": false}, "hm": {"x": 1500, "c": "#60a5fa", "inp": false}, "tpool": {"x": 1500, "c": "#22c55e", "inp": false}}, "edges": {"hreq-hcheck": {"pts": [134.0, 200, 174.0, 200, 174.0, 200, 214.0, 200], "c": "#818cf8"}, "hcheck-ifhc": {"pts": [286.0, 200, 326.0, 200, 324.0, 200, 364.0, 200], "c": "#f59e0b"}, "ifhc-back": {"pts": [436.0, 200, 476.0, 200, 474.0, 70, 514.0, 70], "c": "#ef4444"}, "ifhc-pool": {"pts": [436.0, 200, 476.0, 200, 474.0, 200, 514.0, 200], "c": "#22c55e"}, "pool-aimatch": {"pts": [586.0, 200, 626.0, 200, 618.0, 200, 658.0, 200], "c": "#a78bfa"}, "aimatch-aijd": {"pts": [862.0, 200, 902.0, 200, 868.0, 200, 908.0, 200], "c": "#a78bfa"}, "aijd-post": {"pts": [1112.0, 200, 1152.0, 200, 1144.0, 200, 1184.0, 200], "c": "#818cf8"}, "post-jobs": {"pts": [1256.0, 200, 1360.0, 200, 1360.0, 200, 1464.0, 200], "c": "#818cf8"}, "cvmail-mergecv": {"pts": [134.0, 510, 174.0, 510, 174.0, 580, 214.0, 580], "c": "#94a3b8"}, "cvform-mergecv": {"pts": [134.0, 650, 174.0, 650, 174.0, 580, 214.0, 580], "c": "#94a3b8"}, "mergecv-parse": {"pts": [286.0, 580, 326.0, 580, 324.0, 580, 364.0, 580], "c": "#fb923c"}, "parse-aiscr": {"pts": [436.0, 580, 476.0, 580, 468.0, 580, 508.0, 580], "c": "#a78bfa"}, "aiscr-dedup": {"pts": [712.0, 580, 752.0, 580, 744.0, 580, 784.0, 580], "c": "#f59e0b"}, "dedup-rank": {"pts": [856.0, 580, 896.0, 580, 894.0, 580, 934.0, 580], "c": "#fb923c"}, "rank-ifs": {"pts": [1006.0, 580, 1046.0, 580, 1044.0, 580, 1084.0, 580], "c": "#2dd4bf"}, "ifs-invite": {"pts": [1156.0, 580, 1196.0, 580, 1194.0, 490, 1234.0, 490], "c": "#22c55e"}, "ifs-regret": {"pts": [1156.0, 580, 1196.0, 580, 1194.0, 670, 1234.0, 670], "c": "#94a3b8"}, "invite-cal": {"pts": [1306.0, 490, 1385.0, 490, 1385.0, 360, 1464.0, 360], "c": "#22c55e"}, "invite-hm": {"pts": [1306.0, 490, 1385.0, 490, 1385.0, 520, 1464.0, 520], "c": "#60a5fa"}, "regret-tpool": {"pts": [1306.0, 670, 1385.0, 670, 1385.0, 670, 1464.0, 670], "c": "#22c55e"}, "aimatch-rank": {"pts": [760, 236, 760, 420, 970, 390, 970, 544], "c": "#fb923c"}}, "keys": ["hreq-hcheck", "hcheck-ifhc", "ifhc-back", "ifhc-pool", "pool-aimatch", "aimatch-aijd", "aijd-post", "post-jobs", "cvmail-mergecv", "cvform-mergecv", "mergecv-parse", "parse-aiscr", "aiscr-dedup", "dedup-rank", "rank-ifs", "ifs-invite", "ifs-regret", "invite-cal", "invite-hm", "regret-tpool", "aimatch-rank"], "labels": ["role", "approved", "14 past", "need 4 more", "JD", "31 CVs", "15 CVs", "46", "46 CVs", "2 internal", "43 new", "6", "shortlist", "40"], "cards": {"jdcard": 1, "slcard": 1}, "ops": [["S", 1], ["n", "hreq", 1200], ["e", "hreq-hcheck", 900, "role"], ["n", "hcheck", 1000], ["e", "hcheck-ifhc", 800], ["n", "ifhc", 600], ["e", "ifhc-pool", 900, "approved"], ["S", 2], ["n", "pool", 900], ["e", "pool-aimatch", 900, "14 past"], ["n", "aimatch", 1500], ["S", 3], ["e", "aimatch-aijd", 900, "need 4 more"], ["n", "aijd", 1500], ["card", "jdcard", "on"], ["e", "aijd-post", 900, "JD"], ["n", "post", 900], ["e", "post-jobs", 900], ["n", "jobs", 700], ["S", 4], ["card", "jdcard", "off"], ["par", [[["n", "cvmail", 1300]], [["n", "cvform", 1300]]]], ["par", [[["e", "cvmail-mergecv", 900, "31 CVs"]], [["e", "cvform-mergecv", 900, "15 CVs"]]]], ["n", "mergecv", 700], ["e", "mergecv-parse", 900, "46"], ["n", "parse", 1000], ["S", 5], ["e", "parse-aiscr", 900, "46 CVs"], ["n", "aiscr", 1600], ["e", "aiscr-dedup", 900], ["n", "dedup", 800, 1], ["S", 6], ["par", [[["e", "aimatch-rank", 1400, "2 internal"]], [["e", "dedup-rank", 900, "43 new"]]]], ["n", "rank", 1000], ["card", "slcard", "on"], ["e", "rank-ifs", 800], ["n", "ifs", 600], ["S", 7], ["par", [[["e", "ifs-invite", 900, "6"], ["n", "invite", 900], ["par", [[["e", "invite-cal", 900], ["n", "cal", 700]], [["e", "invite-hm", 900, "shortlist"], ["n", "hm", 700]]]]], [["e", "ifs-regret", 900, "40"], ["n", "regret", 900], ["e", "regret-tpool", 900], ["n", "tpool", 700]]]], ["S", 8]], "stages": [["Hiring request", "A hiring manager submits the role, grade, cost centre and start date. n8n checks it against approved headcount and budget before anything else happens."], ["Talent pool first", "Before posting anything, n8n searches the existing candidate list and an AI Agent scores past applicants against the role. Two strong matches go straight to the shortlist."], ["Job description & posting", "The AI writes the job description from the role template, and n8n posts it to LinkedIn, Bayt and the careers page."], ["CVs received", "CVs arrive by email and through the careers upload form. They are merged, and the text is extracted from each PDF or Word file."], ["AI screening", "The AI Agent screens each CV against the must-have criteria (qualification, years, systems, location), and candidates already in the talent pool are de-duplicated."], ["Shortlist", "Internal matches and new applicants are ranked together. Candidates scoring 75 or higher make the shortlist."], ["Outputs", "Shortlisted candidates get an interview invite with calendar slots and the hiring manager gets the ranked list. Everyone else gets a polite regret email and stays in the talent pool."], ["Complete", "Done: 1 approved role, 46 CVs screened in minutes, 6 interviews booked, and the talent pool grows for the next hire."]]};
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
