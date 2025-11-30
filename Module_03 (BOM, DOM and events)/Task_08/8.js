'use strict';

function calculate() {
    const n1 = parseFloat(document.querySelector('#num1').value);
    const n2 = parseFloat(document.querySelector('#num2').value);
    const op = document.querySelector('#operation').value;
    const resCalc = document.querySelector('#result');
    let val;

    if (isNaN(n1) || isNaN(n2)) {
        resCalc.textContent = "Please enter valid numbers";
        console.log("Invalid input detected");
        return;
    }

    switch(op) {
        case 'add': val = n1 + n2; break;
        case 'sub': val = n1 - n2; break;
        case 'multi': val = n1 * n2; break;
        case 'div':
            if(n2 === 0) {
                resCalc.textContent = "Cannot divide by zero";
                console.log("Division by zero attempted");
                return;
            }
            val = n1 / n2;
            break;
    }

    resCalc.textContent = `Result: ${val}`;
    console.log(`Operation: ${op}, Numbers: ${n1}, ${n2}, Result: ${val}`);
}
