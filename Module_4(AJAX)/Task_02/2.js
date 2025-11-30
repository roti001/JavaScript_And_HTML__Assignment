'use strict';

const form = document.getElementById('search-form');

form.addEventListener('submit', async function(evt) {
    evt.preventDefault();

    const query = document.getElementById('query').value.trim();

    if (!query) {
        console.log("Please enter a TV show name.");
        return;
    }

    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
        const data = await response.json();

        console.log(data);

        console.log("Shows found:");
        data.forEach(item => {
            console.log("- " + item.show.name);
        });

    } catch (error) {
        console.error("Error fetching data:", error);
    }
});
