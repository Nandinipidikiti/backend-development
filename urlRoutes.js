
const express = require('express');
const router = express.Router();

const Url = require('../models/Url');
const crypto = require('crypto');

// Create short URL
router.post('/shorten', async (req, res) => {
    try {
        const { originalUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({
                message: 'Original URL is required'
            });
        }

        const shortCode = crypto.randomBytes(4).toString('hex');

        const newUrl = new Url({
            originalUrl,
            shortCode
        });

        await newUrl.save();

        res.status(201).json({
            message: 'Short URL created successfully',
            shortCode,
            shortUrl: `http://localhost:5000/${shortCode}`
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Redirect to original URL
router.get('/:shortCode', async (req, res) => {
    try {
        const url = await Url.findOne({
            shortCode: req.params.shortCode
        });

        if (!url) {
            return res.status(404).json({
                message: 'URL not found'
            });
        }

        res.redirect(url.originalUrl);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
