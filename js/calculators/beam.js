/**
 * beamDeflection — maximum deflection (m)
 * @param {number} L  span (m)
 * @param {number} P  point load (N) or UDL intensity (N/m)
 * @param {number} E  Young's modulus (Pa)
 * @param {number} I  second moment of area (m⁴)
 * @param {'ss'|'cantilever'} support
 * @param {'point-center'|'point-tip'|'udl'} load
 */
export function beamDeflection({ L, P, E, I, support, load }) {
  const EI = E * I;
  if (support === 'ss' && load === 'point-center')       return (P * L ** 3) / (48 * EI);
  if (support === 'ss' && load === 'udl')                return (5 * P * L ** 4) / (384 * EI);
  if (support === 'cantilever' && load === 'point-tip')  return (P * L ** 3) / (3 * EI);
  if (support === 'cantilever' && load === 'udl')        return (P * L ** 4) / (8 * EI);
  throw new Error(`Unknown config: ${support}/${load}`);
}

/**
 * bendingMomentDiagram — array of {x, M} along beam length
 * @param {number} n  segments (returns n+1 points)
 */
export function bendingMomentDiagram({ L, P, support, load, n = 60 }) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * L;
    let M = 0;
    if (support === 'ss' && load === 'point-center') {
      M = x <= L / 2 ? (P / 2) * x : (P / 2) * (L - x);
    } else if (support === 'ss' && load === 'udl') {
      M = (P * x / 2) * (L - x);
    } else if (support === 'cantilever' && load === 'point-tip') {
      M = -P * (L - x);
    } else if (support === 'cantilever' && load === 'udl') {
      M = -(P * (L - x) ** 2) / 2;
    }
    pts.push({ x, M });
  }
  return pts;
}

/** drawBMD — render bending moment diagram onto a canvas element */
export function drawBMD(canvas, pts) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const Ms = pts.map(p => p.M);
  const maxM = Math.max(...Ms.map(Math.abs)) || 1;
  const pad = 36;
  const xScale = (W - 2 * pad) / (pts.length - 1);
  const yMid = H / 2;
  const yScale = (H / 2 - pad) / maxM;

  // baseline
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(pad, yMid); ctx.lineTo(W - pad, yMid); ctx.stroke();

  // fill
  ctx.beginPath();
  pts.forEach((p, i) => {
    const cx = pad + i * xScale, cy = yMid - p.M * yScale;
    i === 0 ? ctx.moveTo(cx, cy) : ctx.lineTo(cx, cy);
  });
  ctx.lineTo(W - pad, yMid); ctx.lineTo(pad, yMid); ctx.closePath();
  ctx.fillStyle = 'rgba(59,130,246,0.2)'; ctx.fill();

  // line
  ctx.beginPath();
  pts.forEach((p, i) => {
    const cx = pad + i * xScale, cy = yMid - p.M * yScale;
    i === 0 ? ctx.moveTo(cx, cy) : ctx.lineTo(cx, cy);
  });
  ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 2.5; ctx.stroke();

  // support markers
  ctx.fillStyle = '#64748b';
  ctx.beginPath(); ctx.moveTo(pad, yMid); ctx.lineTo(pad - 8, yMid + 14); ctx.lineTo(pad + 8, yMid + 14); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(W - pad, yMid); ctx.lineTo(W - pad - 8, yMid + 14); ctx.lineTo(W - pad + 8, yMid + 14); ctx.closePath(); ctx.fill();

  // label
  ctx.fillStyle = '#94a3b8'; ctx.font = '11px monospace';
  ctx.fillText(`M_max = ${(maxM / 1000).toFixed(2)} kNm`, pad + 4, 16);
}
