alert("JavaScript conneted");
let randomNumber = Math.floor(Math.random() * 100) + 1;
let count = 0;

function checkGuess() {
    let guess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");

    if (guess < 1 || guess > 100 || !Number.isInteger(guess)) {
        message.innerText = "Enter a number between 1 and 100!";
        return;
    }

    count++;

    if (guess === randomNumber) {
        message.innerText = "🎉 Correct! You won!";
    }
    else if (guess > randomNumber) {
        message.innerText = "Too High! Try Again.";
    }
    else {
        message.innerText = "Too Low! Try Again.";
    }

    document.getElementById("attempts").innerText = "Attempts: " + count;
}

function restart() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    count = 0;

    document.getElementById("guess").value = "";
    document.getElementById("message").innerText = "Good luck!";
    document.getElementById("attempts").innerText = "Attempts: 0";
}

document.getElementById("guessForm").addEventListener("submit", function(event) {
    event.preventDefault();
    checkGuess();
});