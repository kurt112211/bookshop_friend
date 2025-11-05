const fs = require('fs');
const usersFile = 'users.json';

// ✅ Check if users.json exists, if not, create it
if (!fs.existsSync(usersFile)) {
  fs.writeFileSync(usersFile, JSON.stringify([])); // empty array for users
}

const users = JSON.parse(fs.readFileSync(usersFile, 'utf8'));

// Example: register a new user
const newUser = {
  name: 'Kurt David',
  email: 'kurt@example.com',
  password: '12345'
};

// ✅ Check if user already exists
if (users.some(u => u.email === newUser.email)) {
  console.log('⚠️ User already exists.');
} else {
  users.push(newUser);
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  console.log('✅ User registered successfully!');
}
