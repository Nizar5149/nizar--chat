const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

let onlineUsers = 0;

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
    onlineUsers++;
    io.emit('updateUserCount', onlineUsers);

    socket.on('chatMessage', (msg) => {
        io.emit('chatMessage', `💬 User: ${msg}`);
    });

    socket.on('signal', (data) => {
        socket.broadcast.emit('signal', data);
    });

    socket.on('disconnect', () => {
        onlineUsers--;
        io.emit('updateUserCount', onlineUsers);
    });
});

server.listen(8080, () => {
    console.log('Nizar Private Server khddam f port 8080...');
});
