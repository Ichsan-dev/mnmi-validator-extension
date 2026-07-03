// =========================
// Application State
// =========================
const state = {
  running: false,
  paused: false,
  processed: 0,
  total: 20,
  failed: 0,
  timer: null,
};
const elements = {};
function cacheElements() {
  elements.status = document.getElementById("panel-status");
  elements.button = document.getElementById("start-btn");
  elements.progressFill = document.getElementById("progress-fill");
  elements.progressText = document.getElementById("progress-text");
}
function createPanel() {
  const panel = document.createElement("div");

  panel.id = "valid-all-panel";

  panel.innerHTML = `
       <div class="panel-header">
            <div class="panel-title">
                🚀 MNMI Validator
            </div>
            <div class="panel-subtitle">
                Automation Validation
            </div>
         </div>

         <div id="panel-status" class="panel-status">
            🟢 Ready
         </div>

         <div class="progress-section">
         <div class="progress-title">
               Progress
         </div>

         <div class="progress-bar">
            <div id="progress-fill"></div>
         </div>
         <div id="progress-text">
               0 / 20
         </div>
         </div>

         <button id="start-btn">
            Start Validation
         </button>   
    `;

  document.body.appendChild(panel);
}

function bindEvents() {
  elements.button.addEventListener("click", toggleAutomation);
}

function toggleAutomation() {
  state.running = !state.running;

  if (state.running) {
    startSimulation();
  } else {
    stopSimulation();
  }

  renderUI();
}

function renderUI() {
  if (state.running) {
    elements.status.textContent = "🔵 Running";

    elements.button.textContent = "Stop Validation";
  } else {
    elements.status.textContent = "🟢 Ready";

    elements.button.textContent = "Start Validation";
  }
  renderProgress();
}
function renderProgress() {
  const percent = (state.processed / state.total) * 100;

  elements.progressFill.style.width = percent + "%";

  elements.progressText.textContent = `${state.processed} / ${state.total}`;
}

function startSimulation() {
  if (state.timer) return;
  state.processed = 0;

  state.timer = setInterval(() => {
    state.processed++;

    renderUI();

    if (state.processed >= state.total) {
      clearInterval(state.timer);
      state.timer = null;
      state.running = false;

      renderUI();
    }
  }, 500);
}
function stopSimulation() {
  clearInterval(state.timer);

  state.timer = null;
}

// =========================
// Initialize
// =========================
function init() {
  createPanel();
  cacheElements();
  bindEvents();
  renderUI();
  renderProgress();
}

init();
