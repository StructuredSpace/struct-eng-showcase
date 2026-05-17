/** Preset truss topologies */
export const PRESETS = {
  triangle: {
    label: 'Simple Triangle',
    nodes:   [[0,0],[2,0],[1,1.5]],
    members: [[0,1],[0,2],[1,2]],
    supports: { 0: 'pin', 1: 'roller-x' },
  },
  pratt: {
    label: 'Pratt Truss (4 panels)',
    nodes:   [[0,0],[2,0],[4,0],[6,0],[8,0],[0,2],[2,2],[4,2],[6,2],[8,2]],
    members: [
      [0,1],[1,2],[2,3],[3,4],
      [5,6],[6,7],[7,8],[8,9],
      [0,5],[1,6],[2,7],[3,8],[4,9],
      [1,5],[2,6],[3,7],[4,8],
    ],
    supports: { 0: 'pin', 4: 'roller-x' },
  },
  warren: {
    label: 'Warren Truss (4 panels)',
    nodes:   [[0,0],[2,0],[4,0],[6,0],[8,0],[1,1.5],[3,1.5],[5,1.5],[7,1.5]],
    members: [
      [0,1],[1,2],[2,3],[3,4],
      [5,6],[6,7],[7,8],
      [0,5],[1,5],[1,6],[2,6],[2,7],[3,7],[3,8],[4,8],
    ],
    supports: { 0: 'pin', 4: 'roller-x' },
  },
};

/**
 * solveTruss — 2D direct stiffness method
 * @param {number[][]} nodes    [[x,y], ...]
 * @param {number[][]} members  [[i,j], ...]
 * @param {Object}     supports { nodeIdx: 'pin'|'roller-x'|'roller-y' }
 * @param {Object}     forces   { nodeIdx: [Fx, Fy] }
 * @param {number}     EA       axial stiffness (N), default 1e6
 */
export function solveTruss({ nodes, members, supports, forces, EA = 1e6 }) {
  const n = nodes.length;
  const nDOF = 2 * n;
  const K = Array.from({ length: nDOF }, () => new Array(nDOF).fill(0));

  members.forEach(([i, j]) => {
    const [xi, yi] = nodes[i], [xj, yj] = nodes[j];
    const dx = xj - xi, dy = yj - yi;
    const L = Math.sqrt(dx * dx + dy * dy);
    const c = dx / L, s = dy / L;
    const k = EA / L;
    const T = [[c*c,c*s,-c*c,-c*s],[c*s,s*s,-c*s,-s*s],[-c*c,-c*s,c*c,c*s],[-c*s,-s*s,c*s,s*s]];
    const dofs = [2*i, 2*i+1, 2*j, 2*j+1];
    dofs.forEach((di, a) => dofs.forEach((dj, b) => { K[di][dj] += k * T[a][b]; }));
  });

  const F = new Array(nDOF).fill(0);
  Object.entries(forces).forEach(([nd, [fx, fy]]) => {
    F[2 * nd] += fx; F[2 * nd + 1] += fy;
  });

  // Apply supports via penalty method
  const BIG = 1e20;
  Object.entries(supports).forEach(([nd, type]) => {
    const ni = Number(nd);
    if (type === 'pin')      { K[2*ni][2*ni] += BIG; K[2*ni+1][2*ni+1] += BIG; }
    if (type === 'roller-x')   K[2*ni+1][2*ni+1] += BIG;
    if (type === 'roller-y')   K[2*ni][2*ni]   += BIG;
  });

  const u = _gauss(K, F);

  const memberForces = members.map(([i, j]) => {
    const [xi, yi] = nodes[i], [xj, yj] = nodes[j];
    const dx = xj - xi, dy = yj - yi;
    const L = Math.sqrt(dx*dx + dy*dy);
    const c = dx/L, s = dy/L;
    return (EA/L) * ((u[2*j]-u[2*i])*c + (u[2*j+1]-u[2*i+1])*s);
  });

  return { memberForces, displacements: u };
}

function _gauss(A, b) {
  const n = b.length;
  const M = A.map((r, i) => [...r, b[i]]);
  for (let col = 0; col < n; col++) {
    let max = col;
    for (let row = col+1; row < n; row++) if (Math.abs(M[row][col]) > Math.abs(M[max][col])) max = row;
    [M[col], M[max]] = [M[max], M[col]];
    for (let row = col+1; row < n; row++) {
      if (Math.abs(M[col][col]) < 1e-14) continue;
      const f = M[row][col] / M[col][col];
      for (let k = col; k <= n; k++) M[row][k] -= f * M[col][k];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n-1; i >= 0; i--) {
    x[i] = M[i][n];
    for (let j = i+1; j < n; j++) x[i] -= M[i][j] * x[j];
    if (Math.abs(M[i][i]) > 1e-14) x[i] /= M[i][i];
  }
  return x;
}

/** drawTruss — color-coded member forces on canvas (red=tension, blue=compression) */
export function drawTruss(canvas, { nodes, members, memberForces }) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const xs = nodes.map(n => n[0]), ys = nodes.map(n => n[1]);
  const pad = 44;
  const xRange = Math.max(...xs) - Math.min(...xs) || 1;
  const yRange = Math.max(...ys) - Math.min(...ys) || 1;
  const scale = Math.min((W - 2*pad) / xRange, (H - 2*pad) / yRange);
  const ox = pad - Math.min(...xs) * scale;
  const oy = H - pad + Math.min(...ys) * scale;
  const s = ([x, y]) => [ox + x * scale, oy - y * scale];

  const maxF = Math.max(...memberForces.map(Math.abs)) || 1;

  members.forEach(([i, j], idx) => {
    const f = memberForces[idx];
    const [x1, y1] = s(nodes[i]), [x2, y2] = s(nodes[j]);
    const t = Math.abs(f) / maxF;
    const color = f > 0 ? `rgba(239,68,68,${0.35 + t*0.65})` : `rgba(59,130,246,${0.35 + t*0.65})`;
    ctx.strokeStyle = color; ctx.lineWidth = 1.5 + t * 4.5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

    const mx = (x1+x2)/2, my = (y1+y2)/2;
    ctx.fillStyle = '#94a3b8'; ctx.font = '9px monospace'; ctx.textAlign = 'center';
    ctx.fillText(`${(f/1000).toFixed(1)}`, mx, my - 5);
  });

  nodes.forEach((nd, i) => {
    const [x, y] = s(nd);
    ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 2*Math.PI); ctx.fill();
  });

  // Legend
  ctx.font = '10px monospace'; ctx.textAlign = 'left';
  ctx.fillStyle = '#ef4444'; ctx.fillText('■ tension (kN)', 8, 14);
  ctx.fillStyle = '#3b82f6'; ctx.fillText('■ compression (kN)', 8, 26);
}
