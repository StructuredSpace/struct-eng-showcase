const hangers = document.querySelectorAll('#hangers line');
let t = 0;
function animate() {
  t += 0.03;
  hangers.forEach((line, i) => {
    const stress = 0.5 + 0.5 * Math.sin(t + i * 0.4);
    line.style.stroke = `hsl(${214 - stress * 60}, 80%, ${50 + stress * 20}%)`;
    line.style.opacity = 0.4 + stress * 0.6;
    line.style.strokeWidth = 1 + stress * 1.5;
  });
  requestAnimationFrame(animate);
}
animate();
