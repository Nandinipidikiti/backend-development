const dns = require('dns');
dns.setServers(['8.8.8.8']);
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const urlRoutes = require('./routes/urlRoutes');

const app = express();

app.use(express.json());

app.use('/', urlRoutes);

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('MongoDB connected successfully');

        app.listen(5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch((error) => {
        console.log('MongoDB connection error:', error);
    });
