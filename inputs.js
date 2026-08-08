let attemptsLeft = 10; //variable to store the number of attempts left
let secretNumber = Math.floor(Math.random() * 100) + 1; // Generate a random number between 1 and 100
//let secretNumber = 42; // Set the secret number to 42 for testing purposes
let currentGuess = ''; //variable to store the user's guess input
let guesses = []; //storing the previous guesses in an array to display them later, serves as both a way to varify the submitted guesses are unique and to display them to the user
let gameOver = false; //Boolean variable used to store the game over state
// ids for the buttons and display elements are stored in variables to be used later in the code
let attemptsDisplay = document.getElementById('attempts-left'); // Get the attempts left display element by its ID "attempts-left"
let resultDialog = document.getElementById('result-dialog'); // Get the result dialog element by its ID "result-dialog", used to display the response to guess inputs
const display = document.getElementById('display'); // Get the display element for displaying the user's guess
const hintDisplay = document.getElementById('hint-display'); // Get the hint display element by its ID "hint-display"
const prevGuessList = document.getElementById('guess-history'); // Get the previous guess list element by its ID "prev-guess-list"
const answerdisplay = display.querySelector('.answer-container'); // Get the answer container element within the display
const clearButton = document.getElementById('clear-button'); // Get the clear button element by its ID "clear-button"
const submitButton = document.getElementById('submit-button'); // Get the submit button element by its ID "submit-button"
const closeDialogButton = document.getElementById('close-dialog'); // Get the close dialog button element by its ID "close-dialog"
const restartButton = document.getElementById('restart-button'); // Get the restart button element by its ID "restart-button"

//function to check the user's guess against the secret number
function checkGuess(guess) {
    // if else statement to check if the user's guess is correct, too high, or too low, and display the appropriate message in a dialog box
    //dialog box will change to give hints to the user about ther guesses
    if (guess === secretNumber) {
        resultDialog.querySelector('#result-message').textContent = "You win!"; // adds custom message to the result dialog box when the user guesses the correct number
        resultDialog.showModal(); // dialog box will pop up to display the result of the guess input, currently concole logging the result to check calculations, will be updated to display on the page in the next session
        console.log("You win!"); //currently concole logging the result to check calculations, will be updated to display on the page in the next session
        gameOver = true; // Set the game over flag to true
    } 
}
function updateHints(guess) {
    if (guesses.includes(guess)) {
        hintDisplay.textContent = "You already guessed that number!";
    } else if (guess < secretNumber) {
        hintDisplay.textContent = "Too low!";
    } else {
        hintDisplay.textContent = "Too high!";
    }

}
function attemptsUpdate() {
    if (attemptsLeft <= 0) {
        //adds a custom message to the result dialog box when the user runs out of attempts, and displays the secret number
        //shows the secret number to varify that the number is being randomized correctly
        resultDialog.querySelector('#result-message').textContent = "Game Over! You've run out of attempts. The secret number was " + secretNumber + "."; // adds custom
        resultDialog.showModal();
        gameOver = true; // Set the game over flag to true
    }   
    else {
        attemptsLeft--; // Decrease the number of attempts left by 1
        attemptsDisplay.textContent = attemptsLeft; // Update the display with the new number of attempts left
    }
}
function resetGame() {
    currentGuess = '';
    attemptsLeft = 10;
    guesses = [];
    gameOver = false;
    attemptsDisplay.textContent = attemptsLeft;
    prevGuessList.innerHTML = '';
    hintDisplay.textContent = '';
}
document.querySelectorAll('.num-button').forEach(button => { //select all number buttons and add event listeners 
    button.addEventListener('click', () => { //types each number when button is clicked and updates the display
        if(!isNaN(button.textContent)) { // Check if the button's text content is a number
            currentGuess += button.textContent; // Append the clicked number to the current guess
            answerdisplay.textContent = currentGuess; // Update the display with the most recent number typed
        }
    });
});
clearButton.addEventListener('click', function() {
    currentGuess = ''; // Clear the current guess when the clear button is clicked
    answerdisplay.textContent = currentGuess;
});
closeDialogButton.addEventListener('click', function() {
    resultDialog.close(); //close pop up result dialog when the close button is clicked
});
restartButton.addEventListener('click', function() {
    resetGame();
    // Clear the display and guess history
    // Close the result dialog
    resultDialog.close();
});
submitButton.addEventListener('click', function() {
    if (gameOver) {
        return;
    }
    const guess = parseInt(currentGuess);
    console.log(secretNumber); // Log the secret number to the console for testing purposes
    checkGuess(guess); // Call the checkGuess function to check the user's guess against the secret number
    updateHints(guess); // Call the updateHints function to provide feedback on the user's guess
    attemptsUpdate(attemptsLeft); // Call the attemptsUpdate function to update the number of attempts left
    guesses.push(guess); // Add the current guess to the guesses array
    prevGuessList.innerHTML = ''; 
    for (let i = 0; i < guesses.length; i++) {
        prevGuessList.innerHTML += `<li>${guesses[i]}</li>`;
    }
    currentGuess = ''; // Clear the current guess after submitting
    answerdisplay.textContent = currentGuess; // Clear the display after submitting the guess
});

// goals for the next session: 
// create reset function that triggers with the restart button,
// reset function will reset the game state, clear the guess list, and reset the attempts left to 10
// accomidate all funtions to randomization of the secret number, 
// prevent duplicate guesses from being submitted.
// Move repeated UI updates into reusable functions.