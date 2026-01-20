const deck = [
  {
    label: "chocolate",
    name: "Pistachio kunafa chocolate",
    src: "assets/choco-1.svg",
  },
  {
    label: "chocolate",
    name: "Kunafa crumble bites",
    src: "assets/choco-2.svg",
  },
  {
    label: "poop",
    name: "Elephant dung",
    src: "assets/poop-1.svg",
  },
  {
    label: "poop",
    name: "Horse manure",
    src: "assets/poop-2.svg",
  },
];

const photo = document.getElementById("photo");
const photoCard = document.getElementById("photo-card");
const overlay = document.getElementById("photo-overlay");
const result = document.getElementById("result");
const score = document.getElementById("score");
const streak = document.getElementById("streak");
const remaining = document.getElementById("remaining");
const nextButton = document.getElementById("next");
const resetButton = document.getElementById("reset");
const guessButtons = document.querySelectorAll(".controls .btn");

let shuffled = [];
let current = null;
let scoreValue = 0;
let streakValue = 0;

const shuffleDeck = () => {
  const copy = [...deck];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const setLoadingState = (isLoading) => {
  photoCard.classList.toggle("loaded", !isLoading);
  overlay.textContent = isLoading ? "Loading…" : "";
  guessButtons.forEach((button) => {
    button.disabled = isLoading || !current;
  });
};

const updateStats = () => {
  score.textContent = scoreValue;
  streak.textContent = streakValue;
  remaining.textContent = shuffled.length;
};

const showResult = (message, variant) => {
  result.textContent = message;
  result.className = `result ${variant}`;
};

const loadNext = () => {
  current = shuffled.shift() || null;
  updateStats();
  if (!current) {
    photo.removeAttribute("src");
    photo.alt = "Deck finished";
    setLoadingState(false);
    showResult("Deck complete! Shuffle to play again.", "");
    return;
  }

  setLoadingState(true);
  photo.alt = current.name;
  const img = new Image();
  img.src = current.src;
  img.onload = () => {
    photo.src = current.src;
    setLoadingState(false);
    showResult("Make your guess.", "");
  };
  img.onerror = () => {
    setLoadingState(false);
    showResult("Image failed to load. Skip to the next one.", "error");
  };
};

const handleGuess = (event) => {
  if (!current) return;
  const guess = event.currentTarget.dataset.guess;
  if (guess === current.label) {
    scoreValue += 10;
    streakValue += 1;
    showResult(`Correct! It was ${current.name}. +10 points.`, "success");
  } else {
    streakValue = 0;
    showResult(`Nope! It was ${current.name}.`, "error");
  }
  updateStats();
};

const resetGame = () => {
  shuffled = shuffleDeck();
  scoreValue = 0;
  streakValue = 0;
  showResult("Shuffled! Ready for round one.", "");
  loadNext();
};

nextButton.addEventListener("click", loadNext);
resetButton.addEventListener("click", resetGame);

guessButtons.forEach((button) => {
  button.addEventListener("click", handleGuess);
});

resetGame();
