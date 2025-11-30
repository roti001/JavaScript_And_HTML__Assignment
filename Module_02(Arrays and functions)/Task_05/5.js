'use strict';

document.addEventListener("DOMContentLoaded", () => {
    const numbers = [];
    let duplicateFound = false;

    while (!duplicateFound) {
        let inputStr = prompt("Enter a number:");
        if (inputStr === null) break; // User clicked Cancel
        let num = Number(inputStr);

        if (isNaN(num)) {
            alert("Please enter a valid number.");
            continue;
        }

        if (numbers.includes(num)) {
            alert(`The number ${num} has already been given. Stopping.`);
            duplicateFound = true;
        } else {
            numbers.push(num);
        }
    }

    numbers.sort((a, b) => a - b);

    console.log("Numbers entered (ascending order):", numbers);
});
