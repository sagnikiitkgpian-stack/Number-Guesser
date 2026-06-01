let number
let counter = 0;
let guessList = [];

function setNumber()
{
    number = Math.round(Math.random() * 98 + 1);
}

function resetText()
{
    document.querySelector('.line1').innerHTML = 'I am thinking of a number between 1 - 99.';
    document.querySelector('.line2').innerHTML = 'Can you guess it in 10 attempts?';
    document.querySelector('.guesses').innerHTML = 'None';
    document.querySelector('.guessButton').innerHTML = 'Guess';
    document.querySelector('.status').innerHTML = '&nbsp;';
    document.querySelector('.statusCount').innerHTML = '0';
    document.querySelector('#guessHere').value = '';
}

function reset()
{
    let button = document.querySelector('.guessButton');
    button.removeEventListener('click', reset);
    gameStart();
}

function updateGuesses(guess)
{
    let guessesDisp = document.querySelector('.guesses');
    if(counter)
        guessesDisp.innerHTML += ', ';
    else
        guessesDisp.innerHTML = '';
    guessesDisp.innerHTML += guess;
}

function winOutput()
{
    let message = document.querySelector('.status');
    let button = document.querySelector('.guessButton');
    document.querySelector('.statusCount').innerHTML = ++counter;
    message.innerHTML = '&nbsp;';
    button.innerText = 'Restart';
    document.querySelector('.line1').innerHTML = 'You guessed it!';
    document.querySelector('.line2').innerHTML = `The number was ${number}`;
    button.removeEventListener('click', gameMechanism);
    button.addEventListener('click', reset);
}

function missOutput(guess)
{
    if(counter === 9)
        failOutput();
    let message = document.querySelector('.status');
    document.querySelector('.statusCount').innerHTML = ++counter;
    guessList.push(guess);
    if(guess < number)
        message.innerHTML = 'Your guess is too low';
    else if(guess > number)
        message.innerHTML = 'Your guess is too high';
}

function failOutput()
{
    document.querySelector('.line1').innerHTML = 'Game Over!';
    document.querySelector('.line2').innerHTML = 'You failed to guess in 10 attempts';
    let message = document.querySelector('.status');
    let button = document.querySelector('.guessButton');
    message.innerHTML = '';
    button.innerText = 'Restart';
    button.removeEventListener('click', gameMechanism);
    button.addEventListener('click', reset);
}

function gameMechanism()
{
    let guess = document.querySelector('#guessHere').value;
        
    if(!guess)
    {
        alert('Empty!');
        return;
    }

    updateGuesses(guess);

    if(guess != number)
        missOutput(guess);
    else
        winOutput();
}

function gameStart()
{
    guessList = [];
    counter = 0;
    setNumber();
    resetText();
    document.querySelector('.guessButton').addEventListener('click', gameMechanism);
}

gameStart();

