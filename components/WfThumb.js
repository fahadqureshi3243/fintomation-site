window.DC_REG=window.DC_REG||{};window.DC_REG['WfThumb']=function(DCLogic){

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { t: 0 };
    this.TH = {"ap": {"meta": "11 stages \u00b7 AI \u00b7 Power BI", "nodes": [{"l": "Intake", "d": "M5 5.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2zM3.5 7l8.5 6 8.5-6", "c": "#60a5fa"}, {"l": "AI extract", "d": "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z", "c": "#a78bfa"}, {"l": "Validate", "d": "M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M8 9h8M8 12h8M8 15h5", "c": "#2dd4bf"}, {"l": "PO match", "d": "M9 6l-5 6 5 6M15 6l5 6-5 6", "c": "#fb923c"}, {"l": "Approve", "d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M8 12.5l3 3 5-6", "c": "#22c55e"}, {"l": "Power BI", "d": "M4 12h4.2v8.5H4zM9.9 7.5h4.2v13H9.9zM15.8 3.5H20v17h-4.2z", "c": "#f2c811"}]}, "ar": {"meta": "33 nodes \u00b7 ZATCA \u00b7 AI", "nodes": [{"l": "ERP", "d": "M3 6.5h11v9H3zM14 9.5h3.5l3 3v3H14zM5.2 17.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M15.2 17.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0", "c": "#38bdf8"}, {"l": "ZATCA", "d": "M3 9.5L12 4l9 5.5M5.5 10.5v6.5M10 10.5v6.5M14 10.5v6.5M18.5 10.5v6.5M3.5 20h17M4 17.5h16", "c": "#34d399"}, {"l": "Send", "d": "M5 5.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2zM3.5 7l8.5 6 8.5-6", "c": "#60a5fa"}, {"l": "Dunning", "d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M12 7v5l3.5 2", "c": "#f59e0b"}, {"l": "AI match", "d": "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z", "c": "#a78bfa"}, {"l": "Power BI", "d": "M4 12h4.2v8.5H4zM9.9 7.5h4.2v13H9.9zM15.8 3.5H20v17h-4.2z", "c": "#f2c811"}]}, "rfq": {"meta": "19 nodes · AI · Gmail", "nodes": [{"l": "Form", "d": "M7 4h10a2 2 0 0 1 2 2v13a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-13a2 2 0 0 1 2 -2zM9 2.5h6v3H9zM8.5 11h7M8.5 14.5h7M8.5 18h4", "c": "#60a5fa"}, {"l": "Classify", "d": "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z", "c": "#a78bfa"}, {"l": "Budget", "d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z", "c": "#818cf8"}, {"l": "Vendors", "d": "M6 3.5h12a2 2 0 0 1 2 2v13a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-13a2 2 0 0 1 2 -2zM4 9h16M4 14.5h16M10 3.5v17", "c": "#22c55e"}, {"l": "AI draft", "d": "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z", "c": "#a78bfa"}, {"l": "Send RFQ", "d": "M5 5.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2zM3.5 7l8.5 6 8.5-6", "c": "#ef4444"}]}, "inv": {"meta": "23 nodes · ERP · AI", "nodes": [{"l": "Low stock", "d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M12 7v5l3.5 2", "c": "#f59e0b"}, {"l": "RFP", "d": "M5 5.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2zM3.5 7l8.5 6 8.5-6", "c": "#ef4444"}, {"l": "AI pick", "d": "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z", "c": "#a78bfa"}, {"l": "PO", "d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z", "c": "#818cf8"}, {"l": "GRN", "d": "M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M8 9h8M8 12h8M8 15h5", "c": "#22c55e"}, {"l": "3-way", "d": "M9 6l-5 6 5 6M15 6l5 6-5 6", "c": "#fb923c"}]}, "hr": {"meta": "22 nodes · AI screening", "nodes": [{"l": "Request", "d": "M7 4h10a2 2 0 0 1 2 2v13a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-13a2 2 0 0 1 2 -2zM9 2.5h6v3H9zM8.5 11h7M8.5 14.5h7M8.5 18h4", "c": "#60a5fa"}, {"l": "Pool", "d": "M6 3.5h12a2 2 0 0 1 2 2v13a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-13a2 2 0 0 1 2 -2zM4 9h16M4 14.5h16M10 3.5v17", "c": "#22c55e"}, {"l": "AI JD", "d": "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z", "c": "#a78bfa"}, {"l": "Post job", "d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z", "c": "#818cf8"}, {"l": "AI screen", "d": "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z", "c": "#a78bfa"}, {"l": "Interview", "d": "M5.5 5h13a2 2 0 0 1 2 2v11a2 2 0 0 1 -2 2h-13a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2zM3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2", "c": "#22c55e"}]}, "ops": {"meta": "19 nodes · ERP · AI", "nodes": [{"l": "Order", "d": "M5 5.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2zM3.5 7l8.5 6 8.5-6", "c": "#ef4444"}, {"l": "AI read", "d": "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z", "c": "#a78bfa"}, {"l": "BOM", "d": "M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5", "c": "#2dd4bf"}, {"l": "Material", "d": "M6 3.5h12a2 2 0 0 1 2 2v13a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-13a2 2 0 0 1 2 -2zM4 9h16M4 14.5h16M10 3.5v17", "c": "#22c55e"}, {"l": "Labor", "d": "M8 8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M4.5 20c.8-3.8 3.8-6 7.5-6s6.7 2.2 7.5 6", "c": "#c084fc"}, {"l": "Schedule", "d": "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z", "c": "#a78bfa"}]}};
    this.timer = null;
  }
  componentDidMount() {
    let reduce = false;
    try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
    if (reduce) { this.setState({ t: 99999 }); return; }
    const offset = { rfq: 0, inv: 900, hr: 1800, ops: 2700, ar: 450, ap: 1350 }[this.props.kind] || 0;
    this.setState({ t: offset });
    this.timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      const d = this.TH[this.props.kind] || this.TH.rfq;
      const period = d.nodes.length * 750 + 1600;
      this.setState({ t: (this.state.t + 50) % period });
    }, 50);
  }
  componentWillUnmount() { if (this.timer) clearInterval(this.timer); }
  renderVals() {
    const d = this.TH[this.props.kind] || this.TH.rfq;
    const n = d.nodes.length, t = this.state.t, STEP = 750;
    const idx = Math.floor(t / STEP), ph = t - idx * STEP, finished = idx >= n;
    const center = (i) => (i + 0.5) / n * 100;
    const nodes = d.nodes.map((x, i) => {
      const active = !finished && i === idx, done = finished || i < idx;
      return { l: x.l, d: x.d, c: x.c, bd: (active || done) ? x.c : '#2a3456',
        glow: active ? '0 0 0 3px ' + x.c + '33, 0 0 14px ' + x.c : 'none', icOp: (active || done) ? 1 : 0.5, ck: done ? 1 : 0 };
    });
    let dotX = center(0), dotOp = 0, dotC = '#FF6A2B';
    if (!finished && idx > 0 && ph < 420) { const p = ph / 420; dotX = center(idx - 1) + (center(idx) - center(idx - 1)) * p; dotOp = 1; dotC = d.nodes[idx].c; }
    const progEnd = finished ? center(n - 1) : (idx > 0 ? center(idx - 1) + (center(idx) - center(idx - 1)) * Math.min(1, ph / 420) : center(0));
    const lineL = center(0);
    return {
      meta: d.meta, nodes: nodes,
      lineL: lineL + '%', lineR: lineL + '%', progW: Math.max(0, progEnd - lineL) + '%',
      dotX: 'calc(' + dotX + '% - 5px)', dotOp: dotOp, dotC: dotC,
      cap: finished ? '✓ Run complete · outputs delivered' : 'Step ' + (idx + 1) + '/' + n + ' · ' + d.nodes[idx].l
    };
  }
}

;return Component;};
