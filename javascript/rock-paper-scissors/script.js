let humanScore = 0,computerScore = 0;

const btnContainer = document.querySelector(".btn-container");
const resultContainer = document.querySelector(".result-container");
const winnerContainer = document.querySelector(".winner-container");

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

function playRound(humanChoice, computerChoice) {
    const choicesDiv = document.createElement('div');
    choicesDiv.textContent = "You chose " +humanChoice + " "+ " and computer chose " +computerChoice + ".   ";

    if(humanChoice === computerChoice){
         choicesDiv.textContent += "Tie!";
         choicesDiv.style.marginTop = "10px";
         resultContainer.appendChild(choicesDiv);
    }
     
    else if((humanChoice === "paper" && computerChoice === "rock") ||
       (humanChoice === "rock" && computerChoice == "scissors") ||
       (humanChoice === "scissors" && computerChoice === "paper" )) {
            choicesDiv.textContent += `You won! ${humanChoice} beats ${computerChoice}`;
            choicesDiv.style.marginTop = "10px";
            resultContainer.appendChild(choicesDiv);
            humanScore+=1;

            const resultDiv = document.createElement('div');
            resultDiv.textContent = `You VS computer : ${humanScore} : ${computerScore}`;
            resultContainer.appendChild(resultDiv);

            if(humanScore === 5){
                const winnerDiv = document.createElement('div');
                winnerDiv.textContent = " You got 5 wins!";
                winnerDiv.style.marginTop = "10px";
                winnerContainer.appendChild(winnerDiv);
            }
       }
    else {
         choicesDiv.textContent += `You lose! ${computerChoice} beats ${humanChoice}`;
         choicesDiv.style.marginTop = "10px";
         resultContainer.appendChild(choicesDiv);
         computerScore+=1;

         const resultDiv = document.createElement('div');
         resultDiv.textContent = `You VS computer : ${humanScore} : ${computerScore}`;
         resultContainer.appendChild(resultDiv);

         if(computerScore === 5){
                const winnerDiv = document.createElement('div');
                winnerDiv.textContent = " Computer won !";
                winnerDiv.style.marginTop = "10px";
                winnerContainer.appendChild(winnerDiv);
            }
    }
}


const rockBtn = document.createElement('button');
rockBtn.textContent = "Rock";
btnContainer.appendChild(rockBtn);

const paperBtn = document.createElement('button');
paperBtn.textContent = "Paper";
btnContainer.appendChild(paperBtn);

const scissorsBtn = document.createElement('button');
scissorsBtn.textContent = "Scissors";
btnContainer.appendChild(scissorsBtn);

rockBtn.addEventListener('click', () => {
     playRound("rock", getComputerChoice())
});
scissorsBtn.addEventListener('click', () => {
    playRound("scissors", getComputerChoice())
});
paperBtn.addEventListener('click', () => {
    playRound("paper", getComputerChoice())
});