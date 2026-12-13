
const express = require('express');
const app = express();
const port = 3000;

// 1. JSON Middleware
app.use(express.json());

// 2. Custom Middleware
app.use((req, res, next) => {
    console.log('Middleware is running');
    console.log('Method:', req.method);
    console.log('URL:', req.url);
    console.log('Time:', new Date());

    next();
});

// 3. Initial Balance
let balance = 1000;

// 4. Home Route
app.get('/', (req, res) => {
    res.send('Welcome to Zaad API');
});

// 5. GET - Check Balance
app.get('/Zaad', (req, res) => {
    res.json({
        message: 'Welcome to Zaad',
        balance: balance,
        currency: 'USD'
    });
});

// 6. POST - Add Balance
app.post('/Zaad', (req, res) => {
    const amount = Number(req.body.balance);

    if (!Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({
            error: 'Valid balance is required'
        });
    }

    balance += amount;

    res.json({
        message: 'Waan ku soo diray balance',
        balance: balance
    });
});

// 7. PUT - Update Balance
app.put('/Zaad', (req, res) => {
    const amount = Number(req.body.balance);

    if (!Number.isFinite(amount) || amount < 0) {
        return res.status(400).json({
            error: 'Valid balance is required'
        });
    }

    balance = amount;

    res.json({
        message: 'Balance updated successfully',
        balance: balance
    });
});

// 8. DELETE - Delete Balance
app.delete('/Zaad', (req, res) => {
    balance = 0;

    res.json({
        message: 'Balance deleted successfully',
        balance: balance
    });
});

// 9. Start Server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
