// Task 10: Get all books using Async Callback

const axios = require('axios');
const BASE_URL = 'https://openlibrary.org';

function getAllBooksAsyncCallback(callback) {
    console.log("Task 10: Fetching all books using async callback...");
    axios.get(`${BASE_URL}/search.json?q=book`)
        .then(response => callback(null, response.data))
        .catch(error => callback(error, null));
}

// Example usage:
getAllBooksAsyncCallback((error, data) => {
    if (error) {
        console.error("❌ Error:", error.message);
    } else {
        const books = data.docs.slice(0, 5);
        console.log("✅ Book List:");
        books.forEach((book, i) => console.log(`${i + 1}. ${book.title}`));
    }
});
