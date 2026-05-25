let humanScore = 0;
let computerScore = 0;

function getComputerChoice(min = 1, max = 3) {
  min = Math.ceil(min);
  max = Math.floor(max);
  const choice = Math.floor(Math.random() * (max - min + 1)) + min;
  switch (choice) {
    case 1:
      console.log(" Computer choice: Rock");
      return "rock";
    case 2:
      console.log(" Computer choice: Paper");
      return "paper";
    default:
      console.log(" Computer choice: Scissors");
      return "scissors";
  }
}

function getHumanChoice() {
  let choice = prompt("Enter your choice (rock, paper, scissors):");
  console.log(" Your choice: " + choice.charAt(0).toUpperCase() + choice.slice(1).toLowerCase());
  return choice.toLowerCase();
}

function playRound(humanChoice, computerChoice) {

  switch ((true)) {
    case humanChoice === computerChoice:
      console.log("It's a tie!");
      break;
    case (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper"):
      console.log(`You win! ${humanChoice} beats ${computerChoice}`)
      humanScore++;
      break;
    default:
      console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
      computerScore++;
      break;  
  }
}

function playGame() {
  for (let i = 0; i < 5; i++) {
    playRound(getHumanChoice(), getComputerChoice());
  }
}

playGame();
switch (true)
{
  case humanScore > computerScore:
    console.log("You win the game! Your score " + humanScore + " - " + computerScore + " Computer score.");
  break;
  case humanScore < computerScore:
    console.log("You loose the game! Your score " + humanScore + " - " + computerScore + " Computer score.");
  break;
  default:
    console.log("It's a tie game! Your score " + humanScore + " - " + computerScore + " Computer score.");
    break;
}

