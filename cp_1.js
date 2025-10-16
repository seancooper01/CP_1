// Coding Project 1
// Grab Elements
const form = document.getElementById('feedback-form');
const nameInput = document.getElementById('user-name');
const emailInput = document.getElementById('user-email');
const commentsInput = document.getElementById('user-comments');
const display = document.getElementById('feedback-display');

// Character count code
function addCounter(inputEl) {
    const counter = document.createElement('small');
    counter.style.display = 'block';
    counter.style.marginTop = '4px';
    counter.style.color = "#000000ff"
    inputEl.insertAdjacentElement('afterend', counter);
  
    const update = () => (counter.textContent = `${inputEl.value.length} characters`);
    inputEl.addEventListener('input', update);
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
    const lbl = document.querySelector(`label[for=${el.id}]`);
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

// Validate entry 
form.addEventListener('submit', (e) => {
    e.preventDefault(); //prevents reload 
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
// Show feedback on the page
    const card = document.createElement("div");
    card.style.border = "1px solid #ddd";
    card.style.borderRadius = "8px";
    card.style.padding ='10px';
    card.style.marginTop = '10px';
    card.innerHTML = `
    <strong>${nameInput.value.trim()}</strong>
    <div style="font-size:12px;color:#555">${emailInput.value.trim()}</div>
    <p style="margin-top:6px">${commentsInput.value.trim()}</p>
    <div style="font-size:11px;color:#777;margin-top:6px">${new Date().toLocaleString()}</div>
    `;
    display.appendChild(card);

// Reset form + refresh counters
    form.reset();
    nameInput.dispatchEvent(new Event('input'));
    emailInput.dispatchEvent(new Event('input'));
    commentsInput.dispatchEvent(new Event('input'));
});

// Keeps clicks in the form from bubbling out
// Code goes here


// //code during class 10/15
// //dynamically add user response to the DOM
// const entry = document.createElement('div');
// entry.textContent("Feedback received!");
// document.getElementById("feedback-display").appendChild(entry);

// //this doesnt work
// document.querySelector("#submit-btn").addEventListener("click", () => {
//     alert("Submitted")}); //this doesnt work 