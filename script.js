// Game variables
let playerScore = 0;
let computerScore = 0;

// DOM elements
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const resultEl = document.getElementById('result');
const choices = document.querySelectorAll('.choice');
const resetBtn = document.getElementById('reset');

// Computer choice
function getComputerChoice() {
    const options = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
}

// Determine winner
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return "It's a tie!";
    }
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        playerScore++;
        playerScoreEl.textContent = playerScore;
        return "You win!";
    }
    computerScore++;
    computerScoreEl.textContent = computerScore;
    return "Computer wins!";
}

// Emoji map
const choiceEmojis = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

// Play game
function playGame(playerChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);
    resultEl.textContent = `You chose ${choiceEmojis[playerChoice]} ${playerChoice}, computer chose ${choiceEmojis[computerChoice]} ${computerChoice}. ${result}`;
}

// Reset game
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = 0;
    computerScoreEl.textContent = 0;
    resultEl.textContent = '';
}

// Event listeners
choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const playerChoice = choice.dataset.choice;
        playGame(playerChoice);
    });
});

resetBtn.addEventListener('click', resetGame);