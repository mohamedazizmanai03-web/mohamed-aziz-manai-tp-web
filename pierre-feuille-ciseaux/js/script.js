const WIN_TARGET = 5;
const CHOICES = ["pierre", "feuille", "ciseaux"];
const CHOICE_META = {
  pierre: { icon: "✊", label: "Pierre" },
  feuille: { icon: "✋", label: "Feuille" },
  ciseaux: { icon: "✌️", label: "Ciseaux" }
};
const BEATS = {
  pierre: "ciseaux",
  feuille: "pierre",
  ciseaux: "feuille"
};

const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const playerChoiceIconEl = document.getElementById("player-choice-icon");
const playerChoiceLabelEl = document.getElementById("player-choice-label");
const computerChoiceIconEl = document.getElementById("computer-choice-icon");
const computerChoiceLabelEl = document.getElementById("computer-choice-label");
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

function updateDuelDisplay(playerChoice, computerChoice) {
  playerChoiceIconEl.textContent = CHOICE_META[playerChoice].icon;
  playerChoiceLabelEl.textContent = CHOICE_META[playerChoice].label;
  computerChoiceIconEl.textContent = CHOICE_META[computerChoice].icon;
  computerChoiceLabelEl.textContent = CHOICE_META[computerChoice].label;
}

function playRound(playerChoice) {
  if (playerScore >= WIN_TARGET || computerScore >= WIN_TARGET) return;

  const computerChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];
  roundNumber += 1;
  updateDuelDisplay(playerChoice, computerChoice);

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
  li.textContent = `Manche ${roundNumber} : Vous (${CHOICE_META[playerChoice].label}) vs Ordinateur (${CHOICE_META[computerChoice].label}) → ${outcomeText}`;
  historyList.prepend(li);

  if (playerScore === WIN_TARGET) {
    statusEl.textContent = "Victoire ! Vous avez atteint 5 points.";
    setGameDisabled(true);
  } else if (computerScore === WIN_TARGET) {
    statusEl.textContent = "Défaite ! L'ordinateur a atteint 5 points.";
    setGameDisabled(true);
  } else {
    statusEl.textContent = `${outcomeText} (Vous : ${CHOICE_META[playerChoice].label} — Ordinateur : ${CHOICE_META[computerChoice].label}).`;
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
  playerChoiceIconEl.textContent = "?";
  playerChoiceLabelEl.textContent = "—";
  computerChoiceIconEl.textContent = "?";
  computerChoiceLabelEl.textContent = "—";
  historyList.innerHTML = "";
  statusEl.textContent = "Faites votre choix.";
  setGameDisabled(false);
});
