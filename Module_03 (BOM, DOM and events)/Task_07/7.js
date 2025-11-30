'use strict';

const trigger = document.getElementById('trigger');
const targetImg = document.getElementById('target');

trigger.addEventListener('mouseover', function() {
    targetImg.src = 'https://placehold.co/200x100/black/white?text=Pic+B';
    console.log('Mouse is over the text: Image changed to Pic B');
});

trigger.addEventListener('mouseout', function() {
    targetImg.src = 'https://placehold.co/200x100?text=Pic+A';
    console.log('Mouse left the text: Image changed back to Pic A');
});
