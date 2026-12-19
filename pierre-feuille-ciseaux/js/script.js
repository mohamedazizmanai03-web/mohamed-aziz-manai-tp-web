const WIN_TARGET = 5;
const CHOICES = ["pierre", "feuille", "ciseaux"];
const BEATS = {
  pierre: "ciseaux",
  feuille: "pierre",
  ciseaux: "feuille"
};

const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const statusEl = document.getElementById("round-status");
const historyList = document.getElementById("history-list");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");

let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;

function setGameDisabled(disabled) {
  choiceButtons.forEach((btn) => {
    btn.disabled = disabled;
  });
}

function playRound(playerChoice) {
  if (playerScore >= WIN_TARGET || computerScore >= WIN_TARGET) return;

  const computerChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];
  roundNumber += 1;

  let outcomeText = "Égalité";
  if (playerChoice === computerChoice) {
    outcomeText = "Égalité";
  } else if (BEATS[playerChoice] === computerChoice) {
    playerScore += 1;
    outcomeText = "Gagné";
  } else {
    computerScore += 1;
    outcomeText = "Perdu";
  }

  playerScoreEl.textContent = String(playerScore);
  computerScoreEl.textContent = String(computerScore);

  const li = document.createElement("li");
  li.textContent = `Manche ${roundNumber} : Vous (${playerChoice}) vs Ordinateur (${computerChoice}) → ${outcomeText}`;
  historyList.prepend(li);

  if (playerScore === WIN_TARGET) {
    statusEl.textContent = "Victoire ! Vous avez atteint 5 points.";
    setGameDisabled(true);
  } else if (computerScore === WIN_TARGET) {
    statusEl.textContent = "Défaite ! L'ordinateur a atteint 5 points.";
    setGameDisabled(true);
  } else {
    statusEl.textContent = `${outcomeText} (Vous : ${playerChoice} — Ordinateur : ${computerChoice}).`;
  }
}

choiceButtons.forEach((btn) => {
  btn.addEventListener("click", () => playRound(btn.dataset.choice));
});

resetBtn.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  roundNumber = 0;
  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  historyList.innerHTML = "";
  statusEl.textContent = "Faites votre choix.";
  setGameDisabled(false);
});
