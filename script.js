let score = 0;
let timeLeft = 20; // 20초
let timerInterval;
let moveInterval;
let gameActive = false;

const ball = document.getElementById("ball");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");

// 사용할 이모지 목록
const emojis = ["😀", "😎", "🤩", "😜", "🥳", "😇", "🤖", "🐱", "🐶", "🍀", "🌟", "🔥"];

ball.addEventListener("click", () => {
  if (gameActive) {
    score++;
    scoreDisplay.textContent = "점수: " + score;
    changeEmoji();
    moveBall();
  }
});

startBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  timeLeft = 20;
  scoreDisplay.textContent = "점수: 0";
  timerDisplay.textContent = "남은 시간: 20초";
  gameActive = true;
  moveBall();

  // 타이머 시작
  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = "남은 시간: " + timeLeft + "초";
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);

  // 공 자동 이동 (1초마다 위치 변경 → 조금 느리게)
  moveInterval = setInterval(() => {
    if (gameActive) {
      moveBall();
    }
  }, 1000);
}

function endGame() {
  clearInterval(timerInterval);
  clearInterval(moveInterval);
  gameActive = false;
  alert("게임 종료! 최종 점수: " + score);
}

function moveBall() {
  const gameArea = document.getElementById("game-area");
  const maxX = gameArea.clientWidth - ball.clientWidth;
  const maxY = gameArea.clientHeight - ball.clientHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  ball.style.left = randomX + "px";
  ball.style.top = randomY + "px";
}

function changeEmoji() {
  const randomIndex = Math.floor(Math.random() * emojis.length);
  ball.textContent = emojis[randomIndex];
}
