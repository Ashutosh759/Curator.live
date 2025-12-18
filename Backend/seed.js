const mongoose = require('mongoose');
const Exhibit = require('./models/Exhibit');
require('dotenv').config();

const exhibits = [
    {
        name: 'American Portraits',
        location: 'Zone B',
        description: 'A collection of American portraits spanning from the colonial period to modern times, showcasing the evolution of style and identity.',
        imageUrl: '', // Will be handled on frontend via asset mapping or could be a placeholder
        history: 'Portraiture in the United States has a rich history, reflecting the changing social and political landscape of the nation.',
        facts: ['Features works by Gilbert Stuart', 'Includes the famous "Lansdowne" portrait of Washington']
    },
    {
        name: 'Sculpture Garden',
        location: 'Zone C',
        description: 'An outdoor gallery featuring contemporary and classical sculptures set amidst beautifully landscaped gardens.',
        imageUrl: '',
        history: 'The garden was established in the 1960s to bring art into the open air.',
        facts: ['Contains over 30 sculptures', 'Designed by a famous landscape architect']
    },
    {
        name: 'Italian Gothic Art',
        location: 'Zone D',
        description: 'Discover the rich heritage of Italian Gothic art, featuring religious paintings, altarpieces, and sculpture from the 13th to 15th centuries.',
        imageUrl: '',
        history: 'The Gothic period in Italy was a time of great artistic transition.',
        facts: ['Characterized by emotion and naturalism', 'Includes works by Giotto']
    },
    {
        name: 'Ancient Artifacts',
        location: 'Zone A',
        description: 'A remarkable collection of artifacts from ancient civilizations, including pottery, tools, and ceremonial objects.',
        imageUrl: '',
        history: 'These artifacts date back thousands of years.',
        facts: ['Includes Sumerian tablets', 'Features Egyptian amulets']
    },
    {
        name: 'Fossil Collection',
        location: 'Zone E',
        description: 'Explore prehistoric life through an extensive collection of fossils, from dinosaurs to ancient plants.',
        imageUrl: '',
        history: 'This collection was started in the 19th century.',
        facts: ['Has a T-Rex tooth', 'Oldest fossil is 500 million years old']
    },
    {
        name: 'Alexander Calder Tower',
        location: 'Zone F',
        description: 'A dedicated space for the kinetic sculptures and mobiles of Alexander Calder.',
        imageUrl: '',
        history: 'Calder is known for inventing the mobile.',
        facts: ['The tower features a 20ft mobile', 'Shows his wire sculptures']
    }
];

const seedDB = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/curatorlive';
        await mongoose.connect(uri);
        console.log('Connected to MongoDB');

        await Exhibit.deleteMany({});
        await Exhibit.insertMany(exhibits);

        console.log('Data seeded successfully');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
