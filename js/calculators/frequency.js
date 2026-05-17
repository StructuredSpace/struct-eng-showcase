/** naturalFrequency — SDOF: f = (1/2π)√(k/m) in Hz */
export function naturalFrequency({ m, k }) {
  return Math.sqrt(k / m) / (2 * Math.PI);
}

/** animateModeShape — draw animated SDOF spring-mass on canvas */
export function animateModeShape(canvas, freq) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t = 0;

  if (canvas._rafId) cancelAnimationFrame(canvas._rafId);

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const amp = H * 0.22;
    const y0 = H * 0.55;
    const disp = amp * Math.sin(2 * Math.PI * freq * t * 0.05);
    const x = W / 2;
    const springTop = 18, springBot = y0 + disp - 28;

    // ceiling
    ctx.fillStyle = '#334155'; ctx.fillRect(x - 45, 8, 90, 10);

    // spring zigzag
    const zigN = 10;
    ctx.beginPath(); ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
    ctx.moveTo(x, springTop);
    for (let i = 0; i < zigN; i++) {
      const sy = springTop + ((springBot - springTop) * i) / zigN;
      ctx.lineTo(x + (i % 2 === 0 ? 14 : -14), sy);
    }
    ctx.lineTo(x, springBot); ctx.stroke();

    // mass
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath(); ctx.roundRect(x - 28, springBot, 56, 28, 4); ctx.fill();
    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center';
    ctx.fillText('m', x, springBot + 19);

    // label
    ctx.fillStyle = '#f59e0b'; ctx.textAlign = 'left'; ctx.font = '12px monospace';
    ctx.fillText(`f₀ = ${freq.toFixed(3)} Hz`, 10, H - 10);

    t++;
    canvas._rafId = requestAnimationFrame(draw);
  }
  draw();
}
