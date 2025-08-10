const express = require('express');
const mongoose = require('mongoose');
const Item = require('../models/Item'); // Import the Item model
const app = express();

// Middleware to log requests
app.use((req, res, next) => {
    console.log(`${req.method} request made to ${req.url}`);
    next();
});

// Middleware to parse JSON requests
app.use(express.json());

// Connect to MongoDB (adjust the URI if you are using MongoDB Atlas)
mongoose.connect('mongodb://localhost:27017/inventorydb', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('MongoDB connected');
}).catch(err => {
    console.error('MongoDB connection error:', err);
});

// Routes
app.get('/', (req, res) => {
    res.send('Inventory API is Running');
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'Server is running fine' });
});

// POST /items - Add a new item
app.post('/items', async (req, res) => {
    try {
        const { name, quantity, price } = req.body;
        const newItem = new Item({ name, quantity, price });
        await newItem.save();
        res.status(201).json(newItem);
    } catch (error) {
        res.status(400).json({ message: 'Error adding item', error });
    }
});

// GET /items - List all items
app.get('/items', async (req, res) => {
    try {
        const items = await Item.find();
        res.status(200).json(items);
    } catch (error) {
        res.status(400).json({ message: 'Error fetching items', error });
    }
});

// 404 error handler
app.use((req, res) => {
    res.status(404).json({ message: 'Resource not found' });
});

// Start the server on port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
