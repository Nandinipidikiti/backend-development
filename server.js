const express = require('express');
const mongoose = require('mongoose');
const crypto = require('crypto');
const dotenv = require('dotenv');
const Url = require('./models/Url');
dotenv.config();
mongoose.connect(process.env.MONGODB_URL)
.then(() => {
    console.log('db connected');
})
.catch((err) => {
    console.log(err);
});
const app = express();
app.use(express.json());
app.get('/',(req,res) => {
    res.send('hello');
})
app.post('/shorten', async (req, res) => {
    try {
        const { originalUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({
                message: 'URL is required'
            });
        }

        const shortCode = crypto.randomBytes(4).toString('hex');

        const newUrl = new Url({
            originalUrl: originalUrl,
            shortCode: shortCode
        });

        await newUrl.save();

        res.status(201).json({
            shortUrl: `http://localhost:3000/${shortCode}`
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// GET route - Redirect
app.get('/:shortcode', async (req, res) => {
    try {
        const shortcode = req.params.shortcode;

        const url = await Url.findOne({
            shortCode: shortcode
        });

        if (!url) {
            return res.status(404).send('URL not found');
        }

        res.redirect(url.originalUrl);

    } catch (err) {
        res.status(500).send('Server error');
    }
});
app.listen(3000,() => {
    console.log('server started');
})