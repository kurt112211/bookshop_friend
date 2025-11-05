const axios = require('axios');
const BASE_URL = 'https://openlibrary.org';

async function getAllBooks() {
    const res = await axios.get(`${BASE_URL}/search.json?q=book`);
    const books = res.data.docs.slice(0, 5);
    console.log("📚 Book List:");
    books.forEach((b, i) => console.log(`${i + 1}. ${b.title}`));
}
getAllBooks();
