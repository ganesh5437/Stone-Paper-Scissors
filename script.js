let userScore = 0;
let computerScore = 0;

function play(userChoice) {
    const choices = ["Stone", "Paper", "Scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a Draw!";
    } else if (
        (userChoice === "Stone" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Stone") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        userScore++;
        result = "You Win!";
    } else {
        computerScore++;
        result = "Computer Wins!";
    }

    document.getElementById("result").textContent =
        `You chose ${userChoice}, Computer chose ${computerChoice}. ${result}`;

    document.getElementById("score").textContent =
        `User: ${userScore} | Computer: ${computerScore}`;
}

function resetGame() {
    userScore = 0;
    computerScore = 0;
    document.getElementById("result").textContent = "";
    document.getElementById("score").textContent = "User: 0 | Computer: 0";
}
