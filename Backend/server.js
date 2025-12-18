require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all for now, lock down later
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());

// Routes Placeholder
app.get('/', (req, res) => {
    res.send('CuratorLive API is running');
});

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/exhibits', require('./routes/exhibitRoutes'));
app.use('/api/chats', require('./routes/chatRoutes'));
app.use('/api/feedback', require('./routes/feedbackRoutes'));

const Chat = require('./models/Chat');
const jwt = require('jsonwebtoken');

// Socket.IO Connection
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Join Exhibit Room
    socket.on('joinRoom', ({ exhibitId }) => {
        socket.join(exhibitId);
        console.log(`User ${socket.id} joined room ${exhibitId}`);
    });

    // Visitor sends question
    socket.on('sendMessage', async ({ exhibitId, text, visitorName }) => {
        try {
            let chat = await Chat.findOne({ exhibitId });
            if (!chat) {
                chat = new Chat({ exhibitId, visitorName, messages: [] });
            }
            const msg = { sender: 'visitor', senderName: visitorName, text, timestamp: new Date() };
            chat.messages.push(msg);
            await chat.save();

            // Broadcast to room (including sender)
            io.to(exhibitId).emit('message', msg);
        } catch (e) {
            console.error('Error saving message:', e);
        }
    });

    // Docent replies (Auth required)
    socket.on('docentReply', async ({ exhibitId, text, token }) => {
        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkey123');
            if (decode.user.role !== 'docent') {
                console.log("Unauthorized docent reply attempt");
                return;
            }

            let chat = await Chat.findOne({ exhibitId });
            if (!chat) return;

            const msg = { sender: 'docent', text, timestamp: new Date() };
            chat.messages.push(msg);
            await chat.save();

            io.to(exhibitId).emit('message', msg);
        } catch (e) {
            console.error('Invalid token for docent reply:', e.message);
        }
    });

    // Announcements
    socket.on('sendAnnouncement', ({ message, token }) => {
        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkey123');
            if (decode.user.role !== 'docent') return;

            io.emit('announcement', message);
        } catch (e) {
            console.error("Announcement error:", e.message);
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/curatorlive';

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
