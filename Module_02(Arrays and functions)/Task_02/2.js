'use strict';

document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector('#btn');
    const list = document.querySelector('#participant-list');

    if (!button) {
        console.error("Button with id='btn' not found.");
        return;
    }

    button.addEventListener('click', () => {
        const countStr = prompt("How many participants?");
        const count = parseInt(countStr);
        const names = [];

        if (isNaN(count) || count <= 0) {
            alert("Please enter a valid number greater than 0.");
            console.log("Invalid number of participants entered.");
            return;
        }

        console.log(`Number of participants: ${count}`);

        for (let i = 0; i < count; i++) {
            let name = prompt(`Name of participant ${i + 1}:`);
            name = name ? name : "Unknown";
            names.push(name);
            console.log(`Participant ${i + 1}: ${name}`);
        }

        names.sort();
        console.log("Sorted participant names:", names);

        list.innerHTML = '';
        names.forEach(name => {
            const li = document.createElement('li');
            li.textContent = name;
            list.appendChild(li);
        });
    });
});
