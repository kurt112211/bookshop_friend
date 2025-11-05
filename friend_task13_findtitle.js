// Task 13: Search by Title using Async/Await

const axios = require('axios');
const BASE_URL = 'https://openlibrary.org';

async function searchByTitle(title) {
    try {
        console.log(`Task 13: Searching books by title: ${title}`);
        const response = await axios.get(`${BASE_URL}/search.json?title=${encodeURIComponent(title)}`);
        const books = response.data.docs.slice(0, 5);
        console.log("✅ Books found:\n");
        books.forEach((book, i) => console.log(`${i + 1}. ${book.title}`));
    } catch (error) {
        console.error("❌ Error fetching books by title:", error.message);
    }
}

searchByTitle('Harry Potter');
