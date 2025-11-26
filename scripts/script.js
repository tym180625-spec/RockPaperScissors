const rock = document.getElementById('rockImg');
const paper = document.getElementById('paperImg');
const scissors = document.getElementById('scissorsImg');

const resultDisplay = document.getElementById('result');

var userChoiceP = document.getElementById('user-choice');
var computerChoiceP = document.getElementById('computer-choice');
var outcomeP = document.getElementById('outcome');

var resetBtn = document.getElementById('resetBtn');

/* When rock is clicked */
rock.addEventListener("click", function() {
    var computerChoice = getComputerChoice();
    userChoiceP.innerHTML = "User Choice: Rock";

    switch (computerChoice) {
        case 'rock':
            computerChoiceP.innerHTML = "Computer Choice: Rock";
            outcomeP.innerHTML = "It's a Tie!";
            break;
        case 'paper':
            computerChoiceP.innerHTML = "Computer Choice: Paper";
            outcomeP.innerHTML = "Computer Wins!";
            break;
        case 'scissors':
            computerChoiceP.innerHTML = "Computer Choice: Scissors";
            outcomeP.innerHTML = "User Wins!";
            break;
    }

    resultDisplay.style.display = 'block'
});

/* If player picks paper */
paper.addEventListener("click", function() {
    var computerChoice = getComputerChoice();
    userChoiceP.innerHTML = "User Choice: Paper";

    switch (computerChoice) {
        case 'rock':
            computerChoiceP.innerHTML = "Computer Choice: Rock";
            outcomeP.innerHTML = "User Wins!";
            break;
        case 'paper':
            computerChoiceP.innerHTML = "Computer Choice: Paper";
            outcomeP.innerHTML = "It's a Tie!";
            break;
        case 'scissors':
            computerChoiceP.innerHTML = "Computer Choice: Scissors";
            outcomeP.innerHTML = "Computer Wins!";
            break;
    }
    resultDisplay.style.display = 'block'
});

/* If player picks scissors */
scissors.addEventListener("click", function() {
    var computerChoice = getComputerChoice();
    userChoiceP.innerHTML = "User Choice: Scissors";

    switch (computerChoice) {
        case 'rock':
            computerChoiceP.innerHTML = "Computer Choice: Rock";
            outcomeP.innerHTML = "Computer Wins!";
            break;
        case 'paper':
            computerChoiceP.innerHTML = "Computer Choice: Paper";
            outcomeP.innerHTML = "User Wins!";
            break;
        case 'scissors':
            computerChoiceP.innerHTML = "Computer Choice: Scissors";
            outcomeP.innerHTML = "It's a Tie!";
            break;
    }
    resultDisplay.style.display = 'block'
});

/* Gets the computers answer */
function getComputerChoice() {
    var randomNum = Math.floor(Math.random() * 3);
    switch(randomNum) {
        case 0:
            return 'rock';
        case 1:
            return 'paper';
        case 2:
            return 'scissors';
    }
}

/* reset to hide outcome display */
resetBtn.addEventListener("click", function() {
    resultDisplay.style.display = 'none';
});