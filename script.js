const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('scoreDisplay');
const timerDisplay = document.getElementById('timerDisplay');
const overlay = document.getElementById('gameOverlay');
const overlayTitle = document.getElementById('overlayTitle');
const overlayMessage = document.getElementById('overlayMessage');
const startButton = document.getElementById('startButton');

canvas.width = 800;
canvas.height = 450;

let score = 0;
let timeLeft = 60;
let timerInterval;
let coins = [];

function drawCoin(x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 15, 0, Math.PI * 2);
  ctx.fillStyle = 'gold';
  ctx.fill();
  ctx.strokeStyle = 'orange';
  ctx.stroke();
  ctx.closePath();
}

function spawnCoin() {
  const x = Math.random() * (canvas.width - 30) + 15;
  const y = Math.random() * (canvas.height - 30) + 15;
  coins.push({ x, y });
}

function updateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  coins.forEach(coin => drawCoin(coin.x, coin.y));
}

function handleClick(e) {
  const rect = canvas.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const clickY = e.clientY - rect.top;

  coins = coins.filter(coin => {
    const dx = coin.x - clickX;
    const dy = coin.y - clickY;
    if (Math.sqrt(dx * dx + dy * dy) < 15) {
      score += 1;
      scoreDisplay.textContent = 'Score: $' + score;
      return false;
    }
    return true;
  });
}

function startGame() {
  score = 0;
  timeLeft = 60;
  coins = [];
  scoreDisplay.textContent = 'Score: $0';
  timerDisplay.textContent = 'Time: 60s';
  overlay.classList.add('hidden');
  canvas.addEventListener('click', handleClick);
  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = 'Time: ' + timeLeft + 's';
    if (timeLeft <= 0) endGame();
  }, 1000);
  spawnLoop();
}

function spawnLoop() {
  if (timeLeft > 0) {
    spawnCoin();
    updateCanvas();
    setTimeout(spawnLoop, 800);
  }
}

function endGame() {
  clearInterval(timerInterval);
  canvas.removeEventListener('click', handleClick);
  overlayTitle.textContent = 'Game Over!';
  overlayMessage.textContent = 'You collected $' + score + '!';
  overlay.classList.remove('hidden');
}

startButton.addEventListener('click', startGame);
