# ⚡ QuantumOpt — Quantum-Inspired Optimization Platform

A professional React web application that visualizes and compares quantum-inspired optimization algorithms. Built for CSE students and researchers.

---

## 🚀 Quick Start (VS Code)

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- [VS Code](https://code.visualstudio.com/)

### Steps

```bash
# 1. Open this folder in VS Code
#    File → Open Folder → select "quantum-optimizer"

# 2. Open the terminal in VS Code
#    Terminal → New Terminal  (or press Ctrl + `)

# 3. Install dependencies
npm install

# 4. Start the development server
npm start
```

The app will open automatically at **http://localhost:3000**

---

## 📁 Project Structure

```
quantum-optimizer/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── Navbar.js           # Navigation bar with routing
│   │   ├── Navbar.module.css
│   │   ├── ParticleCanvas.js   # Animated background particles
│   │   ├── AlgoCanvas.js       # Reusable algorithm animation canvas
│   │   ├── AlgoCanvas.module.css
│   │   └── UI.js               # Shared UI components (Card, Badge, etc.)
│   ├── pages/
│   │   ├── Home.js             # Landing page with hero + stats
│   │   ├── Home.module.css
│   │   ├── Algorithms.js       # Algorithm explanations + live animations
│   │   ├── Algorithms.module.css
│   │   ├── Comparison.js       # Performance comparison + charts
│   │   ├── Comparison.module.css
│   │   ├── Demo.js             # Interactive simulation demo
│   │   └── Demo.module.css
│   ├── utils/
│   │   └── algorithms.js       # All algorithm logic and simulation math
│   ├── styles/
│   │   └── global.css          # Global styles and CSS variables
│   ├── App.js                  # Root app with React Router
│   └── index.js                # Entry point
└── package.json
```

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero section, stats, "Why Quantum-Inspired?" explainer |
| Algorithms | `/algorithms` | GA, Simulated Annealing, Quantum Tunnelling — with live canvas animations |
| Comparison | `/comparison` | Performance table + Chart.js bar + line charts |
| Demo | `/demo` | Fully interactive simulation with terminal log, result bars, chart |

---

## 🧠 Algorithms Implemented

### 1. Genetic Algorithm — `O(g · n · f)`
- Population-based evolution
- Selection, crossover, mutation
- Canvas animation: evolving fitness bars

### 2. Simulated Annealing — `O(n · T)`
- Thermodynamic cooling schedule
- Probabilistic acceptance: `e^(-ΔE / T)`
- Canvas animation: walker on energy landscape with cooling bar

### 3. Quantum Tunnelling Search — `O(log n)`
- Quantum-inspired walkers with wavefunction amplitude
- Probabilistic tunnelling through energy barriers
- Canvas animation: wavefunction ripples collapsing to global minimum

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `react` / `react-dom` | UI framework |
| `react-router-dom` | Page routing |
| `chart.js` + `react-chartjs-2` | Bar and line charts |
| `framer-motion` | (available for additional animations) |

---

## 🎓 Presentation Tips

During your presentation, say:

> "This project demonstrates how quantum-inspired algorithms dramatically reduce time complexity — from O(n) or O(n!) down to O(log n) — by borrowing principles from quantum mechanics: superposition for parallel state exploration, and quantum tunnelling to escape local optima. All simulations run live in the browser with no backend required."

### Demo Flow
1. Start on **Home** — show the live hero canvas (classical vs quantum walker)
2. Go to **Algorithms** — click "Animate" for each algorithm
3. Go to **Comparison** — point out the scaling chart
4. Go to **Demo** — set n=1000, complexity=8, run all 4 algorithms, show the speedup

---

## 🌐 Deploy to Netlify (Free)

```bash
npm run build
# Drag the "build/" folder to https://app.netlify.com/drop
```

---

## 👨‍💻 Author

Built as a CSE academic project demonstrating quantum-inspired optimization.
