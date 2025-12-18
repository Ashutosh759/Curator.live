const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
    visitorName: { type: String, default: 'Anonymous' },
    exhibitId: { type: String },
    rating: { type: Number, min: 1, max: 5 },
    comment: { type: String },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Feedback', FeedbackSchema);
