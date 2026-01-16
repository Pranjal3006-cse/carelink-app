const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Route to handle registration
app.post('/register', (req, res) => {
    const data = req.body;
    console.log("📥 New Volunteer Received:", data); // Ye Terminal mein print hoga
    res.json({ message: 'Success! Data received at Backend.' });
});

// Start the server
app.listen(3000, () => {
    console.log("🚀 Server running on port 3000");
});