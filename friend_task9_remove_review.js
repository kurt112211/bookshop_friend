const fs = require('fs');
let reviews = JSON.parse(fs.readFileSync('reviews.json', 'utf8'));

function deleteReview(isbn, reviewText) {
    if (!reviews[isbn]) {
        console.log("❌ No reviews found for this book!");
        return;
    }
    reviews[isbn] = reviews[isbn].filter(r => r !== reviewText);
    fs.writeFileSync('reviews.json', JSON.stringify(reviews, null, 2));
    console.log("🗑️ Review deleted successfully!");
}
deleteReview('9780439136365', 'Amazing book about magic!');
