# ⬡ Structural Engineering Showcase

> **"The people who make sure nothing falls down — and everything stands beautifully."**

[![Live Site](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-3b82f6?style=flat-square&logo=github)](https://StructuredSpace.github.io/struct-eng-showcase)
[![Binder](https://img.shields.io/badge/Notebooks-Binder-f59e0b?style=flat-square&logo=jupyter)](https://mybinder.org/v2/gh/StructuredSpace/struct-eng-showcase/HEAD?urlpath=notebooks/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](https://github.com/StructuredSpace/struct-eng-showcase/issues)

An interactive, open-source showcase of what structural engineers do — from the fundamentals of beams and trusses to cutting-edge phononic metamaterials research. Built with pure HTML/CSS/JS and Jupyter notebooks. No frameworks, no build tools, no barriers.

---

## Why structural engineering matters

Every structure humans rely on — bridges, buildings, dams, stadiums — has a structural system designed by a structural engineer. The Eiffel Tower has stood for 130 years. The Burj Khalifa doesn't sway in the wind. The concert hall you sit in doesn't collapse under the weight of the roof above you.

When structural engineers get it right, nobody notices. When someone gets it wrong, people die.

This showcase exists to make that invisible work visible.

---

## Contents

| Chapter | Topic | What's interactive |
|---|---|---|
| [01 — What We Do](pages/01-what-we-do.html) | The discipline, famous structures, human stakes | — |
| [02 — Loads & Forces](pages/02-loads-and-forces.html) | Dead, live, wind, seismic loads | Animated load diagrams |
| [03 — Beams & Trusses](pages/03-beams-and-trusses.html) | Core structural elements | Beam calculator + truss analyzer |
| [04 — Materials](pages/04-materials.html) | Steel, concrete, timber, CFRP | Properties comparison table |
| [05 — FEM & Computation](pages/05-fem-and-computation.html) | How modern SE works | Natural frequency calculator + animation |
| [06 — The Frontier: Metamaterials](pages/06-frontier-metamaterials.html) | Phononic crystals & bandgaps | Live dispersion diagram with sliders |

### Notebooks — launch on Binder (no install needed)

| Notebook | Topics covered |
|---|---|
| [01 — Beam Deflection](notebooks/01_beam_deflection.ipynb) | Euler-Bernoulli theory, deflection formulas, BMD plots, L/δ serviceability check |
| [02 — Truss Analysis](notebooks/02_truss_analysis.ipynb) | Direct stiffness method from scratch, force visualisation, parameter studies |
| [03 — Natural Frequencies](notebooks/03_natural_frequencies.ipynb) | SDOF and 2DOF modal analysis with SciPy, mode shape animation, stiffness sweep |
| [04 — Phononic Bandgap](notebooks/04_phononic_bandgap.ipynb) | Diatomic chain dispersion, bandgap edges, mass ratio study, research context |

---

## Run locally

```bash
git clone https://github.com/StructuredSpace/struct-eng-showcase.git
cd struct-eng-showcase

# Open in any browser — no server needed for basic browsing
start index.html

# Or serve properly (enables ES6 module imports)
python -m http.server 8000
# then open http://localhost:8000
```

For notebooks:
```bash
pip install -r notebooks/requirements.txt
jupyter notebook notebooks/
```

---

## Adding a calculator

Each calculator follows a consistent pattern — easy to fork and extend:

1. **Add a pure-function module** to `js/calculators/your-calc.js` with named exports
2. **Import and wire up** in the relevant page with `<script type="module">`
3. **Render results** to a `<canvas>` element using the Canvas API

See [`js/calculators/beam.js`](js/calculators/beam.js) as the reference implementation.

---

## Research context

The metamaterials chapter (page 06) and notebook 04 are based on research conducted for a Master's thesis in structural engineering at **TU Dortmund**, focused on phononic metamaterials for vibration and acoustic isolation in structures. Computational models were developed in COMSOL Multiphysics. The diatomic chain model used in the interactive calculator reflects the same bandgap physics studied computationally in the thesis.

---

## Tech stack

- **Frontend:** Vanilla HTML5, CSS custom properties, ES6 modules — no frameworks
- **Calculators:** Canvas API, pure JS math — no external libraries
- **Notebooks:** Python 3, NumPy, SciPy, Matplotlib
- **Hosting:** GitHub Pages (static, free, always-on)
- **Notebooks:** Binder (one-click, no install)

---

## License

MIT — free to use, fork, and extend. If this helped you learn something, a ⭐ on GitHub is appreciated.
