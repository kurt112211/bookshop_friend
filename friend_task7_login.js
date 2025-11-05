const fs = require('fs');

const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));

function login(username, password) {
    // Find user object inside the array
    const user = users.find(u => u.name === username && u.password === password);

    if (user) {
        console.log(`✅ Login successful! Welcome, ${user.name}!`);
    } else {
        console.log("❌ Invalid username or password!");
    }
}

login('Kurt David', '12345');
