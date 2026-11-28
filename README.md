# Circuit Lens

An interactive circuit learning prototype with four guided examples: a voltage divider, two-node resistive network, RC transient, series RLC response, and fixed NPN BJT and NMOS DC bias circuits.

## Run locally

Install [Node.js 24](https://nodejs.org/) or newer, then run:

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. To verify the numerical models and production build:

```sh
npm test
npm run build
```

## Publish with GitHub Pages

Push this project to a GitHub repository with a `main` branch. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source. The included workflow tests and builds each push, then deploys the site. Its URL appears in the workflow's deployment environment and in Pages settings.

## How it works

`src/engine.ts` contains the example circuits, engineering notation parser, a modified nodal analysis solver for linear DC circuits, and exact RC and RLC formulas. Electrical connections use node IDs, independent of drawing positions. `src/main.tsx` renders the interactive workspace and SVG plots. `src/engine.test.ts` checks numerical results and error handling.

The DC solver supports ideal independent voltage/current sources and resistors. The RC response assumes ideal components and an instantaneous switch to a fixed source or ground. The RLC response assumes an ideal series circuit in sinusoidal steady state, with output across the resistor. These are fixed examples, not a general schematic editor or simulator. Current references are fixed; negative current indicates the opposite physical direction.

This is a prototype: equation links highlight whole equations rather than individual terms; the RLC view does not yet include input/output waveform plots; the switch is described rather than drawn as a moving contact; and branch inspection and voltage overlays are partial.

## Transistor examples

The NPN example uses a constant VBE, fixed forward-active β, and a constant saturation voltage. The enhancement NMOS example uses a long-channel square-law model without channel-length modulation or body effect. Both select a consistent DC operating region. They are educational approximations, not SPICE models or arbitrary transistor-circuit solvers.

## Load lines and response views

The transistor examples show DC and midband AC load lines through the calculated operating point. The optional AC load is coupled through an ideal capacitor: open at DC and a short at the modeled signal frequency. The AC line represents a linear load constraint, not a complete large-signal simulation. RC includes the value at one time constant; RLC includes normalized two-cycle steady-state waveforms.

## Transistor design library

The transistor bench links to five fixed layouts: a BJT fixed-bias circuit, BJT divider bias, BJT input coupling, BJT input/output coupling, and a MOSFET divider-biased coupled stage. The divider is reduced to its Thévenin equivalent and the BJT model includes loading by base current. Capacitors are open for DC. The library reports the DC operating point only; it does not yet simulate capacitor frequency response or provide arbitrary wiring.
