export function drawChromeTunnel(ctx, width, height, progress, particles) {
  const cx = width / 2;
  const cy = height / 2;
  const maxR = Math.hypot(cx, cy) * 1.15;

  ctx.clearRect(0, 0, width, height);

  // Volumetric dark atmospheric backdrop
  const bgGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, maxR);
  bgGrad.addColorStop(0, progress > 0.85 ? 'rgba(255, 255, 255, 0.2)' : 'rgba(28, 28, 28, 0.88)');
  bgGrad.addColorStop(0.55, 'rgba(10, 10, 10, 0.96)');
  bgGrad.addColorStop(1, '#080808');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Repeating metallic chrome rings moving in perspective
  const ringCount = 16;
  const travel = progress * 6;

  for (let i = ringCount - 1; i >= 0; i -= 1) {
    const z = ((i / ringCount + travel) % 1) || 0.001;
    const depthScale = Math.pow(z, 2.2);
    const radius = 24 + depthScale * maxR;
    const alpha = Math.min(1, z * 1.4) * (1 - z * 0.25);

    // Chrome metallic ring stroke
    const ringGrad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    ringGrad.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.55).toFixed(3)})`);
    ringGrad.addColorStop(0.5, `rgba(70, 70, 70, ${(alpha * 0.4).toFixed(3)})`);
    ringGrad.addColorStop(1, `rgba(210, 210, 210, ${(alpha * 0.5).toFixed(3)})`);

    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 1.5 + depthScale * 10;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Silver-white light strip on every 3rd ring
    if (i % 3 === 0) {
      ctx.strokeStyle = `rgba(240, 240, 240, ${(alpha * 0.48).toFixed(3)})`;
      ctx.lineWidth = 1 + depthScale * 3;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.985, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Flowing tunnel particles
  for (let i = 0; i < particles.length; i += 1) {
    const p = particles[i];
    const pz = ((p.z + progress * p.speed) % 1) || 0.01;
    const r = Math.pow(pz, 2) * maxR;
    const x = cx + Math.cos(p.angle) * r;
    const y = cy + Math.sin(p.angle) * r;
    const alpha = pz * 0.75;

    ctx.fillStyle = i % 3 === 0 ? `rgba(255, 255, 255, ${alpha})` : `rgba(180, 180, 180, ${alpha * 0.65})`;
    ctx.beginPath();
    ctx.arc(x, y, p.size * (0.5 + pz), 0, Math.PI * 2);
    ctx.fill();
  }

  // Final glowing lime exit portal
  if (progress > 0.8) {
    const exitP = (progress - 0.8) / 0.2;
    const portalR = 20 + Math.pow(exitP, 2) * maxR * 0.95;
    const portalGrad = ctx.createRadialGradient(cx, cy, portalR * 0.2, cx, cy, portalR);
    portalGrad.addColorStop(0, `rgba(255, 255, 255, ${(exitP * 0.34).toFixed(3)})`);
    portalGrad.addColorStop(0.7, `rgba(200, 200, 200, ${(exitP * 0.14).toFixed(3)})`);
    portalGrad.addColorStop(1, 'rgba(8, 8, 8, 0)');
    ctx.fillStyle = portalGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, portalR, 0, Math.PI * 2);
    ctx.fill();
  }
}
