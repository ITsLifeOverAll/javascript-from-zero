const GAME_AREA_W = 600;
const GAME_AREA_H = 400;
const INIT_W = 100;
const INIT_H = 60;
const SHRINK = 4;
const TOTAL_TIME = 30;
const BLOCK_VISIBLE_MS = 1000;

let score = 0;
let timeLeft = TOTAL_TIME;
let blockW = INIT_W;
let blockH = INIT_H;
let gameActive = false;

let countdownTimer = null;
let disappearTimer = null;

const timeDisplay = document.getElementById('time-display');
const scoreDisplay = document.getElementById('score-display');
const block = document.getElementById('block');
const message = document.getElementById('message');
const startBtn = document.getElementById('start-btn');

function startGame() {
  score = 0;
  timeLeft = TOTAL_TIME;
  blockW = INIT_W;
  blockH = INIT_H;
  gameActive = true;

  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  message.textContent = '';
  startBtn.disabled = true;

  moveBlock();

  countdownTimer = setInterval(tick, 1000);
}

function moveBlock() {
  clearTimeout(disappearTimer);

  const maxX = GAME_AREA_W - blockW;
  const maxY = GAME_AREA_H - blockH;
  const x = Math.floor(Math.random() * (maxX + 1));
  const y = Math.floor(Math.random() * (maxY + 1));

  block.style.width = blockW + 'px';
  block.style.height = blockH + 'px';
  block.style.left = x + 'px';
  block.style.top = y + 'px';
  block.style.display = 'block';

  disappearTimer = setTimeout(() => {
    if (!gameActive) return;
    block.style.display = 'none';
    moveBlock();
  }, BLOCK_VISIBLE_MS);
}

function handleBlockClick() {
  if (!gameActive) return;

  score += 10;
  scoreDisplay.textContent = score;

  blockW -= SHRINK;
  blockH -= SHRINK;

  if (blockW <= 0 || blockH <= 0) {
    endGame('方塊太小，遊戲結束！');
    return;
  }

  moveBlock();
}

function tick() {
  timeLeft--;
  timeDisplay.textContent = timeLeft;

  if (timeLeft <= 0) {
    endGame('時間到！');
  }
}

function endGame(reason) {
  gameActive = false;
  clearInterval(countdownTimer);
  clearTimeout(disappearTimer);
  block.style.display = 'none';
  message.textContent = reason + '  最終得分：' + score;
  startBtn.disabled = false;
}

block.addEventListener('click', handleBlockClick);
startBtn.addEventListener('click', startGame);
