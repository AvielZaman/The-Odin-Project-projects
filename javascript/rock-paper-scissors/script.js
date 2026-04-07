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

function playRound(humanChoice, computerChoice) {
    console.log("computer chose " + computerChoice);
    if(humanChoice === computerChoice)
         console.log("Tie!");
    else if((humanChoice === "paper" && computerChoice === "rock") ||
       (humanChoice === "rock" && computerChoice == "scissors") ||
       (humanChoice === "scissors" && computerChoice === "paper" )) {
            console.log(`You won! ${humanChoice} beats ${computerChoice}`);
            humanScore+=1;
       }
    else {
         console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
         computerScore+=1;
    }
}

function playGame(){
    const NUM_GAMES = 5;
    let humanSelection;
    let computerSelection;

    for(i=0; i< NUM_GAMES; i++){
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
}

let humanScore = 0,computerScore = 0;
playGame();