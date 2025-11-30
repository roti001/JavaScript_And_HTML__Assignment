'use strict';

const button = document.querySelector('#check-btn');
const target = document.querySelector('#target');

button.addEventListener('click', function() {
    const year = parseInt(document.querySelector('#year-input').value);

    if (!isNaN(year)) {
        if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
            target.innerHTML = `${year} is a leap year.`;
            target.style.color = 'green';
            console.log(`${year} is a leap year.`);
        } else {
            target.innerHTML = `${year} is not a leap year.`;
            target.style.color = 'red';
            console.log(`${year} is not a leap year.`);
        }
    } else {
        target.innerHTML = 'Please enter a valid year number.';
        target.style.color = 'black';
        console.log('Invalid input. Please enter a number.');
    }
});
