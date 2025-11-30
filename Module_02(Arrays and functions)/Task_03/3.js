'use strict';

document.addEventListener("DOMContentLoaded", () => {
    const dogList = document.getElementById('dog-list');
    const dogNames = [];

    for (let i = 0; i < 6; i++) {
        let name = prompt(`Enter name of dog ${i + 1}:`);
        // If user leaves it blank, set as "Unknown"
        dogNames.push(name ? name : "Unknown");
        console.log(`Dog ${i + 1}: ${dogNames[i]}`);
    }

    dogNames.sort().reverse();
    console.log("Dog names in reverse alphabetical order:", dogNames);

    dogList.innerHTML = '';
    dogNames.forEach(name => {
        const li = document.createElement('li');
        li.textContent = name;
        dogList.appendChild(li);
    });
});
