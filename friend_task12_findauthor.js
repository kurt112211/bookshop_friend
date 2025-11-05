// Task 12: Search by Author using Promises

const axios = require('axios');
const BASE_URL = 'https://openlibrary.org';

function searchByAuthor(author) {
    console.log(`Task 12: Searching books by author: ${author}`);
    return axios.get(`${BASE_URL}/search.json?author=${encodeURIComponent(author)}`);
}

searchByAuthor('J.K. Rowling')
    .then(response => {
        const books = response.data.docs.slice(0, 5);
        console.log("✅ Books by author:\n");
        books.forEach((book, i) => console.log(`${i + 1}. ${book.title}`));
    })
    .catch(error => {
        console.error("❌ Error fetching books by author:", error.message);
    });
