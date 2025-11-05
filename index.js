// 1. Import dependency
const axios = require('axios');

// 2. Use Open Library public API as the base URL
const BASE_URL = 'https://openlibrary.org';

// 3. Function definition (async callback version)
function getAllBooksAsyncCallback(callback) {
    console.log("Task 10: Fetching all books using async callback...");
    
    // Use a real Open Library endpoint
    axios.get(`${BASE_URL}/search.json?q=book`)
        .then(response => {
            // Return first 5 results for clarity
            const books = response.data.docs.slice(0, 5);
            callback(null, books);
        })
        .catch(error => {
            callback(error, null);
        });
}

// 4. Function call (testing it)
getAllBooksAsyncCallback((error, books) => {
    if (error) {
        console.error("❌ Error fetching books:", error.message);
    } else {
        console.log("✅ Books fetched successfully:\n");
        books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.title} by ${book.author_name ? book.author_name.join(', ') : 'Unknown'}`);
        });
    }
});
