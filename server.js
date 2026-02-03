const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(express.static(path.join(__dirname, 'public')));

// --- 🧠 THE MEME DATABASE (You must populate this!) ---
// Types: 'image', 'video', 'text' (for Comment Section mode)
const memeData = [
  // --- 🧠 THE MEME DATABASE ---
const memeData = [
    // --- 🖼️ STANDARD IMAGES (Classics) ---
    {
        id: 1,
        type: 'image',
        url: 'https://media.giphy.com/media/rpFHSuk2Wxqcw/giphy.gif', 
        taglines: ['distracted boyfriend', 'looking back', 'jealous girlfriend', 'cheating'],
        platform: 'stock photo',
        mode: 'standard'
    },
    {
        id: 2,
        type: 'image',
        url: 'https://media.giphy.com/media/jzn5bBEfrjDXO/giphy.gif',
        taglines: ['this is fine', 'dog in fire', 'burning room'],
        platform: 'webcomic',
        mode: 'standard'
    },
    {
        id: 3,
        type: 'image',
        url: 'https://media.giphy.com/media/l36kU80xPf0ojG0Erg/giphy.gif',
        taglines: ['spider-man pointing', 'spiderman pointing', 'imposter'],
        platform: 'tv',
        mode: 'standard'
    },
    {
        id: 4,
        type: 'image',
        url: 'https://media.giphy.com/media/3o85xnoIXebk3xBBKs/giphy.gif',
        taglines: ['idiot sandwich', 'gordon ramsay', 'hells kitchen'],
        platform: 'tv',
        mode: 'standard'
    },
    {
        id: 5,
        type: 'image',
        url: 'https://media.giphy.com/media/9wLKh6ms5t9qE/giphy.gif',
        taglines: ['doge', 'shiba inu', 'much wow'],
        platform: 'tumblr',
        mode: 'standard'
    },
    {
        id: 6,
        type: 'image',
        url: 'https://media.giphy.com/media/d3mlE7uhX8KFgEmY/giphy.gif',
        taglines: ['roll safe', 'smart guy', 'thinking', 'tapping head'],
        platform: 'youtube',
        mode: 'standard'
    },
    {
        id: 7,
        type: 'image',
        url: 'https://media.giphy.com/media/PkQh1VRNSiey1rGFHj/giphy.gif', // Is this a pigeon
        taglines: ['is this a pigeon', 'butterfly anime', 'android'],
        platform: 'anime',
        mode: 'standard'
    },
    {
        id: 8,
        type: 'image',
        url: 'https://media.giphy.com/media/QMHoU66sBXqqLqYvGO/giphy.gif', // Woman yelling at cat
        taglines: ['woman yelling at cat', 'smudge the cat', 'real housewives'],
        platform: 'twitter',
        mode: 'standard'
    },
    {
        id: 9,
        type: 'image',
        url: 'https://media.giphy.com/media/vNr3DRgdEowsE/giphy.gif', // Success Kid
        taglines: ['success kid', 'fist pump', 'baby beach'],
        platform: 'flickr',
        mode: 'standard'
    },
    {
        id: 10,
        type: 'image',
        url: 'https://media.giphy.com/media/WTMJy88DjdLCfK2i1p/giphy.gif', // Hide the pain Harold
        taglines: ['hide the pain harold', 'harold', 'painful smile'],
        platform: 'stock photo',
        mode: 'standard'
    },

    // --- 🎥 VIDEOS / VINES (GIFs used for seamless looping) ---
    {
        id: 11,
        type: 'video',
        url: 'https://media.giphy.com/media/Ju7l5y9osyymQ/giphy.mp4', 
        taglines: ['rick roll', 'rick astley', 'never gonna give you up'],
        platform: 'youtube',
        mode: 'vine'
    },
    {
        id: 12,
        type: 'video',
        url: 'https://media.giphy.com/media/l41lOKV7Yp89w8YSI/giphy.mp4', // White guy blinking
        taglines: ['white guy blinking', 'drew scanlon', 'blinking guy'],
        platform: 'giant bomb',
        mode: 'vine'
    },
    {
        id: 13,
        type: 'video',
        url: 'https://media.giphy.com/media/FBeSx3itXlUQw/giphy.mp4', // Look at all those chickens
        taglines: ['look at all those chickens', 'chickens'],
        platform: 'vine',
        mode: 'vine'
    },
    {
        id: 14,
        type: 'video',
        url: 'https://media.giphy.com/media/jUwpNzg9IcyrK/giphy.mp4', // Homer backing into bush
        taglines: ['homer hedge', 'backing into bush', 'simpsons'],
        platform: 'tv',
        mode: 'vine'
    },
    {
        id: 15,
        type: 'video',
        url: 'https://media.giphy.com/media/sIV7DIjoMeRK8/giphy.mp4', // Nyan Cat
        taglines: ['nyan cat', 'pop tart cat', 'rainbow cat'],
        platform: 'youtube',
        mode: 'vine'
    },
    {
        id: 16,
        type: 'video',
        url: 'https://media.giphy.com/media/Wr2747CnxwBSqyK6xt/giphy.mp4', // Press F
        taglines: ['press f to pay respects', 'press f', 'call of duty'],
        platform: 'gaming',
        mode: 'vine'
    },
    {
        id: 17,
        type: 'video',
        url: 'https://media.giphy.com/media/j6ZlX8ghxNFRknObVk/giphy.mp4', // Coffin Dance
        taglines: ['coffin dance', 'astronomia', 'pallbearers'],
        platform: 'tiktok',
        mode: 'vine'
    },
    {
        id: 18,
        type: 'video',
        url: 'https://media.giphy.com/media/10fTHeZVQug7hC/giphy.mp4', // What are those
        taglines: ['what are those', 'crocs', 'police officer'],
        platform: 'vine',
        mode: 'vine'
    },
    {
        id: 19,
        type: 'video',
        url: 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.mp4', // Keyboard Cat
        taglines: ['keyboard cat', 'fatso', 'piano cat'],
        platform: 'youtube',
        mode: 'vine'
    },
    {
        id: 20,
        type: 'video',
        url: 'https://media.giphy.com/media/TpXjzjyDdwXPW/giphy.mp4', // Why you always lying
        taglines: ['why you always lying', 'stop lying', 'nicholas fraser'],
        platform: 'vine',
        mode: 'vine'
    },

    // --- 💬 THE COMMENT SECTION (Text Mode) ---
    {
        id: 21,
        type: 'text',
        content: '"Sir, this is a Wendy\'s."',
        taglines: ['wendys', 'sir this is a wendys', 'the office'],
        platform: 'twitter',
        mode: 'comments'
    },
    {
        id: 22,
        type: 'text',
        content: '"The intent is to provide players with a sense of pride and accomplishment."',
        taglines: ['pride and accomplishment', 'ea', 'electronic arts', 'battlefront'],
        platform: 'reddit',
        mode: 'comments'
    },
    {
        id: 23,
        type: 'text',
        content: '"Darude - Sandstorm"',
        taglines: ['darude sandstorm', 'song name', 'twitch chat'],
        platform: 'youtube',
        mode: 'comments'
    },
    {
        id: 24,
        type: 'text',
        content: '"Thanks, Obama."',
        taglines: ['thanks obama', 'obama'],
        platform: 'vine',
        mode: 'comments'
    },
    {
        id: 25,
        type: 'text',
        content: '"Instructions unclear, stuck in ceiling fan."',
        taglines: ['instructions unclear', 'stuck in ceiling fan'],
        platform: 'reddit',
        mode: 'comments'
    },
    {
        id: 26,
        type: 'text',
        content: '"Covfefe"',
        taglines: ['covfefe', 'trump', 'typo'],
        platform: 'twitter',
        mode: 'comments'
    },
    {
        id: 27,
        type: 'text',
        content: '"Am I the Asshole?"',
        taglines: ['aita', 'am i the asshole', 'am i the ahole'],
        platform: 'reddit',
        mode: 'comments'
    },
    {
        id: 28,
        type: 'text',
        content: '"Sco pa tu manaa"',
        taglines: ['sco pa tu manaa', 'scopatumanaa'],
        platform: 'twitter',
        mode: 'comments'
    },
    {
        id: 29,
        type: 'text',
        content: '"Who is she?"',
        taglines: ['who is she', 'honey villain', 'super villain'],
        platform: 'tiktok',
        mode: 'comments'
    },
    {
        id: 30,
        type: 'text',
        content: '"Nobody: \nAbsolutely Nobody: \nMe:"',
        taglines: ['nobody', 'useless nobody', 'absolutely nobody'],
        platform: 'youtube',
        mode: 'comments'
    }
];
];

// --- GAME STATE MANAGEMENT ---
const rooms = {};

function generateRoomCode() {
    return Math.random().toString(36).substring(2, 6).toUpperCase();
}

function getNextMeme(mode) {
    // Filter memes based on mode (simplified logic)
    let pool = memeData;
    if (mode === 'vine') pool = memeData.filter(m => m.type === 'video');
    if (mode === 'comments') pool = memeData.filter(m => m.type === 'text');
    
    return pool[Math.floor(Math.random() * pool.length)];
}

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Create Room
    socket.on('createRoom', ({ name, avatar }) => {
        const code = generateRoomCode();
        rooms[code] = {
            players: {},
            state: 'lobby', // lobby, playing, results
            currentRound: 0,
            maxRounds: 5,
            mode: 'standard', // standard, deepfried, vine, comments
            scores: {},
            currentMeme: null
        };
        rooms[code].players[socket.id] = { name, avatar, score: 0, host: true };
        socket.join(code);
        socket.emit('roomCreated', code);
        io.to(code).emit('updatePlayerList', Object.values(rooms[code].players));
    });

    // Join Room
    socket.on('joinRoom', ({ code, name, avatar }) => {
        if (rooms[code] && rooms[code].state === 'lobby') {
            rooms[code].players[socket.id] = { name, avatar, score: 0, host: false };
            socket.join(code);
            socket.emit('roomJoined', code);
            io.to(code).emit('updatePlayerList', Object.values(rooms[code].players));
        } else {
            socket.emit('error', 'Room not found or game already started');
        }
    });

    // Start Game
    socket.on('startGame', ({ code, selectedMode }) => {
        if (rooms[code] && rooms[code].players[socket.id].host) {
            rooms[code].mode = selectedMode;
            rooms[code].state = 'playing';
            startRound(code);
        }
    });

    // Submit Guess
    socket.on('submitGuess', ({ code, guess, type }) => {
        // type is 'tagline' or 'platform'
        const room = rooms[code];
        if (!room || !room.currentMeme) return;

        const player = room.players[socket.id];
        const meme = room.currentMeme;
        let points = 0;

        // Simple fuzzy matching
        if (type === 'tagline') {
            if (meme.taglines.some(t => guess.toLowerCase().includes(t))) {
                points = 1000; // Base points
                // Speed bonus logic could go here
            }
        } else if (type === 'platform') {
            if (guess.toLowerCase() === meme.platform.toLowerCase()) {
                points = 500;
            }
        }

        player.score += points;
        // Notify player of points (could be silent or explicit)
        socket.emit('guessFeedback', points > 0 ? 'Correct!' : 'Wrong!');
    });
});

function startRound(code) {
    const room = rooms[code];
    if (!room) return;

    if (room.currentRound >= room.maxRounds) {
        io.to(code).emit('gameOver', Object.values(room.players));
        delete rooms[code];
        return;
    }

    room.currentRound++;
    room.currentMeme = getNextMeme(room.mode);
    
    // Set timer based on mode
    let timeLimit = room.mode === 'vine' ? 7 : 15;

    io.to(code).emit('newRound', {
        meme: room.currentMeme,
        mode: room.mode,
        time: timeLimit,
        round: room.currentRound
    });

    // End round timer
    setTimeout(() => {
        io.to(code).emit('roundEnd', { answer: room.currentMeme });
        
        // Brief pause before next round
        setTimeout(() => {
            startRound(code);
        }, 5000);
    }, timeLimit * 1000);
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));