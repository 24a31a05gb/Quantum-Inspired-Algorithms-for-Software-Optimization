// ── ALGORITHM SIMULATION UTILITIES ──

// Energy landscape used by SA and QT
export function energyFn(x) {
  return Math.sin(x * 10) * 0.3 + Math.sin(x * 3) * 0.4 + 0.5;
}

// ── GENETIC ALGORITHM CANVAS ANIMATION ──
export function animateGA(canvas, onDone) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let gen = 0;
  const maxGen = 50;
  let population = Array.from({ length: 24 }, () => Math.random());
  let animId;

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0d1821';
    ctx.fillRect(0, 0, W, H);

    const barW = (W - 2) / population.length;
    population.forEach((v, i) => {
      const bH = v * (H - 16);
      const hue = 160 + v * 60;
      ctx.fillStyle = `hsl(${hue}, 75%, 55%)`;
      ctx.fillRect(i * barW + 1, H - bH, barW - 1, bH);
    });

    // Best line
    const best = Math.max(...population);
    const bestY = H - best * (H - 16);
    ctx.beginPath();
    ctx.moveTo(0, bestY); ctx.lineTo(W, bestY);
    ctx.strokeStyle = 'rgba(127,255,107,0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '9px Space Mono, monospace';
    ctx.fillStyle = 'rgba(90,138,160,0.85)';
    ctx.fillText(`Gen ${gen}/${maxGen}  |  best fitness: ${best.toFixed(3)}`, 6, 12);

    // Evolve
    population = population
      .map((v) => {
        if (Math.random() < 0.25) return Math.min(1, Math.max(0, v + (Math.random() - 0.5) * 0.18));
        return v;
      })
      .sort((a, b) => b - a)
      .slice(0, 16);

    while (population.length < 24) {
      const p1 = population[Math.floor(Math.random() * 8)];
      const p2 = population[Math.floor(Math.random() * 8)];
      population.push(Math.min(1, Math.max(0, (p1 + p2) / 2 + (Math.random() - 0.5) * 0.05)));
    }

    gen++;
    if (gen < maxGen) animId = requestAnimationFrame(draw);
    else onDone && onDone();
  };

  draw();
  return () => cancelAnimationFrame(animId);
}

// ── SIMULATED ANNEALING CANVAS ANIMATION ──
export function animateSA(canvas, onDone) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let temp = 1.0, step = 0, x = 0.1, energy = energyFn(0.1);
  const steps = 90;
  const trail = [];
  let animId;

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0d1821';
    ctx.fillRect(0, 0, W, H);

    // Energy landscape
    ctx.beginPath();
    for (let px = 0; px <= W; px++) {
      const ny = energyFn(px / W);
      const py = H - 8 - ny * (H - 20) * 0.9;
      px === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.strokeStyle = 'rgba(255,107,53,0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Trail
    trail.forEach((pt, i) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,107,53,${(i / trail.length) * 0.5})`;
      ctx.fill();
    });

    // Current pos
    const px = x * W;
    const py = H - 8 - energyFn(x) * (H - 20) * 0.9;
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#ff6b35';
    ctx.shadowColor = '#ff6b35';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
    trail.push({ x: px, y: py });
    if (trail.length > 35) trail.shift();

    // Temperature bar
    const tw = temp * (W * 0.28);
    const tGrad = ctx.createLinearGradient(W - tw - 4, 0, W - 4, 0);
    tGrad.addColorStop(0, '#ff6b35');
    tGrad.addColorStop(1, '#ffaa00');
    ctx.fillStyle = tGrad;
    ctx.fillRect(W - tw - 4, H - 7, tw, 4);

    ctx.font = '9px Space Mono, monospace';
    ctx.fillStyle = 'rgba(90,138,160,0.85)';
    ctx.fillText(`T=${temp.toFixed(3)}  step ${step}/${steps}`, 6, 12);

    // SA update
    const newX = Math.min(1, Math.max(0, x + (Math.random() - 0.5) * 0.35 * temp));
    const newE = energyFn(newX);
    const deltaE = newE - energy;
    if (deltaE < 0 || Math.random() < Math.exp(-deltaE / (temp + 0.001))) {
      x = newX;
      energy = newE;
    }
    temp *= 0.96;
    step++;

    if (step < steps) animId = requestAnimationFrame(draw);
    else onDone && onDone();
  };

  draw();
  return () => cancelAnimationFrame(animId);
}

// ── QUANTUM TUNNELLING CANVAS ANIMATION ──
export function animateQT(canvas, onDone) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let step = 0;
  const steps = 70;
  let bestX = 0.5;
  const walkers = Array.from({ length: 7 }, () => ({
    x: Math.random(),
    phase: Math.random() * Math.PI * 2,
    vx: (Math.random() - 0.5) * 0.04,
  }));
  let animId;

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0d1821';
    ctx.fillRect(0, 0, W, H);

    // Landscape
    ctx.beginPath();
    for (let px = 0; px <= W; px++) {
      const ny = energyFn(px / W);
      const py = H - 8 - ny * (H - 20) * 0.9;
      px === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.strokeStyle = 'rgba(127,255,107,0.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    ctx.fillStyle = 'rgba(21,34,50,0.25)';
    ctx.fill();

    const amplitude = Math.exp((-step / steps) * 2.5);

    walkers.forEach((w) => {
      // Quantum tunnelling: can jump through barriers
      const tunnelChance = 0.12 * amplitude;
      if (Math.random() < tunnelChance) {
        w.x = Math.random(); // quantum jump
      } else {
        w.x = Math.min(1, Math.max(0, w.x + (Math.random() - 0.5) * 0.3 * amplitude + w.vx));
      }
      if (energyFn(w.x) < energyFn(bestX)) bestX = w.x;

      const wx = w.x * W;
      const wy = H - 8 - energyFn(w.x) * (H - 20) * 0.9;
      const ripple = 5 + Math.sin(step * 0.3 + w.phase) * 3;

      // Wavefunction ring
      ctx.beginPath();
      ctx.arc(wx, wy, ripple, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(127,255,107,${0.12 + amplitude * 0.35})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(wx, wy, 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(127,255,107,${0.55 + amplitude * 0.45})`;
      ctx.shadowColor = '#7fff6b';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Global minimum marker
    const bx = bestX * W;
    ctx.beginPath();
    ctx.moveTo(bx, 0); ctx.lineTo(bx, H);
    ctx.strokeStyle = 'rgba(127,255,107,0.18)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '9px Space Mono, monospace';
    ctx.fillStyle = 'rgba(90,138,160,0.85)';
    ctx.fillText(`step ${step}/${steps}  |  walkers: ${walkers.length}  |  tunnel prob: ${(0.12 * amplitude).toFixed(3)}`, 6, 12);

    step++;
    if (step < steps) animId = requestAnimationFrame(draw);
    else onDone && onDone();
  };

  draw();
  return () => cancelAnimationFrame(animId);
}

// ── DEMO SIMULATION LOGIC ──
export const problemTypes = {
  task: { label: 'Task Scheduling', unit: 'tasks' },
  route: { label: 'Route Optimization', unit: 'cities' },
  knapsack: { label: 'Knapsack Problem', unit: 'items' },
  sort: { label: 'Search & Sort', unit: 'elements' },
};

export const algorithms = {
  brute: {
    label: 'Brute Force',
    color: '#e74c3c',
    complexity: 'O(n!)',
    fn: (n, c) => Math.min(n * c * 180, 99999),
    speed: 'Very Slow',
    quality: 'Optimal',
  },
  linear: {
    label: 'Linear Search',
    color: '#ff6b35',
    complexity: 'O(n)',
    fn: (n, c) => n * c * 9,
    speed: 'Slow',
    quality: 'Good',
  },
  ga: {
    label: 'Genetic Algorithm',
    color: '#00e5ff',
    complexity: 'O(g·n·f)',
    fn: (n, c) => Math.sqrt(n) * c * 14,
    speed: 'Moderate',
    quality: 'Near-Optimal',
  },
  sa: {
    label: 'Simulated Annealing',
    color: '#b97fff',
    complexity: 'O(n·T)',
    fn: (n, c) => Math.sqrt(n) * c * 10,
    speed: 'Fast',
    quality: 'Near-Optimal',
  },
  qt: {
    label: 'Quantum Tunnelling',
    color: '#7fff6b',
    complexity: 'O(log n)',
    fn: (n, c) => Math.log2(n + 1) * c * 7,
    speed: 'Very Fast',
    quality: 'Near-Optimal',
  },
};
