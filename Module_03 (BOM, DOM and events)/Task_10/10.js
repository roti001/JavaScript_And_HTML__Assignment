'use strict';

const form = document.querySelector('#source');
const target = document.querySelector('#target');

form.addEventListener('submit', function(evt) {

    evt.preventDefault();

    const fname = document.querySelector('input[name="firstname"]').value;
    const lname = document.querySelector('input[name="lastname"]').value;

    target.textContent = `Your name is ${fname} ${lname}`;

    console.log(`First name: ${fname}, Last name: ${lname}`);
    console.log(`Full name displayed: ${target.textContent}`);
});
