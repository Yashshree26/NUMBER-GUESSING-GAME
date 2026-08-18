// Game variables

let secretNumber;

let attempts = 0;

let maxAttempts = 7;

let score = 100;

let minNumber = 1;

let maxNumber = 100;

let gameOver = false;


// HTML Elements

const guessInput = document.getElementById("guessInput");

const message = document.getElementById("message");

const hint = document.getElementById("hint");

const attemptsDisplay = document.getElementById("attempts");

const scoreDisplay = document.getElementById("score");

const rangeDisplay = document.getElementById("range");


// Start game

setDifficulty("medium");


// Difficulty Function

function setDifficulty(level) {

    gameOver = false;

    attempts = 0;

    score = 100;


    // Remove active class

    document.querySelectorAll(".difficulty-buttons button")
        .forEach(button => {
            button.classList.remove("active");
        });


    if (level === "easy") {

        minNumber = 1;

        maxNumber = 50;

        maxAttempts = 10;

        document.getElementById("easyBtn")
            .classList.add("active");

    }


    else if (level === "medium") {

        minNumber = 1;

        maxNumber = 100;

        maxAttempts = 7;

        document.getElementById("mediumBtn")
            .classList.add("active");

    }


    else if (level === "hard") {

        minNumber = 1;

        maxNumber = 200;

        maxAttempts = 5;

        document.getElementById("hardBtn")
            .classList.add("active");

    }


    // Generate random number

    secretNumber = Math.floor(
        Math.random() *
        (maxNumber - minNumber + 1)
    ) + minNumber;


    // Update screen

    rangeDisplay.textContent =
        `${minNumber} - ${maxNumber}`;

    attemptsDisplay.textContent =
        `0 / ${maxAttempts}`;

    scoreDisplay.textContent = score;

    message.textContent =
        "💡 Game started! Make your first guess.";

    message.className = "message";

    hint.textContent =
        "💭 Hint: Try to find the secret number!";

    guessInput.value = "";

    guessInput.focus();

}


// Check Guess

function checkGuess() {

    if (gameOver) {

        message.textContent =
            "🔄 Start a new game to play again!";

        return;
    }


    const guess = Number(guessInput.value);


    // Check empty input

    if (
        guessInput.value === "" ||
        isNaN(guess)
    ) {

        message.textContent =
            "⚠️ Please enter a number!";

        message.className = "message error";

        return;
    }


    // Check range

    if (
        guess < minNumber ||
        guess > maxNumber
    ) {

        message.textContent =
            `⚠️ Enter a number between ${minNumber} and ${maxNumber}.`;

        message.className = "message error";

        return;
    }


    // Increase attempts

    attempts++;


    // Update attempts

    attemptsDisplay.textContent =
        `${attempts} / ${maxAttempts}`;


    // Correct Answer

    if (guess === secretNumber) {

        gameOver = true;


        // Bonus score

        const bonus =
            (maxAttempts - attempts) * 10;

        score += bonus;


        scoreDisplay.textContent = score;


        message.textContent =
            "🎉 Congratulations! You guessed it!";

        message.className =
            "message success";


        hint.textContent =
            `🏆 The secret number was ${secretNumber}. Great job!`;


        return;
    }


    // Wrong Answer

    score -= 10;

    if (score < 0) {
        score = 0;
    }

    scoreDisplay.textContent = score;


    // Too Low

    if (guess < secretNumber) {

        message.textContent =
            "📉 Too Low! Try a higher number.";

    }


    // Too High

    else {

        message.textContent =
            "📈 Too High! Try a lower number.";

    }


    message.className = "message";


    // Hot / Warm / Cold

    const difference =
        Math.abs(secretNumber - guess);


    if (difference <= 5) {

        hint.textContent =
            "🔥 HOT! You are very close!";

    }

    else if (difference <= 15) {

        hint.textContent =
            "🌡️ WARM! You're getting closer.";

    }

    else {

        hint.textContent =
            "❄️ COLD! You're far away.";

    }


    // Even / Odd hint after 3 attempts

    if (attempts === 3) {

        if (secretNumber % 2 === 0) {

            hint.textContent +=
                " 💡 Extra Hint: The number is EVEN.";

        }

        else {

            hint.textContent +=
                " 💡 Extra Hint: The number is ODD.";

        }
    }


    // Game Over

    if (attempts >= maxAttempts) {

        gameOver = true;

        message.textContent =
            "💀 Game Over!";

        message.className =
            "message error";

        hint.textContent =
            `😢 The correct number was ${secretNumber}.`;

    }


    // Clear input

    guessInput.value = "";

    guessInput.focus();

}


// Restart Game

function restartGame() {

    setDifficulty("medium");

}


// Press Enter to Guess

guessInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            checkGuess();

        }

    }
);