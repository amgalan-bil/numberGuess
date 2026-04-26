const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let targetNumb = Math.ceil(Math.random() * 100);
let tries = 0;
const maxTries = 5;
let guesses = [];

const playAgainPrompt = () => {
  rl.question("Play again? (yes/no): ", (answer) => {
    console.log("Your guesses this round:");
    for (let i = 0; i < guesses.length; i++) {
      console.log(`  Try ${i + 1}: ${guesses[i]}`);
    }

    if (answer.toLowerCase() === "yes") {
      tries = 0;
      guesses = [];
      targetNumb = Math.ceil(Math.random() * 100);
      startGame();
    } else {
      console.log("Thanks for playing!");
      rl.close();
    }
  });
};

const startGame = () => {
  const prompt =
    tries === 0 ? "Choose a number between 0-100: " : "Guess again: ";

  rl.question(prompt, (answer) => {
    const guess = parseInt(answer);
    tries++;

    if (isNaN(guess)) {
      console.log(
        `Invalid answer, you have ${maxTries - tries} tries left. Try again.`
      );
      guesses.push(guess);
      startGame();
    } else if (tries >= maxTries && guess !== targetNumb) {
      console.log(`Out of tries! The number was ${targetNumb}.`);
      guesses.push(guess);
      playAgainPrompt();
    } else if (guess > targetNumb) {
      console.log(
        `Too high, you have ${maxTries - tries} tries left. Guess lower`
      );
      guesses.push(guess);
      startGame();
    } else if (guess < targetNumb) {
      console.log(
        `Too low, you have ${maxTries - tries} tries left. Guess higher`
      );
      guesses.push(guess);
      startGame();
    } else {
      console.log(`Correct, you win in ${tries} tries!`);
      guesses.push(guess);
      playAgainPrompt();
    }
  });
};

startGame();
