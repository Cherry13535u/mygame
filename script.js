// --- CENTRAL ARCHITECTURE MANIFEST ---
const CONFIG = {
  SAVE_KEY: "stellar_forge_enterprise_v3",
  TICK_RATE: 1000 / 30, // 30 FPS Engine
  GRAPH_SAMPLES: 25
};

const DEFAULT_STATE = {
  matter: 0,
  totalMatterLife: 0,
  shards: 0,
  lastTimestamp: Date.now(),
  nodes: {
    electron: { name: "Electron Weaver", qty: 0, cost: 10, scale: 1.14, mps: 0.1 },
    plasma: { name: "Plasma Injector", qty: 0, cost: 120, scale: 1.16, mps: 2.5 },
    warp: { name: "Warp Core Stabiliser", qty: 0, cost: 1800, scale: 1.18, mps: 45.0 }
  },
  matrix: {
    efficiency: { name: "Overcharge", cost: 50, bought: false, desc: "Manual collection is 5x stronger.", trigger: (s) => {} },
    darkMatter: { name: "Dark Infusion", cost: 1000, bought: false, desc: "All Electron Weavers run 4x faster.", trigger: (s) => { s.nodes.electron.mps *= 4; } }
  }
};

let state = JSON.parse(JSON.stringify(DEFAULT_STATE));
let historicalVelocity = Array(CONFIG.GRAPH_SAMPLES).fill(0);

// --- ENTERPRISE ENGINE MATHEMATICAL NOTATION ---
function parseNum(val) {
  if (val === null || isNaN(val)) return "0";
  if (val < 1000) return val.toFixed(1).replace(/\.0$/, '');
  const baseStandard = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc", "Ud", "Dd", "Td"];
  const exponent = Math.floor(Math.log10(val) / 3);
  
  if (exponent < baseStandard.length) {
    return (val / Math.pow(10, exponent * 3)).toFixed(2) + " " + baseStandard[exponent];
  }
  // Hard scientific fallback layout routine for extremely high values
  return val.toExponential(2).replace("e+", "e");
}

// --- ACTIVE NAVIGATION ROUTER ---
function routeTab(targetId) {
  document.querySelectorAll('.tab-pane').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.m-tab').forEach(el => el.classList.remove('active'));
  document.getElementById(`${targetId}-panel`).classList.add('active');
  event.currentTarget.classList.add('active');
}

// --- GRAPHIC ENGINE AND RENDER INTERFACE ---
function bootstrapEngine() {
  const rootNodes = document.getElementById("nodes-root");
  rootNodes.innerHTML = "";
  Object.keys(state.nodes).forEach(id => {
    let n = state.nodes[id];
    rootNodes.innerHTML += `
      <div class="node-card" onclick="purchaseNode('${id}')">
        <div><strong>${n.name}</strong><br><small id="node-qty-${id}">Level 0</small></div>
        <div class="cost-label" id="node-cost-${id}">${parseNum(n.cost)}</div>
      </div>`;
  });

  const rootMatrix = document.getElementById("matrix-root");
  rootMatrix.innerHTML = "";
  Object.keys(state.matrix).forEach(id => {
    let m = state.matrix[id];
    rootMatrix.innerHTML += `
      <div class="matrix-tile" id="mx-tile-${id}" onclick="purchaseMatrix('${id}')">
        <div><strong>${m.name}</strong><p style="margin:4px 0; color:#718096;">${m.desc}</p></div>
        <div style="color:#ecc94b; font-weight:bold; text-align:right;">${parseNum(m.cost)}</div>
      </div>`;
  });

  // Mount Unified Interactive Click-Zone Event Handlers
  document.getElementById("click-zone").addEventListener("click", (e) => {
    let power = 1 * (state.matrix.efficiency.bought ? 5 : 1);
    let boost = 1 + (state.shards * 0.05); // Global 5% per premium token asset held
    let currentGain = power * boost;
    
    state.matter += currentGain;
    state.totalMatterLife += currentGain;
    spawnVisualParticle(e, `+${parseNum(currentGain)}`);
    syncViewElements();
  });

  loadPersistentProfile();
  executeBackgroundLoop();
}

// --- DATA ACCESS OPERATIONS LAYER ---
function purchaseNode(id) {
  let n = state.nodes[id];
  if (state.matter >= n.cost) {
    state.matter -= n.cost;
    n.qty++;
    n.cost = Math.ceil(n.cost * n.scale);
    syncViewElements();
  }
}

function purchaseMatrix(id) {
  let m = state.matrix[id];
  if (state.matter >= m.cost && !m.bought) {
    state.matter -= m.cost;
    m.bought = true;
    m.trigger(state);
    document.getElementById(`mx-tile-${id}`).classList.add('purchased');
    syncViewElements();
  }
}

function computeGlobalMPS() {
  let baseMps = Object.values(state.nodes).reduce((sum, n) => sum + (n.qty * n.mps), 0);
  let premiumModifier = 1 + (state.shards * 0.05);
  return baseMps * premiumModifier;
}

function computePendingShards() {
  if (state.totalMatterLife < 10000) return 0;
  return Math.floor(Math.sqrt(state.totalMatterLife / 10000)) - state.shards;
}

// --- SINGULARITY PRESTIGE PIPELINE ENGINE ---
function executeSingularity() {
  let output = computePendingShards();
  if (output < 1) {
    alert("The core structural field is stable. Accumulate more lifetime matter tokens to destabilise (minimum target metric thresholds start past 10K raw life output).");
    return;
  }

  if (confirm(`Authorize Singular Event? This operations matrix wipes current Node arrays to harvest +${output} Premium Quantum Shards.`)) {
    let netShards = state.shards + output;
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    state.shards = netShards;
    state.totalMatterLife = (netShards * netShards) * 10000; // Calibrate baseline math metrics safely
    
    document.querySelectorAll('.matrix-tile').forEach(el => el.classList.remove('purchased'));
    savePersistentProfile();
    syncViewElements();
    routeTab('nodes');
  }
}

// --- PARTICLE EMISSION DOM LAYER COMPONENT ---
function spawnVisualParticle(event, outputStr) {
  const host = document.getElementById("click-zone");
  const bounding = host.getBoundingClientRect();
  
  const particle = document.createElement("div");
  particle.className = "floating-particle";
  particle.innerText = outputStr;
  
  // Isolate mouse location geometry vectors
  particle.style.left = `${event.clientX - bounding.left}px`;
  particle.style.top = `${event.clientY - bounding.top}px`;
  
  host.appendChild(particle);
  setTimeout(() => particle.remove(), 800);
}

// --- DYNAMIC GRAPH METRICS LAYER ---
function cyclePerformanceChart(currentSps) {
  historicalVelocity.push(currentSps);
  historicalVelocity.shift();
  
  const graphRoot = document.getElementById("graph-bar-container");
  graphRoot.innerHTML = "";
  
  let peakVal = Math.max(...historicalVelocity, 1);
  historicalVelocity.forEach(v => {
    let scaleHeight = (v / peakVal) * 100;
    const bar = document.createElement("div");
    bar.className = "graph-bar";
    bar.style.height = `${Math.max(scaleHeight, 4)}%`;
    graphRoot.appendChild(bar);
  });
}

// --- METRICS DISPATCH SYNC LAYER ---
function syncViewElements() {
  document.getElementById("matter").innerText = parseNum(state.matter);
  let globalMps = computeGlobalMPS();
  document.getElementById("mps").innerText = parseNum(globalMps);
  document.getElementById("global-mult").innerText = (1 + (state.shards * 0.05)).toFixed(2);

  Object.keys(state.nodes).forEach(id => {
    let n = state.nodes[id];
    document.getElementById(`node-qty-${id}`).innerText = `Level ${n.qty} (+${parseNum(n.qty * n.mps)}/s)`;
    document.getElementById(`node-cost-${id}`).innerText = parseNum(n.cost);
  });

  document.getElementById("pending-shards").innerText = computePendingShards();
}

// --- CORE DISPATCH TIMER PROCESS ---
function executeBackgroundLoop() {
  let rightNow = Date.now();
  let calculatedDelta = (rightNow - state.lastTimestamp) / 1000;
  state.lastTimestamp = rightNow;

  if (calculatedDelta > 0 && calculatedDelta < 604800) {
    let pipelineFlow = computeGlobalMPS() * calculatedDelta;
    state.matter += pipelineFlow;
    state.totalMatterLife += pipelineFlow;
    syncViewElements();
  }
  
  requestAnimationFrame(executeBackgroundLoop);
}

// --- ACTIVE TIME GRAPH COMPILER PIPELINE ---
setInterval(() => {
  cyclePerformanceChart(computeGlobalMPS());
}, 200);

// --- AUTOMATIC FILE STORAGE LOOPS ---
setInterval(savePersistentProfile, 10000);

function savePersistentProfile() {
  localStorage.setItem(CONFIG.SAVE_KEY, JSON.stringify(state));
}

function loadPersistentProfile() {
  let localRaw = localStorage.getItem(CONFIG.SAVE_KEY);
  if (localRaw) {
    let parsedData = JSON.parse(localRaw);
    
    // Core engine parameter safe mapping arrays validation loop
    state.matter = parsedData.matter || 0;
    state.totalMatterLife = parsedData.totalMatterLife || 0;
    state.shards = parsedData.shards || 0;
    
    Object.keys(parsedData.nodes).forEach(id => {
      if (state.nodes[id]) {
        state.nodes[id].qty = parsedData.nodes[id].qty;
        state.nodes[id].cost = parsedData.nodes[id].cost;
      }
    });

    Object.keys(parsedData.matrix).forEach(id => {
      if (state.matrix[id] && parsedData.matrix[id].bought) {
        state.matrix[id].bought = true;
        state.matrix[id].trigger(state);
        document.getElementById(`mx-tile-${id}`).classList.add('purchased');
      }
    });

    // Offline Calculations Processor Validation Layer
    let structuralDelta = (Date.now() - parsedData.lastTimestamp) / 1000;
    if (structuralDelta > 30) {
      let offlinePassiveYield = computeGlobalMPS() * structuralDelta;
      state.matter += offlinePassiveYield;
      state.totalMatterLife += offlinePassiveYield;
      
      // Delay alert system slightly until rendering initialization routines terminate smoothly
      setTimeout(() => {
        alert(`OFFLINE MATRIX COLD-START:\n\nYour production fleet generated +${parseNum(offlinePassiveYield)} Matter fields across the last ${structuralDelta.toFixed(0)} seconds of network suspension.`);
      }, 500);
    }
  }
  state.lastTimestamp = Date.now();
  syncViewElements();
}

// Start processing pipelines
bootstrapEngine();