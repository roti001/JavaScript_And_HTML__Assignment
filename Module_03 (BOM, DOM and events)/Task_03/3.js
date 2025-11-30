'use strict';

const names = ['Mike', 'Tony', 'James'];
const target = document.querySelector('#target');
let html = '';

for (const name of names) {
    html += `<li>${name}</li>`;
    console.log(`Adding name: ${name}`); // logs each name
}

target.innerHTML = html;

console.log("All names added to the list:", names); // logs entire array
