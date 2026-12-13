// const https = require('https');

// const server = https.createServer((req, res) => {
//     res.end('Hello, World!');
// });

// server.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });


const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/mawel')
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:', error);
    });

// Routes
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

// Model
const studentSchema = new mongoose.Schema({
    name: String,
    Sname: String,
    age: Number,
    phone: String
});

const Student = mongoose.model('Arday', studentSchema);

// User Model
const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String
});

const User = mongoose.model('User', userSchema);

// Start Server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
