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
    update(); 
    
}; 
[nameInput, emailInput, commentsInput].forEach(addCounter);

//Tool tips on mouseover 
const tooltip = document.createElement('div');
tooltip.style.position = 'absolute';
tooltip.style.padding = "6px 8px";
tooltip.style.background = "rgba(0,0,0,0.85)";
tooltip.style.color = '#fff';
tooltip.style.borderRadius = '6px';
tooltip.style.fontSize = "12px";
tooltip.style.display = 'none';
tooltip.style.pointerEvents = 'none';
document.body.appendChild(tooltip);

function labelFor(el) {
    const lbl = document.querySelector(`Label[for=${el.id}]`);
    return lbl ? lbl.textContent.trim() : (el.placeholder || "Field");
}

['mouseover', 'mouseout'].forEach(evt => {
    form.addEventListener(evt, (e) => {
        if (!e.target.matches("input, textarea")) return; 

        if (evt === "mouseover") {
            const r = e.target.getBoundingClientRect(); 
            tooltip.textContent = `Enter ${labelFor(e.target)}`;
            tooltip.style.left = `${r.left + window.scrollX}px`;
            tooltip.style.top =`${r.top + window.scrollY -10}px`;
            tooltip.style.display = "block";
        } else {
            tooltip.style.display = "none";
        }
        });
    });
// Code goes here


//code during class 10/15
//dynamically add user response to the DOM
const entry = document.createElement('div');
entry.textContent("Feedback received!");
document.getElementById("feedback-display").appendChild(entry);

//this doesnt work
document.querySelector("#submit-btn").addEventListener("click", () => {
    alert("Submitted")}); //this doesnt work 