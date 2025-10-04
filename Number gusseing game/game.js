let targetNumber, attempts, userGuesses, gameOver;

const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const restartBtn = document.getElementById("restartBtn");
const feedback = document.getElementById("feedback");
const attemptsDisplay = document.getElementById("attemptsDisplay");
const previousGuesses = document.getElementById("previousGuesses");

// Initialize Game
function initGame() {
  targetNumber = 56;
  attempts = 0;
  userGuesses = [];
  gameOver = false;

  feedback.textContent = "";
  attemptsDisplay.textContent = "Attempts: 0";
  previousGuesses.textContent = "Previous guesses: None";
  guessInput.value = "";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  restartBtn.style.display = "none";

  console.log("Debug - Target Number:", targetNumber); 
}

// Handle Guess
function handleGuess() {
  if (gameOver) return;

  let userGuess = parseInt(guessInput.value);

  // Input validation
  if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    feedback.textContent = "⚠ Please enter a valid number between 1 and 100.";
    return;
  }

  attempts++;
  userGuesses.push(userGuess);
  attemptsDisplay.textContent = "Attempts: " + attempts;
  previousGuesses.textContent = "Previous guesses: " + userGuesses.join(", ");

  if (userGuess === targetNumber) {
    feedback.textContent = "🎉 Correct! You guessed the number!";
    endGame();
  } else if (userGuess < targetNumber) {
    feedback.textContent = "📉 Too low! Try again.";
  } else {
    feedback.textContent = "📈 Too high! Try again.";
  }

  guessInput.value = "";
}

// End Game
function endGame() {
  gameOver = true;
  guessInput.disabled = true;
  submitBtn.disabled = true;
  restartBtn.style.display = "inline-block";

  // Store attempts in localStorage (persistent data)
  localStorage.setItem("lastAttempts", attempts);
}

// Restart Game
restartBtn.addEventListener("click", initGame);
submitBtn.addEventListener("click", handleGuess);

// Start First Game
initGame();