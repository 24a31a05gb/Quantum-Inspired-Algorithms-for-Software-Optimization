import React from 'react';
import ParticleCanvas from '../components/ParticleCanvas';
import AlgoCanvas from '../components/AlgoCanvas';
import { SectionLabel, Container, Badge, Card } from '../components/UI';
import styles from './Algorithms.module.css';

const algos = [
  {
    id: 'ga',
    tag: 'Algorithm 01 · Evolutionary',
    title: 'Genetic Algorithm',
    accent: 'var(--accent)',
    complexity: 'O(g · n · f)',
    complexityNote: 'g=generations, f=fitness eval',
    desc: 'Mimics biological evolution. Maintains a population of candidate solutions and applies selection, crossover, and mutation each generation to breed progressively better offspring.',
    howItWorks: [
      'Initialize random population of solutions',
      'Evaluate fitness of each individual',
      'Select top performers (elitism)',
      'Crossover pairs to create offspring',
      'Apply random mutations',
      'Repeat until convergence',
    ],
    bestFor: ['Scheduling', 'Path planning', 'Neural architecture search'],
    pros: ['Highly parallelizable', 'Works for any encodable problem', 'Resists local optima'],
    cons: ['Slow convergence', 'Many hyperparameters', 'No convergence guarantee'],
  },
  {
    id: 'sa',
    tag: 'Algorithm 02 · Thermodynamic',
    title: 'Simulated Annealing',
    accent: 'var(--accent2)',
    complexity: 'O(n · T)',
    complexityNote: 'T=temperature steps',
    desc: 'Inspired by metallurgical annealing. Accepts worse solutions early (high temp) to escape local minima, then gradually cools to fine-tune towards the global optimum.',
    howItWorks: [
      'Start at a random solution with high temperature',
      'Generate a neighbouring solution',
      'Accept if better; accept worse with prob e^(-ΔE/T)',
      'Gradually reduce temperature (cooling schedule)',
      'Repeat until temperature reaches zero',
    ],
    bestFor: ['Combinatorial optimization', 'Circuit design', 'Protein folding'],
    pros: ['Simple to implement', 'Guaranteed to find optimum given enough time', 'Avoids local minima'],
    cons: ['Cooling schedule is critical', 'Slow for very large problems', 'Non-deterministic'],
  },
  {
    id: 'qt',
    tag: 'Algorithm 03 · Quantum-Inspired',
    title: 'Quantum Tunnelling Search',
    accent: 'var(--accent3)',
    complexity: 'O(log n)',
    complexityNote: 'quantum amplitude estimation',
    desc: 'Simulates quantum tunnelling: solutions can probabilistically "tunnel" through energy barriers rather than climbing over them — escaping local optima that trap classical methods.',
    howItWorks: [
      'Initialize walkers with wavefunction amplitudes',
      'Each walker samples superposition of states',
      'Apply tunnelling operator to pass through barriers',
      'Measure and collapse to best observed state',
      'Amplitude decays over iterations (convergence)',
    ],
    bestFor: ['Database search', 'Cryptography', 'Global optimization'],
    pros: ['Sub-linear scaling O(log n)', 'Excellent global search', 'No quantum hardware needed'],
    cons: ['Complex to tune', 'Approximate results', 'Probabilistic output'],
  },
];

export default function Algorithms() {
  return (
    <>
      <ParticleCanvas />
      <div className={styles.page}>
        <Container>
          <section className={styles.header}>
            <SectionLabel>algorithms</SectionLabel>
            <h2>Three families of optimization</h2>
            <p className={styles.subtitle}>
              From evolutionary biology to thermodynamics to quantum mechanics —
              each algorithm borrows from a different domain of science.
            </p>
          </section>

          <div className={styles.algoList}>
            {algos.map((algo) => (
              <Card key={algo.id} accent={algo.accent} style={{ marginBottom: '2rem' }}>
                <div className={styles.algoHeader}>
                  <div>
                    <div className={styles.algoTag} style={{ color: algo.accent }}>
                      {algo.tag}
                    </div>
                    <h2 style={{ marginBottom: '0.5rem' }}>{algo.title}</h2>
                    <p className={styles.algoDesc}>{algo.desc}</p>
                  </div>
                  <div className={styles.complexityBox}>
                    <div className={styles.complexityNum}>{algo.complexity}</div>
                    <div className={styles.complexityNote}>{algo.complexityNote}</div>
                  </div>
                </div>

                <div className={styles.algoBody}>
                  <div className={styles.algoVizCol}>
                    <div className={styles.vizLabel}>Live Visualization</div>
                    <AlgoCanvas type={algo.id} accent={algo.accent} />
                  </div>
                  <div className={styles.algoInfoCol}>
                    <div className={styles.infoBlock}>
                      <div className={styles.infoLabel}>How It Works</div>
                      <ol className={styles.stepList}>
                        {algo.howItWorks.map((step, i) => (
                          <li key={i}>
                            <span className={styles.stepNum} style={{ color: algo.accent }}>
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className={styles.infoRow}>
                      <div className={styles.infoBlock}>
                        <div className={styles.infoLabel}>Best For</div>
                        <div className={styles.tagList}>
                          {algo.bestFor.map((t) => (
                            <Badge key={t} color={algo.accent}>{t}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className={styles.proscons}>
                      <div>
                        <div className={styles.infoLabel} style={{ color: 'var(--accent3)' }}>Pros</div>
                        <ul className={styles.bulletList}>
                          {algo.pros.map((p) => (
                            <li key={p} style={{ color: 'var(--muted)' }}><span style={{ color: 'var(--accent3)' }}>✓</span> {p}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className={styles.infoLabel} style={{ color: 'var(--accent2)' }}>Cons</div>
                        <ul className={styles.bulletList}>
                          {algo.cons.map((c) => (
                            <li key={c} style={{ color: 'var(--muted)' }}><span style={{ color: 'var(--accent2)' }}>✗</span> {c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
}
