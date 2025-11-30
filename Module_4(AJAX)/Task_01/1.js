'use strict';

const form = document.getElementById('search-form');

form.addEventListener('submit', async function(evt) {
    evt.preventDefault();

    const query = document.getElementById('query').value;

    if (!query) {
        console.log("Please enter a TV show name.");
        return;
    }

    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
        const data = await response.json();

        console.log(data);

        data.forEach(item => {
            console.log("Show name:", item.show.name);
        });

    } catch (error) {
        console.error("Error fetching data:", error);
    }
});
