import React, { useState, useRef, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,
} from 'chart.js';
import ParticleCanvas from '../components/ParticleCanvas';
import { SectionLabel, Container } from '../components/UI';
import { algorithms, problemTypes } from '../utils/algorithms';
import styles from './Demo.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const algoKeys = ['linear', 'ga', 'sa', 'qt'];

function LogTerminal({ lines }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [lines]);

  return (
    <div className={styles.terminal} ref={ref}>
      <div className={styles.terminalBar}>
        <span className={styles.dot1} /><span className={styles.dot2} /><span className={styles.dot3} />
        <span className={styles.termTitle}>simulation.log</span>
      </div>
      <div className={styles.termBody}>
        {lines.length === 0 && (
          <span className={styles.termMuted}>Awaiting simulation run...<span className={styles.cursor}>█</span></span>
        )}
        {lines.map((line, i) => (
          <div
            key={i}
            className={`${styles.logLine} ${line.type === 'success' ? styles.logSuccess : line.type === 'accent' ? styles.logAccent : ''}`}
          >
            <span className={styles.logTs}>[{line.ts}]</span> {line.text}
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultBar({ label, value, max, color, ms }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth((value / max) * 100), 80);
    return () => clearTimeout(t);
  }, [value, max]);

  return (
    <div className={styles.resultRow}>
      <div className={styles.resultMeta}>
        <span className={styles.resultLabel}>{label}</span>
        <span className={styles.resultVal} style={{ color }}>{ms.toFixed(1)} ms</span>
      </div>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{ width: `${width}%`, background: color }}
        />
      </div>
    </div>
  );
}

export default function Demo() {
  const [n, setN] = useState(200);
  const [complexity, setComplexity] = useState(5);
  const [problemKey, setProblemKey] = useState('task');
  const [selectedAlgos, setSelectedAlgos] = useState(['linear', 'ga', 'qt']);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [logs, setLogs] = useState([]);
  const logRef = useRef([]);

  const addLog = (text, type = 'normal') => {
    const ts = new Date().toLocaleTimeString('en-US', { hour12: false });
    const line = { text, type, ts };
    logRef.current = [...logRef.current, line];
    setLogs([...logRef.current]);
  };

  const toggleAlgo = (key) => {
    setSelectedAlgos((prev) =>
      prev.includes(key)
        ? prev.length > 1 ? prev.filter((k) => k !== key) : prev
        : [...prev, key]
    );
  };

  const runSimulation = async () => {
    if (running) return;
    setRunning(true);
    setResults(null);
    logRef.current = [];
    setLogs([]);

    const problem = problemTypes[problemKey];
    addLog(`Initializing "${problem.label}" problem`, 'accent');
    addLog(`Parameters: n=${n} ${problem.unit}, complexity=${complexity}`);
    await delay(300);

    addLog(`Selected algorithms: ${selectedAlgos.map((k) => algorithms[k].label).join(', ')}`);
    await delay(250);

    const computed = {};
    for (const key of selectedAlgos) {
      const algo = algorithms[key];
      addLog(`Running ${algo.label}...`);
      await delay(200 + Math.random() * 300);
      const ms = algo.fn(n, complexity);
      computed[key] = ms;
      addLog(`  → ${algo.label} completed in ${ms.toFixed(1)} ms`, 'success');
    }

    await delay(200);
    const fastest = Object.entries(computed).reduce((a, b) => (a[1] < b[1] ? a : b));
    const slowest = Object.entries(computed).reduce((a, b) => (a[1] > b[1] ? a : b));
    const speedup = (slowest[1] / fastest[1]).toFixed(1);

    addLog(`Best: ${algorithms[fastest[0]].label} (${fastest[1].toFixed(1)} ms)`, 'accent');
    addLog(`Speedup over slowest: ${speedup}×`, 'success');
    addLog(`Simulation complete ✓`, 'success');

    setResults({ computed, speedup, fastest: fastest[0], slowest: slowest[0] });
    setRunning(false);
  };

  const maxTime = results
    ? Math.max(...Object.values(results.computed))
    : 1;

  const chartData = results
    ? {
        labels: selectedAlgos.map((k) => algorithms[k].label),
        datasets: [{
          label: 'Execution Time (ms)',
          data: selectedAlgos.map((k) => results.computed[k]),
          backgroundColor: selectedAlgos.map((k) => algorithms[k].color + 'bb'),
          borderColor: selectedAlgos.map((k) => algorithms[k].color),
          borderWidth: 1.5,
          borderRadius: 5,
        }],
      }
    : null;

  const chartOptions = {
    responsive: true,
    animation: { duration: 1000 },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0d1821',
        borderColor: '#1e3448',
        borderWidth: 1,
        titleColor: '#e8f4f8',
        bodyColor: '#5a8aa0',
        titleFont: { family: 'Space Mono, monospace', size: 10 },
        bodyFont: { family: 'Space Mono, monospace', size: 10 },
        callbacks: { label: (ctx) => ` ${ctx.raw.toFixed(1)} ms` },
      },
    },
    scales: {
      x: {
        ticks: { color: '#5a8aa0', font: { family: 'Space Mono, monospace', size: 9 } },
        grid: { color: 'rgba(30,52,72,0.5)' },
      },
      y: {
        ticks: { color: '#5a8aa0', font: { family: 'Space Mono, monospace', size: 9 } },
        grid: { color: 'rgba(30,52,72,0.5)' },
      },
    },
  };

  return (
    <>
      <ParticleCanvas />
      <div className={styles.page}>
        <Container>
          <section className={styles.header}>
            <SectionLabel>interactive demo</SectionLabel>
            <h2>Run your own simulation</h2>
            <p className={styles.subtitle}>
              Configure the problem, pick your algorithms, and watch them compete in real time.
            </p>
          </section>

          <div className={styles.layout}>
            {/* CONFIG PANEL */}
            <div className={styles.configPanel}>
              <div className={styles.panelTitle}>⚙ Configuration</div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Problem Type</label>
                <select
                  className={styles.select}
                  value={problemKey}
                  onChange={(e) => setProblemKey(e.target.value)}
                >
                  {Object.entries(problemTypes).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Problem Size (n)
                  <span className={styles.sliderVal} style={{ color: 'var(--accent)' }}>{n}</span>
                </label>
                <input
                  type="range" min="10" max="1000" value={n}
                  onChange={(e) => setN(Number(e.target.value))}
                  className={styles.slider}
                />
                <div className={styles.sliderTicks}>
                  <span>10</span><span>500</span><span>1000</span>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Complexity Factor
                  <span className={styles.sliderVal} style={{ color: 'var(--accent2)' }}>{complexity}</span>
                </label>
                <input
                  type="range" min="1" max="10" value={complexity}
                  onChange={(e) => setComplexity(Number(e.target.value))}
                  className={styles.slider}
                />
                <div className={styles.sliderTicks}>
                  <span>1 (easy)</span><span>10 (hard)</span>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Algorithms to Compare</label>
                <div className={styles.algoToggles}>
                  {algoKeys.map((key) => {
                    const algo = algorithms[key];
                    const active = selectedAlgos.includes(key);
                    return (
                      <button
                        key={key}
                        className={`${styles.algoToggle} ${active ? styles.algoToggleActive : ''}`}
                        style={{ '--c': algo.color }}
                        onClick={() => toggleAlgo(key)}
                      >
                        <span className={styles.toggleDot} style={{ background: active ? algo.color : 'var(--border2)' }} />
                        {algo.label}
                        <code className={styles.toggleComplexity}>{algo.complexity}</code>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                className={styles.runBtn}
                onClick={runSimulation}
                disabled={running}
              >
                {running ? (
                  <><span className={styles.spinner} /> Running Simulation...</>
                ) : (
                  '▶  Run Simulation'
                )}
              </button>

              {/* Problem info */}
              <div className={styles.problemInfo}>
                <div className={styles.problemInfoTitle}>
                  {problemTypes[problemKey].label}
                </div>
                <div className={styles.problemInfoDesc}>
                  {problemKey === 'task' && 'Assign tasks to processors minimizing total completion time.'}
                  {problemKey === 'route' && 'Find the shortest route visiting all cities exactly once (TSP).'}
                  {problemKey === 'knapsack' && 'Maximize value of items packed within a weight limit.'}
                  {problemKey === 'sort' && 'Search and sort n elements using each algorithm approach.'}
                </div>
              </div>
            </div>

            {/* RESULTS PANEL */}
            <div className={styles.resultsPanel}>
              <LogTerminal lines={logs} />

              {results && (
                <div className={styles.resultsArea}>
                  <div className={styles.speedupBanner}>
                    <div>
                      <div className={styles.speedupNum}>{results.speedup}×</div>
                      <div className={styles.speedupLabel}>Speedup Achieved</div>
                    </div>
                    <div className={styles.speedupDetail}>
                      <div>
                        <span className={styles.speedupTag} style={{ color: 'var(--accent3)' }}>FASTEST</span>
                        <span>{algorithms[results.fastest].label}</span>
                      </div>
                      <div>
                        <span className={styles.speedupTag} style={{ color: 'var(--accent2)' }}>SLOWEST</span>
                        <span>{algorithms[results.slowest].label}</span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.barsSection}>
                    <div className={styles.sectionMiniLabel}>Execution Time (ms)</div>
                    {selectedAlgos.map((key) => (
                      <ResultBar
                        key={key}
                        label={algorithms[key].label}
                        value={results.computed[key]}
                        max={maxTime}
                        color={algorithms[key].color}
                        ms={results.computed[key]}
                      />
                    ))}
                  </div>

                  {chartData && (
                    <div className={styles.chartBox}>
                      <div className={styles.sectionMiniLabel}>Bar Chart Comparison</div>
                      <Bar data={chartData} options={chartOptions} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}

function delay(ms) {
  return new Promise((res) => setTimeout(res, ms));
}
