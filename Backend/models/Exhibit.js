const mongoose = require('mongoose');

const ExhibitSchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { type: String, required: true, unique: true }, // e.g. "Room 101"
    description: { type: String, required: true },
    imageUrl: { type: String }, // For multimedia
    videoUrl: { type: String },
    history: { type: String },
    facts: [String]
});

module.exports = mongoose.model('Exhibit', ExhibitSchema);
