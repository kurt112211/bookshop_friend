const axios = require('axios');
const BASE_URL = 'https://openlibrary.org';

async function getBooksByTitle(title) {
    const res = await axios.get(`${BASE_URL}/search.json?title=${encodeURIComponent(title)}`);
    const books = res.data.docs.slice(0, 5);
    console.log(`📘 Books titled '${title}':`);
    books.forEach((b, i) => console.log(`${i + 1}. ${b.title}`));
}
getBooksByTitle('Harry Potter');
