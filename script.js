let number = Math.floor(Math.random() * 100) + 1;

let attempts = 0;
const maxAttempts = 7;

function checkGuess() {

    let input = document.getElementById("guessInput");
    let message = document.getElementById("message");

    let guess = Number(input.value);

    if (input.value === "") {
        message.textContent = "⚠️ Please enter a number!";
        return;
    }

    if (guess < 1 || guess > 100) {
        message.textContent = "⚠️ Enter a number between 1 and 100!";
        return;
    }

    attempts++;

    document.getElementById("attempts").textContent = attempts;

    if (guess === number) {

        let score = (maxAttempts - attempts + 1) * 10;

        message.textContent = "🎉 CONGRATULATIONS! YOU WON!";
        document.getElementById("score").textContent = score;

        input.disabled = true;

    } 
    else if (guess > number) {

        message.textContent = "⬇️ TOO HIGH! Try a smaller number.";

    } 
    else {

        message.textContent = "⬆️ TOO LOW! Try a bigger number.";
    }

    input.value = "";

    if (attempts >= maxAttempts && guess !== number) {

        message.textContent =
            "😢 GAME OVER! The number was " + number;

        input.disabled = true;
    }
}

function restartGame() {

    number = Math.floor(Math.random() * 100) + 1;

    attempts = 0;

    document.getElementById("attempts").textContent = "0";
    document.getElementById("score").textContent = "0";

    document.getElementById("message").textContent =
        "Enter your guess!";

    let input = document.getElementById("guessInput");

    input.value = "";
    input.disabled = false;
}