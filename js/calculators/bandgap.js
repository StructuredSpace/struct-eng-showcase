/**
 * dispersion — acoustic + optic angular frequencies at wavenumber q
 * Diatomic 1D chain: masses M, m alternating, spring constant k.
 * ω²± = (k/Mm)[(M+m) ± √((M+m)²−4Mm·sin²(q/2))]
 */
export function dispersion({ k, M, m, q }) {
  const det = Math.sqrt((M + m) ** 2 - 4 * M * m * Math.sin(q / 2) ** 2);
  const scale = k / (M * m);
  return {
    acoustic: Math.sqrt(Math.max(0, scale * ((M + m) - det))),
    optic:    Math.sqrt(Math.max(0, scale * ((M + m) + det))),
  };
}

/** bandgapEdges — {lower, upper} angular frequencies of the bandgap */
export function bandgapEdges({ k, M, m }) {
  return {
    lower: Math.sqrt(2 * k / M),
    upper: Math.sqrt(2 * k / m),
  };
}

/** drawDispersion — render dispersion diagram with shaded bandgap onto canvas */
export function drawDispersion(canvas, { ratio, k = 1 }) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const m = 1, M = ratio;
  const nPts = 300;
  const { lower, upper } = bandgapEdges({ k, M, m });
  const omegaMax = upper * 1.35;
  const pad = { l: 42, r: 20, t: 20, b: 28 };

  const toX = q => pad.l + q * (W - pad.l - pad.r) / Math.PI;
  const toY = w => H - pad.b - (w / omegaMax) * (H - pad.t - pad.b);

  // Bandgap shading
  ctx.fillStyle = 'rgba(239,68,68,0.10)';
  ctx.fillRect(pad.l, toY(upper), W - pad.l - pad.r, toY(lower) - toY(upper));

  // Grid lines
  ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
  [0.25, 0.5, 0.75, 1].forEach(f => {
    const y = toY(f * omegaMax);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
  });

  // Acoustic branch
  ctx.beginPath(); ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 2.5;
  for (let i = 0; i <= nPts; i++) {
    const q = (i / nPts) * Math.PI;
    const { acoustic } = dispersion({ k, M, m, q });
    i === 0 ? ctx.moveTo(toX(q), toY(acoustic)) : ctx.lineTo(toX(q), toY(acoustic));
  }
  ctx.stroke();

  // Optic branch
  ctx.beginPath(); ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5;
  for (let i = 0; i <= nPts; i++) {
    const q = (i / nPts) * Math.PI;
    const { optic } = dispersion({ k, M, m, q });
    i === 0 ? ctx.moveTo(toX(q), toY(optic)) : ctx.lineTo(toX(q), toY(optic));
  }
  ctx.stroke();

  // Gap boundary dashes
  ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
  [lower, upper].forEach(w => {
    ctx.beginPath(); ctx.moveTo(pad.l, toY(w)); ctx.lineTo(W - pad.r, toY(w)); ctx.stroke();
  });
  ctx.setLineDash([]);

  // Gap label
  ctx.fillStyle = '#ef4444'; ctx.font = '10px monospace';
  ctx.fillText(`gap [${lower.toFixed(2)}, ${upper.toFixed(2)}]`, pad.l + 4, toY(upper) - 4);

  // Axes
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, H - pad.b);
  ctx.lineTo(W - pad.r, H - pad.b); ctx.stroke();
  ctx.fillStyle = '#64748b'; ctx.font = '10px monospace';
  ctx.fillText('q →', W - pad.r - 22, H - 8);
  ctx.fillText('ω', 4, pad.t + 6);

  // Legend
  ctx.fillStyle = '#3b82f6'; ctx.fillRect(W - 105, pad.t, 12, 3);
  ctx.fillStyle = '#94a3b8'; ctx.font = '10px monospace';
  ctx.fillText('acoustic', W - 90, pad.t + 8);
  ctx.fillStyle = '#f59e0b'; ctx.fillRect(W - 105, pad.t + 14, 12, 3);
  ctx.fillStyle = '#94a3b8'; ctx.fillText('optic', W - 90, pad.t + 22);
}
