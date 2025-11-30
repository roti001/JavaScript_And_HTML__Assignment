'use strict';

const button = document.getElementById('check-btn');
const result = document.getElementById('result');

button.addEventListener('click', function() {
    let num = Number(document.getElementById('num-input').value);

    if (num <= 1 || !Number.isInteger(num)) {
        result.innerHTML = "Please enter a positive integer greater than 1.";
        result.style.color = 'red';
        return;
    }

    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        result.innerHTML = num + " is a prime number.";
        result.style.color = 'green';
        console.log(num + " is a prime number.");
    } else {
        result.innerHTML = num + " is not a prime number.";
        result.style.color = 'red';
        console.log(num + " is not a prime number.");
    }
});
