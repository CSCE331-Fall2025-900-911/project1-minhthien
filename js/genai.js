const nInput = document.getElementById('n');
const boardEl = document.getElementById('board');
const solveBtn = document.getElementById('solve');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const clearBtn = document.getElementById('clear');
const autoBtn = document.getElementById('auto');
const stopBtn = document.getElementById('stop');
const speedSel = document.getElementById('speed');
const rndBtn = document.getElementById('random');

const countEl = document.getElementById('count');
const indexEl = document.getElementById('index');
const nShowEl = document.getElementById('nshow');

let solutions = [];
let cur = 0;
let autoTimer = null;

function setN(n){
  boardEl.style.setProperty('--n', n);
  renderBoardEmpty(n);
  nShowEl.textContent = n;
}

function renderBoardEmpty(n){
  boardEl.innerHTML = '';
  for (let r = 0; r < n; r++){
    for (let c = 0; c < n; c++){
      const cell = document.createElement('div');
      cell.className = 'cell' + (r % 2 === 0 ? '' : ' row-odd');
      boardEl.appendChild(cell);
    }
  }
}

function renderSolution(sol){
  const n = sol.length;
  renderBoardEmpty(n);
  const cells = Array.from(boardEl.children);
  for (let r = 0; r < n; r++){
    const c = sol[r];
    const index = r * n + c;
    cells[index].innerHTML = '<span class="queen">♛</span>';
  }
}

// Backtracking generator of all solutions
function solveNQueens(n){
  const res = [];
  const cols = new Array(n).fill(false);
  const diag1 = new Array(2*n - 1).fill(false); // r+c
  const diag2 = new Array(2*n - 1).fill(false); // r-c+n-1
  const pos = new Array(n).fill(-1);

  function backtrack(r){
    if (r === n){ res.push(pos.slice()); return; }
    for (let c = 0; c < n; c++){
      const d1 = r + c;
      const d2 = r - c + (n - 1);
      if (cols[c] || diag1[d1] || diag2[d2]) continue;
      cols[c] = diag1[d1] = diag2[d2] = true;
      pos[r] = c;
      backtrack(r+1);
      cols[c] = diag1[d1] = diag2[d2] = false;
      pos[r] = -1;
    }
  }
  backtrack(0);
  return res;
}

function updateUIAfterSolve(){
  countEl.textContent = solutions.length;
  if (solutions.length){
    cur = 0;
    indexEl.textContent = `1 / ${solutions.length}`;
    renderSolution(solutions[cur]);
    prevBtn.disabled = false;
    nextBtn.disabled = false;
    autoBtn.disabled = false;
    rndBtn.disabled = false;
  } else {
    renderBoardEmpty(+nInput.value);
    indexEl.textContent = '0';
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    autoBtn.disabled = true;
    rndBtn.disabled = true;
  }
}

function next(){
  if (!solutions.length) return;
  cur = (cur + 1) % solutions.length;
  indexEl.textContent = `${cur+1} / ${solutions.length}`;
  renderSolution(solutions[cur]);
}
function prev(){
  if (!solutions.length) return;
  cur = (cur - 1 + solutions.length) % solutions.length;
  indexEl.textContent = `${cur+1} / ${solutions.length}`;
  renderSolution(solutions[cur]);
}

function startAuto(){
  if (!solutions.length || autoTimer) return;
  autoBtn.disabled = true; stopBtn.disabled = false;
  const interval = parseInt(speedSel.value,10) || 700;
  autoTimer = setInterval(next, interval);
}
function stopAuto(){
  if (autoTimer){ clearInterval(autoTimer); autoTimer = null; }
  autoBtn.disabled = false; stopBtn.disabled = true;
}

// Events
solveBtn.addEventListener('click', () => {
  stopAuto();
  const n = Math.max(4, Math.min(16, parseInt(nInput.value, 10) || 8));
  nInput.value = n;
  setN(n);
  // Solve (can be heavy for large N, but fine for <= 14–15; we cap UI at 16)
  solutions = solveNQueens(n);
  updateUIAfterSolve();
});

nextBtn.addEventListener('click', next);
prevBtn.addEventListener('click', prev);
clearBtn.addEventListener('click', () => {
  stopAuto();
  solutions = [];
  countEl.textContent = '0';
  indexEl.textContent = '0';
  prevBtn.disabled = true;
  nextBtn.disabled = true;
  autoBtn.disabled = true;
  rndBtn.disabled = true;
  setN(Math.max(4, Math.min(16, parseInt(nInput.value, 10) || 8)));
});
autoBtn.addEventListener('click', startAuto);
stopBtn.addEventListener('click', stopAuto);
rndBtn.addEventListener('click', () => {
  if (!solutions.length) return;
  cur = Math.floor(Math.random() * solutions.length);
  indexEl.textContent = `${cur+1} / ${solutions.length}`;
  renderSolution(solutions[cur]);
});
speedSel.addEventListener('change', () => {
  if (autoTimer){ stopAuto(); startAuto(); }
});

// Initial render
setN(parseInt(nInput.value,10) || 8);
