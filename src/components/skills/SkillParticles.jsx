export function createSkillParticles(count) {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0004,
    vy: (Math.random() - 0.5) * 0.0004,
    size: 0.8 + Math.random() * 1.4,
    alpha: 0.2 + Math.random() * 0.45,
  }));
}

export function drawSkillParticles(ctx, particles, width, height) {
  for (let i = 0; i < particles.length; i += 1) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = 1;
    if (p.x > 1) p.x = 0;
    if (p.y < 0) p.y = 1;
    if (p.y > 1) p.y = 0;

    ctx.fillStyle = i % 4 === 0 ? `rgba(198, 255, 77, ${p.alpha})` : `rgba(242, 240, 234, ${p.alpha * 0.7})`;
    ctx.beginPath();
    ctx.arc(p.x * width, p.y * height, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
}
