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
    choice = prompt("Write your choice: rock, paper, scissors", "rock");
    return choice;
}