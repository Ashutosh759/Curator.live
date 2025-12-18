const express = require('express');
const router = express.Router();
const Chat = require('../models/Chat');

// Get Chat history by Exhibit ID
router.get('/:exhibitId', async (req, res) => {
    try {
        const chat = await Chat.findOne({ exhibitId: req.params.exhibitId });
        if (!chat) {
            // Return empty messages if no chat exists yet
            return res.json({ messages: [] });
        }
        res.json(chat);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
