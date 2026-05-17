function makeArrowMarker(id, color, orient) {
  return `<defs><marker id="${id}" viewBox="0 0 10 10" refX="5" refY="5"
    markerWidth="5" markerHeight="5" orient="${orient}">
    <path d="M0 0 L10 5 L0 10z" fill="${color}"/></marker></defs>`;
}

// Dead load: three static downward arrows
const deadSvg = document.getElementById('svg-dead');
if (deadSvg) {
  deadSvg.innerHTML = makeArrowMarker('ad', '#3b82f6', 'auto') +
    [20, 40, 60].map(x =>
      `<line x1="${x}" y1="8" x2="${x}" y2="52" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#ad)"/>`
    ).join('') +
    `<rect x="5" y="54" width="70" height="10" fill="#334155" rx="2"/>`;
}

// Live load: bouncing arrow
const liveSvg = document.getElementById('svg-live');
if (liveSvg) {
  liveSvg.innerHTML = makeArrowMarker('al', '#22c55e', 'auto') +
    `<line id="live-arrow" x1="40" y1="8" x2="40" y2="52" stroke="#22c55e" stroke-width="2.5" marker-end="url(#al)"/>` +
    `<rect x="5" y="54" width="70" height="10" fill="#334155" rx="2"/>`;
  let t = 0;
  const la = liveSvg.querySelector('#live-arrow');
  setInterval(() => { t += 0.1; la.setAttribute('y2', 30 + 22 * Math.abs(Math.sin(t))); }, 50);
}

// Wind load: horizontal arrows of increasing size
const windSvg = document.getElementById('svg-wind');
if (windSvg) {
  windSvg.innerHTML = makeArrowMarker('aw', '#f59e0b', 'auto') +
    [[15, 1.2, 0.5], [35, 1.8, 0.7], [55, 2.4, 1.0]].map(([y, sw, op]) =>
      `<line x1="5" y1="${y}" x2="58" y2="${y}" stroke="#f59e0b" stroke-width="${sw}" marker-end="url(#aw)" opacity="${op}"/>`
    ).join('') +
    `<rect x="60" y="6" width="14" height="68" fill="#334155" rx="2"/>`;
}

// Seismic: oscillating arrow
const seismicSvg = document.getElementById('svg-seismic');
if (seismicSvg) {
  seismicSvg.innerHTML = makeArrowMarker('as', '#ef4444', 'auto') +
    `<line id="seis-arrow" x1="10" y1="35" x2="60" y2="35" stroke="#ef4444" stroke-width="2.5" marker-end="url(#as)"/>` +
    `<rect x="28" y="45" width="24" height="18" fill="#334155" rx="2"/>` +
    `<rect x="18" y="63" width="44" height="5" fill="#1e293b" rx="1"/>`;
  let t = 0;
  const sa = seismicSvg.querySelector('#seis-arrow');
  setInterval(() => {
    t += 0.12;
    const dx = 18 * Math.sin(t);
    sa.setAttribute('x1', 10 + dx); sa.setAttribute('x2', 60 + dx);
  }, 50);
}
