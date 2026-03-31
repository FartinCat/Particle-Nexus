import { SimConfig } from "./simulation.js";

export interface UIState {
  config: SimConfig;
  onRandomise: () => void;
  onReset: () => void;
  particleCount: number;
  setParticleCount: (n: number) => void;
}

export function buildUI(state: UIState) {
  const panel = document.getElementById("panel")!;

  function slider(
    label: string,
    min: number,
    max: number,
    step: number,
    getValue: () => number,
    setValue: (v: number) => void
  ) {
    const wrap = document.createElement("div");
    wrap.className = "control";

    const top = document.createElement("div");
    top.className = "control-row";

    const lbl = document.createElement("span");
    lbl.className = "control-label";
    lbl.textContent = label;

    const val = document.createElement("span");
    val.className = "control-value";
    val.textContent = getValue().toFixed(2);

    const input = document.createElement("input");
    input.type = "range";
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(getValue());

    input.addEventListener("input", () => {
      const n = parseFloat(input.value);
      setValue(n);
      val.textContent = n.toFixed(2);
    });

    top.appendChild(lbl);
    top.appendChild(val);
    wrap.appendChild(top);
    wrap.appendChild(input);
    panel.appendChild(wrap);
  }

  slider("Repulsion Strength", 0, 5, 0.05,
    () => state.config.repulsionStrength,
    v => { state.config.repulsionStrength = v; });

  slider("Attraction Strength", 0, 2, 0.01,
    () => state.config.attractionStrength,
    v => { state.config.attractionStrength = v; });

  slider("Repulsion Radius", 10, 120, 1,
    () => state.config.repulsionRadius,
    v => { state.config.repulsionRadius = v; });

  slider("Friction", 0.8, 1.0, 0.001,
    () => state.config.friction,
    v => { state.config.friction = v; });

  slider("Max Speed", 0.5, 10, 0.1,
    () => state.config.maxSpeed,
    v => { state.config.maxSpeed = v; });

  slider("Particle Count", 50, 400, 10,
    () => state.particleCount,
    v => { state.setParticleCount(v); });

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";

  const btnRandomise = document.createElement("button");
  btnRandomise.textContent = "New Rules";
  btnRandomise.addEventListener("click", state.onRandomise);

  const btnReset = document.createElement("button");
  btnReset.textContent = "Reset";
  btnReset.addEventListener("click", state.onReset);

  btnRow.appendChild(btnRandomise);
  btnRow.appendChild(btnReset);
  panel.appendChild(btnRow);
}
