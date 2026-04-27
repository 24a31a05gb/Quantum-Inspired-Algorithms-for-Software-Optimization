import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ParticleCanvas from '../components/ParticleCanvas';
import { SectionLabel, Container } from '../components/UI';
import styles from './Home.module.css';

function HeroViz() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let t = 0, animId;
    const draw = () => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const cy = H / 2;
      // Energy landscape
      ctx.beginPath();
      for (let x = 0; x <= W; x++) {
        const nx = (x / W) * 4 - 2;
        const y = cy + (Math.sin(nx * 2) * 28 + Math.sin(nx * 5) * 14 + Math.cos(nx * 1.2) * 18);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(30,52,72,0.9)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fillStyle = 'rgba(21,34,50,0.45)';
      ctx.fill();

      // Classical walker (slow, linear)
      const cx1 = (t * 0.35) % W;
      const nx1 = (cx1 / W) * 4 - 2;
      const cy1 = cy + (Math.sin(nx1 * 2) * 28 + Math.sin(nx1 * 5) * 14 + Math.cos(nx1 * 1.2) * 18);
      ctx.beginPath(); ctx.arc(cx1, cy1, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#ff6b35';
      ctx.shadowColor = '#ff6b35'; ctx.shadowBlur = 12;
      ctx.fill(); ctx.shadowBlur = 0;

      // Quantum walkers
      [0.12, 0.38, 0.61, 0.84].forEach((frac, i) => {
        const qx = ((frac * W + Math.sin(t * 0.012 + i) * 25) + W) % W;
        const nq = (qx / W) * 4 - 2;
        const qy = cy + (Math.sin(nq * 2) * 28 + Math.sin(nq * 5) * 14 + Math.cos(nq * 1.2) * 18);
        const alpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.025 + i * 1.3));
        ctx.beginPath(); ctx.arc(qx, qy, 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,229,255,${alpha})`;
        ctx.shadowColor = '#00e5ff'; ctx.shadowBlur = 10;
        ctx.fill(); ctx.shadowBlur = 0;
      });

      // Legend
      ctx.font = '10px Space Mono, monospace';
      ctx.fillStyle = '#ff6b35'; ctx.fillText('● classical walker', 12, 18);
      ctx.fillStyle = '#00e5ff'; ctx.fillText('● quantum-inspired', 12, 32);
      t++;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={canvasRef} className={styles.heroCanvas} width={440} height={290} />;
}

function CountUp({ to, suffix = '' }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = to / 80;
    const id = setInterval(() => {
      start += step;
      if (start >= to) { setVal(to); clearInterval(id); }
      else setVal(Math.floor(start));
    }, 18);
    return () => clearInterval(id);
  }, [to]);
  return <>{val}{suffix}</>;
}

export default function Home() {
  const navigate = useNavigate();
  return (
    <>
      <ParticleCanvas />
      <div className={styles.page}>
        <Container>
          {/* HERO */}
          <section className={styles.hero}>
            <div className={styles.heroLeft}>
              <div className={styles.badge}>
                <span className={styles.pulse} />
                Quantum-Inspired Platform
              </div>
              <h1>
                Optimize faster.<br />
                <span className={styles.accentText}>Think quantum.</span>
              </h1>
              <p className={styles.desc}>
                Explore how quantum-inspired algorithms dramatically outperform
                classical approaches. Visualize, compare, and simulate real
                optimization problems — built for CSE students and researchers.
              </p>
              <div className={styles.ctas}>
                <button className={styles.btnPrimary} onClick={() => navigate('/demo')}>
                  ▶ Run a Simulation
                </button>
                <button className={styles.btnOutline} onClick={() => navigate('/algorithms')}>
                  Explore Algorithms →
                </button>
              </div>
            </div>
            <div className={styles.heroRight}>
              <HeroViz />
            </div>
          </section>

          {/* STATS */}
          <div className={styles.stats}>
            {[
              { num: 50, suffix: 'x', label: 'Max Speedup Achieved' },
              { num: 3, suffix: '', label: 'Algorithm Families' },
              { num: 100, suffix: '%', label: 'Browser-Based' },
              { num: 4, suffix: '', label: 'Problem Types' },
            ].map((s, i) => (
              <div className={styles.statItem} key={i}>
                <div className={styles.statNum}>
                  <CountUp to={s.num} suffix={s.suffix} />
                </div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* WHY SECTION */}
          <section className={styles.why}>
            <SectionLabel>why quantum-inspired</SectionLabel>
            <h2>Classical algorithms hit a wall</h2>
            <div className={styles.whyGrid}>
              {[
                {
                  icon: '⚡',
                  title: 'Exponential Speedup',
                  desc: 'Quantum-inspired techniques reduce time complexity from O(n!) or O(n) down to O(log n) for many optimization tasks.',
                  color: 'var(--accent)',
                },
                {
                  icon: '🧬',
                  title: 'Escape Local Minima',
                  desc: 'Unlike greedy algorithms, quantum-inspired methods explore the entire solution space, avoiding getting trapped in suboptimal solutions.',
                  color: 'var(--accent2)',
                },
                {
                  icon: '🔬',
                  title: 'Real-World Applications',
                  desc: 'Used in logistics, drug discovery, financial modeling, circuit optimization, and AI training — anywhere a search space is large.',
                  color: 'var(--accent3)',
                },
                {
                  icon: '🧠',
                  title: 'No Quantum Hardware Needed',
                  desc: 'These algorithms run on classical computers but borrow quantum principles: superposition, tunnelling, and entanglement-inspired strategies.',
                  color: 'var(--accent4)',
                },
              ].map((item, i) => (
                <div className={styles.whyCard} key={i} style={{ '--c': item.color }}>
                  <div className={styles.whyIcon}>{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </Container>
      </div>
    </>
  );
}
