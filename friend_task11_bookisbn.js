// Task 11: Search by ISBN using Promises

const axios = require('axios');
const BASE_URL = 'https://openlibrary.org';

function searchByISBN(isbn) {
    console.log(`Task 11: Searching book by ISBN: ${isbn}`);
    return axios.get(`${BASE_URL}/isbn/${isbn}.json`);
}

searchByISBN('9780747532699') // Example: Harry Potter and the Philosopher's Stone
    .then(response => {
        console.log("✅ Book Details:\n", response.data);
    })
    .catch(error => {
        console.error("❌ Error fetching book by ISBN:", error.message);
    });
