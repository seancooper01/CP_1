// Coding Project 1
// Grab Elements
const form = document.getElementById('feedback-form');
const nameInput = document.getElementById('user-name');
const emailInput = document.getElementById('user-email');
const commentsInput = document.getElementById('user-comments');
const display = document.getElementById('feedback-display');

// Character count code
function addCounter(inputE1) {
    const counter = document.createElement('small');
    counter.style.display = 'block';
    counter.style.marginTop = '4px';
    counter.style.color = "#000000ff"
    inputE1.insertAdjacentElement('afterend', counter);

    const update = () => (counter.textContent = `${inputE1.value.length} characters`);
    inputE1.addEventListener('input', update);
    update(); //init
}
[nameInput, emailInput, commentsInput].forEach(addCounter);
// Code goes here