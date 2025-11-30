'use strict';

const form = document.querySelector('#search-form');
const resultsContainer = document.querySelector('#results');

form.addEventListener('submit', async function(evt) {
    evt.preventDefault();

    const query = document.querySelector('#query').value;

    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
        const jsonData = await response.json();


        console.log(jsonData);

        resultsContainer.innerHTML = '';

        for (const item of jsonData) {
            const show = item.show;

            const article = document.createElement('article');

            const h2 = document.createElement('h2');
            h2.textContent = show.name;
            article.appendChild(h2);

            const link = document.createElement('a');
            link.href = show.url;
            link.textContent = 'Go to details';
            link.target = "_blank";
            article.appendChild(link);

            article.appendChild(document.createElement('br'));

            const img = document.createElement('img');
            img.src = show.image?.medium ? show.image.medium : 'https://placehold.co/210x295?text=Not+Found';
            img.alt = show.name;
            article.appendChild(img);

            const summaryDiv = document.createElement('div');
            summaryDiv.innerHTML = show.summary;
            article.appendChild(summaryDiv);

            resultsContainer.appendChild(article);
        }

    } catch (error) {
        console.error('Error fetching data:', error.message);
    }
});
