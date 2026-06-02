const express = require('express');
const cors = require('cors');
const axios = require('axios'); // We'll need to install axios or use fetch

const app = express();
const PORT = 8000;

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

const SPRING_BOOT_URL = 'http://localhost:8081';
const NODE_SERVICE_URL = 'http://localhost:5000';

app.get('/', (req, res) => {
    res.json({ message: 'API Gateway Running (Node.js)' });
});

app.get('/users', async (req, res) => {
    try {
        // dynamic import of node-fetch since it's ESM in latest versions, or we can just use native fetch in Node 18+
        const response = await fetch(`${SPRING_BOOT_URL}/auth/users`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: 'Error connecting to Spring Boot' });
    }
});

app.post('/register', async (req, res) => {
    try {
        const response = await fetch(`${SPRING_BOOT_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: 'Error connecting to Spring Boot' });
    }
});

app.post('/login', async (req, res) => {
    try {
        const response = await fetch(`${SPRING_BOOT_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: 'Error connecting to Spring Boot' });
    }
});

app.get('/articles', async (req, res) => {
    try {
        const response = await fetch(`${NODE_SERVICE_URL}/articles`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: 'Error connecting to Node News Service' });
    }
});

app.post('/articles', async (req, res) => {
    try {
        const response = await fetch(`${NODE_SERVICE_URL}/articles`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: 'Error connecting to Node News Service' });
    }
});

app.listen(PORT, () => {
    console.log(`API Gateway listening on port ${PORT}`);
});
