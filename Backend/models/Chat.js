const mongoose = require('mongoose');

const ChatSchema = new mongoose.Schema({
    exhibitId: { type: String, required: true },
    visitorName: { type: String, default: 'Anonymous' },
    messages: [{
        sender: { type: String, enum: ['visitor', 'docent'], required: true },
        senderName: { type: String },
        text: { type: String, required: true },
        timestamp: { type: Date, default: Date.now }
    }],
    isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('Chat', ChatSchema);
