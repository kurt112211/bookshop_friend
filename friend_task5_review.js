const fs = require('fs');

const reviews = JSON.parse(fs.readFileSync('reviews.json', 'utf8'));
const isbn = '9780439136365'; // Example

if (reviews[isbn]) {
    console.log(`📝 Reviews for ISBN ${isbn}:`);
    reviews[isbn].forEach((r, i) => console.log(`${i + 1}. ${r}`));
} else {
    console.log("No reviews yet for this book.");
}
