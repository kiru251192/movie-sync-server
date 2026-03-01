const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "http://localhost:5173" } // Matches your React URL
});

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Listen for sync events from any user
    socket.on('send_video_action', (data) => {
        // Broadcast the action (play/pause/seek) to everyone else
        socket.broadcast.emit('receive_video_action', data);
    });

    socket.on('disconnect', () => console.log('User disconnected'));
});

server.listen(3001, () => console.log("SERVER RUNNING ON PORT 3001"));