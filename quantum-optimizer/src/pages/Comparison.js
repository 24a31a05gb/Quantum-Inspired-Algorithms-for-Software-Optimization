import React, { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import ParticleCanvas from '../components/ParticleCanvas';
import { SectionLabel, Container } from '../components/UI';
import styles from './Comparison.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend, Filler);

const chartDefaults = {
  responsive: true,
  animation: { duration: 1200, easing: 'easeInOutQuart' },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#0d1821',
      borderColor: '#1e3448',
      borderWidth: 1,
      titleColor: '#e8f4f8',
      bodyColor: '#5a8aa0',
      titleFont: { family: 'Space Mono, monospace', size: 11 },
      bodyFont: { family: 'Space Mono, monospace', size: 10 },
    },
  },
  scales: {
    x: {
      ticks: { color: '#5a8aa0', font: { family: 'Space Mono, monospace', size: 9 } },
      grid: { color: 'rgba(30,52,72,0.55)' },
    },
    y: {
      ticks: { color: '#5a8aa0', font: { family: 'Space Mono, monospace', size: 9 } },
      grid: { color: 'rgba(30,52,72,0.55)' },
    },
  },
};

// Generate complexity curve data
function genCurve(fn, ns) {
  return ns.map(fn);
}
const ns = [10, 50, 100, 200, 400, 600, 800, 1000];

const rows = [
  { method: 'Brute Force',          complexity: 'O(n!)',    speed: 'Very Slow', quality: 'Optimal',      color: '#e74c3c', speedClass: 'slow', qualityClass: 'best' },
  { method: 'Linear Search',        complexity: 'O(n)',     speed: 'Slow',      quality: 'Good',         color: '#ff6b35', speedClass: 'slow', qualityClass: 'good' },
  { method: 'Genetic Algorithm',    complexity: 'O(g·n·f)', speed: 'Moderate',  quality: 'Near-Optimal', color: '#00e5ff', speedClass: 'mid',  qualityClass: 'good' },
  { method: 'Simulated Annealing',  complexity: 'O(n·T)',   speed: 'Fast',      quality: 'Near-Optimal', color: '#b97fff', speedClass: 'fast', qualityClass: 'good' },
  { method: 'Quantum Tunnelling',   complexity: 'O(log n)', speed: 'Very Fast', quality: 'Near-Optimal', color: '#7fff6b', speedClass: 'best', qualityClass: 'good' },
];

export default function Comparison() {
  const barData = {
    labels: rows.map((r) => r.method.replace(' ', '\n')),
    datasets: [{
      label: 'Relative Time (n=500)',
      data: [100, 62, 26, 16, 4],
      backgroundColor: rows.map((r) => r.color + 'bb'),
      borderColor: rows.map((r) => r.color),
      borderWidth: 1.5,
      borderRadius: 5,
    }],
  };

  const lineData = {
    labels: ns,
    datasets: [
      {
        label: 'Linear O(n)',
        data: genCurve((n) => n, ns),
        borderColor: '#ff6b35',
        backgroundColor: 'rgba(255,107,53,0.08)',
        tension: 0.3, fill: false, pointRadius: 3,
      },
      {
        label: 'Genetic O(√n·f)',
        data: genCurve((n) => Math.sqrt(n) * 12, ns),
        borderColor: '#00e5ff',
        backgroundColor: 'rgba(0,229,255,0.08)',
        tension: 0.3, fill: false, pointRadius: 3,
      },
      {
        label: 'Quantum O(log n)',
        data: genCurve((n) => Math.log2(n + 1) * 7, ns),
        borderColor: '#7fff6b',
        backgroundColor: 'rgba(127,255,107,0.08)',
        tension: 0.3, fill: false, pointRadius: 3,
      },
    ],
  };

  const lineOptions = {
    ...chartDefaults,
    plugins: {
      ...chartDefaults.plugins,
      legend: {
        display: true,
        labels: {
          color: '#5a8aa0',
          font: { family: 'Space Mono, monospace', size: 9 },
          boxWidth: 12,
          padding: 16,
        },
      },
    },
  };

  return (
    <>
      <ParticleCanvas />
      <div className={styles.page}>
        <Container>
          <section className={styles.header}>
            <SectionLabel>benchmark comparison</SectionLabel>
            <h2>Algorithm performance breakdown</h2>
            <p className={styles.subtitle}>
              Side-by-side analysis of time complexity, solution quality, and practical trade-offs
              across all five approaches — from brute force to quantum-inspired.
            </p>
          </section>

          {/* TABLE */}
          <div className={styles.tableWrap}>
            <div className={styles.tableHeader}>
              <div className={styles.chartLabel}>Comparison Table</div>
            </div>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Method</th>
                  <th>Complexity</th>
                  <th>Speed</th>
                  <th>Quality</th>
                  <th>Use Case</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.method} style={{ '--rc': r.color }}>
                    <td>
                      <span className={styles.dot} style={{ background: r.color }} />
                      {r.method}
                    </td>
                    <td><code className={styles.code}>{r.complexity}</code></td>
                    <td><span className={styles[r.speedClass]}>{r.speed}</span></td>
                    <td><span className={styles[r.qualityClass]}>{r.quality}</span></td>
                    <td className={styles.useCase}>
                      {r.method === 'Brute Force' && 'Tiny problem spaces only'}
                      {r.method === 'Linear Search' && 'Unsorted data lookup'}
                      {r.method === 'Genetic Algorithm' && 'Scheduling, routing'}
                      {r.method === 'Simulated Annealing' && 'Circuit design, folding'}
                      {r.method === 'Quantum Tunnelling' && 'Large-scale global opt.'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CHARTS */}
          <div className={styles.charts}>
            <div className={styles.chartCard}>
              <div className={styles.chartLabel}>Relative Execution Time (n = 500, lower = faster)</div>
              <Bar data={barData} options={chartDefaults} />
            </div>
            <div className={styles.chartCard}>
              <div className={styles.chartLabel}>Complexity Scaling as n grows</div>
              <Line data={lineData} options={lineOptions} />
            </div>
          </div>

          {/* KEY INSIGHT */}
          <div className={styles.insight}>
            <div className={styles.insightIcon}>⚡</div>
            <div>
              <h3>Key Insight</h3>
              <p>
                At n = 1000, quantum-inspired approaches complete in approximately <strong style={{ color: 'var(--accent3)' }}>70 ms</strong>,
                while a linear scan takes <strong style={{ color: 'var(--accent2)' }}>9,000 ms</strong> —
                a <strong style={{ color: 'var(--accent)' }}>~128× speedup</strong>.
                This gap widens exponentially as problem size grows, making quantum-inspired methods
                critical for real-world large-scale optimization.
              </p>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
