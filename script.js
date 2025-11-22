const choices = ["rock", "paper", "scissor"];

// Scores & rounds
let userScore = 0;
let computerScore = 0;
let roundsPlayed = 0;

const userScoreEl = document.getElementById("user-score");
const computerScoreEl = document.getElementById("computer-score");
const roundsPlayedEl = document.getElementById("rounds-played");

const userChoiceText = document.getElementById("user-choice-text");
const computerChoiceText = document.getElementById("computer-choice-text");

const userChoiceBox = document.getElementById("user-choice-box");
const computerChoiceBox = document.getElementById("computer-choice-box");

const resultTextEl = document.getElementById("result-text");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");


function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}


function getResult(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return "draw";
    }

    if (
        (userChoice === "rock" && computerChoice === "scissor") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissor" && computerChoice === "paper")
    ) {
        return "win";
    }

    return "lose";
}


function formatChoice(choice) {
    return choice.charAt(0).toUpperCase() + choice.slice(1);
}

/**
 * Update scoreboard numbers in the UI.
 */
function updateScoreboard() {
    userScoreEl.textContent = userScore;
    computerScoreEl.textContent = computerScore;
    roundsPlayedEl.textContent = roundsPlayed;
}

/**
 * Clear winner/loser/draw highlight classes from choice boxes.
 */
function clearChoiceHighlights() {
    userChoiceBox.classList.remove("winner", "loser", "draw");
    computerChoiceBox.classList.remove("winner", "loser", "draw");
}


function highlightChoices(result) {
    clearChoiceHighlights();

    if (result === "win") {
        userChoiceBox.classList.add("winner");
        computerChoiceBox.classList.add("loser");
    } else if (result === "lose") {
        userChoiceBox.classList.add("loser");
        computerChoiceBox.classList.add("winner");
    } else {
        userChoiceBox.classList.add("draw");
        computerChoiceBox.classList.add("draw");
    }
}


function animateResultText() {
    resultTextEl.classList.remove("pop");


    void resultTextEl.offsetWidth;

    // Add animation class back
    resultTextEl.classList.add("pop");
}


function playRound(userChoice) {
    const computerChoice = getComputerChoice();
    const result = getResult(userChoice, computerChoice);

    userChoiceText.textContent = formatChoice(userChoice);
    computerChoiceText.textContent = formatChoice(computerChoice);

    // Update scores based on result
    if (result === "win") {
        userScore++;
        resultTextEl.textContent = "You Win!";
    } else if (result === "lose") {
        computerScore++;
        resultTextEl.textContent = "You Lose!";
    } else {
        resultTextEl.textContent = "It's a Draw!";
    }

    roundsPlayed++;

    updateScoreboard();

    resultTextEl.classList.remove("result--win", "result--lose", "result--draw");
    if (result === "win") {
        resultTextEl.classList.add("result--win");
    } else if (result === "lose") {
        resultTextEl.classList.add("result--lose");
    } else {
        resultTextEl.classList.add("result--draw");
    }

    highlightChoices(result);

    animateResultText();
}

/**
 * Reset the game: scores, rounds, displayed choices, result text & styles.
 */
function resetGame() {
    userScore = 0;
    computerScore = 0;
    roundsPlayed = 0;

    updateScoreboard();

    userChoiceText.textContent = "-";
    computerChoiceText.textContent = "-";

    resultTextEl.textContent = "Make your move!";
    resultTextEl.classList.remove("result--win", "result--lose", "result--draw", "pop");

    clearChoiceHighlights();
}



// When a choice button is clicked, play a round with that choice.
choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const userChoice = button.getAttribute("data-choice");
        playRound(userChoice);
    });
});

// When the reset button is clicked, reset everything.
resetBtn.addEventListener("click", resetGame);
