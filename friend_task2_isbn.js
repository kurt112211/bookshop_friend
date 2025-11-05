const axios = require('axios');
const BASE_URL = 'https://openlibrary.org';

async function getBookByISBN(isbn) {
    try {
        const res = await axios.get(`${BASE_URL}/isbn/${isbn}.json`);
        console.log("📖 Book Details:", res.data);
    } catch (err) {
        console.error("❌ Error:", err.message);
    }
}
getBookByISBN('9780439136365');
