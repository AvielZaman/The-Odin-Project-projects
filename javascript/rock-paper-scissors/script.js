function getComputerChoice (options = 3){
    choice = Math.floor(Math.random() * options);
    switch(choice){
        case 0:
            return "rock";
        case 1:
            return "paper";
        default:
            return "scissors";
    }
}

function getHumanChoice(){
    let choice = prompt("Write your choice: rock, paper, scissors", "rock");
    return choice.toLowerCase();
}

let humanScore = computerScore = 0;

function playRound(humanChoice, computerChoice) {
    console.log("computer chose " + computerChoice);
    if(humanChoice === computerChoice)
         console.log("Tie!");
    else if((humanChoice === "paper" && computerChoice === "rock") ||
       (humanChoice === "rock" && computerChoice == "scissors") ||
       (humanChoice === "scissors" && computerChoice === "paper" )) {
            console.log(`You won! ${humanChoice} beats ${computerChoice}`);
            humanScore*=1;
       }
    else {
         console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
         computerChoice*=1;
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);