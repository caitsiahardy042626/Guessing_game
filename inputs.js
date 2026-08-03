let currentGuess = '';

const display = document.getElementById('display'); 
document.querySelectorAll('.num-button').forEach(button => {
    button.addEventListener('click', () => {
        currentGuess += button.textContent;
        display.querySelector('.answer-container').textContent = currentGuess;
    });
});
const clearButton = document.getElementById('clear-button');
clearButton.addEventListener('click', function() {
    currentGuess = '';
    display.querySelector('.answer-container').textContent = currentGuess;
});
submitButton.addEventListener('click', function() {
    const guess = number(currentGuess);
    checkGuess(guess);
    currentGuess = '';
    display.querySelector('.answer-container').textContent = currentGuess;
});
