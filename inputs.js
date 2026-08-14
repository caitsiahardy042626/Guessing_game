let attemptsLeft = 10; //variable to store the number of attempts left
let secretNumber = Math.floor(Math.random() * 100) + 1; // Generate a random number between 1 and 100
let currentGuess = ''; //variable to store the user's guess input
let guesses = []; //storing the previous guesses in an array to display them later, serves as both a way to varify the submitted guesses are unique and to display them to the user
let gameOver = false; //Boolean variable used to store the game over state
// ids for the buttons and display elements are stored in variables to be used later in the code
const display = document.getElementById('display'); // Get the display element for displaying the user's guess
const hintDisplay = document.getElementById('hint-display'); // Get the hint display element by its ID "hint-display"
const prevGuessList = document.getElementById('guess-history'); // Get the previous guess list element by its ID "prev-guess-list"

const clearButton = document.getElementById('clear-button'); // Get the clear button element by its ID "clear-button"
const submitButton = document.getElementById('submit-button'); // Get the submit button element by its ID "submit-button"

let resultDialog = document.getElementById('result-dialog'); // Get the result dialog element by its ID "result-dialog", used to display the response to guess inputs
const closeDialogButton = document.getElementById('close-dialog'); // Get the close dialog button element by its ID "close-dialog"
const restartButton = document.getElementById('restart-button'); // Get the restart button element by its ID "restart-button"

//function to check the user's guess against the secret number
function checkGuess(guess) {
    // if else statement to check if the user's guess is correct, too high, or too low, and display the appropriate message in a dialog box
    //dialog box will change to give hints to the user about ther guesses
    if (guess === secretNumber) {
        correctGuess(); // Call the correctGuess function to provide feedback for a correct guess
        hintDisplay.textContent = "you win!";
        resultDialog.querySelector('#result-message').textContent = "Congratulations! You guessed the correct number!"; // adds custom message to the result dialog box when the user guesses the correct number
        //resultDialog.querySelector('.result-container').classList.add('correct'); // Change the container's color to green for the win message
        resultDialog.showModal(); // dialog box will pop up to display the result of the guess input, currently concole logging the result to check calculations, will be updated to display on the page in the next session
        console.log("You win!"); //currently concole logging the result to check calculations, will be updated to display on the page in the next session
        gameOver = true; // Set the game over flag to true
    } else if (guesses.includes(guess)) {
        hintDisplay.textContent = "You already guessed that number!";
        incorrectGuess(); // Call the incorrectGuess function to provide feedback for a repeated guess
    } else if (guess < secretNumber) {
        hintDisplay.textContent = "Too low!";
        incorrectGuess(); // Call the incorrectGuess function to provide feedback for a low guess
    }else if (guess < 1 || guess > 100) {
        hintDisplay.textContent = "Please enter a number between 1 and 100!";
        incorrectGuess(); // Call the incorrectGuess function to provide feedback for an out-of-range guess
    } 
    else {
        hintDisplay.textContent = "Too high!";
        incorrectGuess(); // Call the incorrectGuess function to provide feedback for a high guess  
    }

}
function attemptsUpdate() {
    if (attemptsLeft <= 0) {
        resultDialog.querySelector('#result-message').textContent = "Game Over! You've run out of attempts.";
        resultDialog.querySelector('.result-container').classList.add('wrong'); // Change the container's color to red for the game over message
        hintDisplay.querySelector('.hint-display').classList.add('wrong'); // Change the container's color to red for the game over message
        resultDialog.showModal();
        incorrectGuess(); // Call the incorrectGuess function to provide feedback for running out of attempts
        gameOver = true; // Set the game over flag to true
    }   
    else {
        attemptsLeft--; // Decrease the number of attempts left by 1
        document.getElementById('attempts-left').textContent = attemptsLeft;
    }
}
function updateGuessHistory(guess, guesses) {
    guesses.push(guess); // Add the current guess to the guesses array
    prevGuessList.innerHTML = ''; //updates the dom with then new guess history, clears the previous list and adds the new guess to the list
    for (let i = 0; i < guesses.length; i++) {
        prevGuessList.innerHTML += `<li>${guesses[i]}</li>`;
    }
}
function incorrectGuess() {
        display.querySelector('.answer-container').classList.add('wrong');
        display.querySelector('.hint-display').classList.add('wrong');
        setTimeout(() => {
            display.querySelector('.answer-container').classList.remove('wrong');
            display.querySelector('.hint-display').classList.remove('wrong');
        }, 300);
}
function correctGuess() {
        display.querySelector('.answer-container').classList.add('correct');
        display.querySelector('.hint-display').classList.add('correct');
}
document.querySelectorAll('.num-button').forEach(button => { //select all number buttons and add event listeners 
    button.addEventListener('click', () => { //types each number when button is clicked and updates the display
        if(!isNaN(button.textContent)) { // Check if the button's text content is a number
            currentGuess += button.textContent; // Append the clicked number to the current guess
            display.querySelector('.answer-container').textContent = currentGuess; // Update the display with the most recent number typed
        }
    });
});
clearButton.addEventListener('click', function() {
    if (gameOver) {
        restartButton.click(); // Restart the game if it's over when the clear button is clicked
    }
    currentGuess = ''; // Clear the current guess when the clear button is clicked
    display.querySelector('.answer-container').textContent = currentGuess;
});
restartButton.addEventListener('click', function() {
    // Reset the game state, guess list is cleared, attempts left is reset to 10, and the game over flag is set to false
    currentGuess = '';
    attemptsLeft = 10;
    guesses = [];
    gameOver = false;
    // Clear the display and guess history
    display.querySelector('.answer-container').textContent = currentGuess;
    document.getElementById('attempts-left').textContent = attemptsLeft;
    prevGuessList.innerHTML = '';
    hintDisplay.textContent = '';
    secretNumber = Math.floor(Math.random() * 100) + 1; // Generate a random number between 1 and 100

    // Close the result dialog
    resultDialog.close();
});
submitButton.addEventListener('click', function() {
    if (gameOver) {
        return;
    }
        if (currentGuess === '') {
            hintDisplay.textContent = "Please enter a number!";
            incorrectGuess();
        return;
    }
    const guess = parseInt(currentGuess);
    checkGuess(guess); // Call the checkGuess function to check the user's guess against the secret number
    attemptsUpdate(); // Call the attemptsUpdate function to update the number of attempts left
    updateGuessHistory(guess, guesses); // Call the updateGuessHistory function to display the previous guesses
    currentGuess = ''; // Clear the current guess after submitting
    display.querySelector('.answer-container').textContent = currentGuess; // Clear the display after submitting the guess
});

//goals for the next session: 
// add a way to display the number of attempts left on the page, subtract from the attempts left when a guess is submitted,
// display feedback to the user when the guess is too high, too low, or correct, or a repeated guess, and display the previous guesses to the user.
// write and complete check guess function, 
// test the game functionality with cross checking inputs to answers, 
// provide an option to restart the game when the user wins or runs out of attempts,
// and add a way to reset the game.
// don't display Nan when the user has submited a blank answer, instead say "please enter a number"