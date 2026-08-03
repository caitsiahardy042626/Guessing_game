//let attemptsLeft = 10; //variable to store the number of attempts left
//let randomNumber = Math.floor(Math.random() * 100) + 1; // Generate a random number between 1 and 100
let currentGuess = ''; //variable to store the user's guess input
let guesses = []; //variable to store the previous guesses
//storing the previous guesses in an array to display them later, serves as both a way to varify the submitted guesses are unique and to display them to the user

const display = document.getElementById('display'); // Get the display element for displaying the user's guess
document.querySelectorAll('.num-button').forEach(button => { //select all number buttons and add event listeners 
    button.addEventListener('click', () => { //types each number when button is clicked and updates the display
        if(!isNaN(button.textContent)) { // Check if the button's text content is a number
            currentGuess += button.textContent; // Append the clicked number to the current guess
            display.querySelector('.answer-container').textContent = currentGuess; // Update the display with the most recent number typed
        }
    });
});
const clearButton = document.getElementById('clear-button'); // Get the clear button element by its ID "clear-button"
clearButton.addEventListener('click', function() {
    currentGuess = ''; // Clear the current guess when the clear button is clicked
    display.querySelector('.answer-container').textContent = currentGuess;
});
const submitButton = document.getElementById('submit-button'); // Get the submit button element by its ID "submit-button"
const prevGuessList = document.getElementById('guess-history'); // Get the previous guess list element by its ID "prev-guess-list"
submitButton.addEventListener('click', function() {
    const guess = parseInt(currentGuess);
    //checkGuess(guess);
    guesses.push(guess); // Add the current guess to the guesses array
    prevGuessList.innerHTML = ''; 
    for (let i = 0; i < guesses.length; i++) {
        prevGuessList.innerHTML += `<li>${guesses[i]}</li>`;
    }
    currentGuess = ''; // Clear the current guess when the submit button is clicked
    display.querySelector('.answer-container').textContent = currentGuess; // Clear the display after submitting the guess

});
