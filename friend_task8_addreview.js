const fs = require('fs');
const reviews = JSON.parse(fs.readFileSync('reviews.json', 'utf8'));

function addReview(isbn, review) {
    if (!reviews[isbn]) reviews[isbn] = [];
    reviews[isbn].push(review);
    fs.writeFileSync('reviews.json', JSON.stringify(reviews, null, 2));
    console.log("✅ Review added successfully!");
}
addReview('9780439136365', 'Amazing book about magic!');
