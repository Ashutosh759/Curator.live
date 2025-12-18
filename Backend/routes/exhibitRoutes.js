const express = require('express');
const router = express.Router();
const Exhibit = require('../models/Exhibit');
const auth = require('../middleware/authMiddleware');

// Get All Exhibits
router.get('/', async (req, res) => {
    try {
        const exhibits = await Exhibit.find();
        res.json(exhibits);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Get Single Exhibit
router.get('/:id', async (req, res) => {
    try {
        const exhibit = await Exhibit.findById(req.params.id);
        if (!exhibit) return res.status(404).json({ msg: 'Exhibit not found' });
        res.json(exhibit);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Create Exhibit (Protected)
router.post('/', auth, async (req, res) => {
    try {
        const newExhibit = new Exhibit(req.body);
        const exhibit = await newExhibit.save();
        res.json(exhibit);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
