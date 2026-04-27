import React, { useRef, useState, useEffect } from 'react';
import { animateGA, animateSA, animateQT } from '../utils/algorithms';
import styles from './AlgoCanvas.module.css';

const animators = { ga: animateGA, sa: animateSA, qt: animateQT };

export default function AlgoCanvas({ type, accent }) {
  const canvasRef = useRef(null);
  const [running, setRunning] = useState(false);
  const cleanupRef = useRef(null);

  const run = () => {
    if (running) return;
    setRunning(true);
    if (cleanupRef.current) cleanupRef.current();
    const canvas = canvasRef.current;
    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    const ctx = canvas.getContext('2d');
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    cleanupRef.current = animators[type](canvas, () => setRunning(false));
  };

  useEffect(() => {
    return () => { if (cleanupRef.current) cleanupRef.current(); };
  }, []);

  const labels = {
    ga: { idle: '▶  Animate Evolution', running: '⏳  Evolving generations...' },
    sa: { idle: '▶  Animate Cooling',   running: '⏳  Annealing...' },
    qt: { idle: '▶  Animate Tunnelling',running: '⏳  Quantum tunnelling...' },
  };

  return (
    <div className={styles.wrapper}>
      <canvas ref={canvasRef} className={styles.canvas} />
      <button
        className={`${styles.btn} ${running ? styles.running : ''}`}
        style={{ '--accent': accent }}
        onClick={run}
        disabled={running}
      >
        {running ? labels[type].running : labels[type].idle}
      </button>
    </div>
  );
}
