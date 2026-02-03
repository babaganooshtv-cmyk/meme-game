const socket = io();
let myAvatar = `https://api.dicebear.com/7.x/fun-emoji/svg?seed=${Math.random()}`;
let myRoom = '';

// DOM Elements
const screens = document.querySelectorAll('.screen');
const avatarImg = document.getElementById('my-avatar');
const btnRandomAvatar = document.getElementById('randomize-avatar');
const btnCreate = document.getElementById('btn-create');
const btnJoin = document.getElementById('btn-join');
const btnStart = document.getElementById('btn-start');
const btnSubmit = document.getElementById('btn-submit');

// --- NAVIGATION ---
function showScreen(id) {
    screens.forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// --- AVATAR LOGIC ---
btnRandomAvatar.addEventListener('click', () => {
    const seed = Math.random().toString(36).substring(7);
    myAvatar = `https://api.dicebear.com/7.x/fun-emoji/svg?seed=${seed}`;
    avatarImg.src = myAvatar;
});

// --- ROOM LOGIC ---
btnCreate.addEventListener('click', () => {
    const name = document.getElementById('username').value || 'Anon';
    socket.emit('createRoom', { name, avatar: myAvatar });
});

btnJoin.addEventListener('click', () => {
    const name = document.getElementById('username').value || 'Anon';
    const code = document.getElementById('room-code-input').value.toUpperCase();
    socket.emit('joinRoom', { code, name, avatar: myAvatar });
});

socket.on('roomCreated', (code) => {
    myRoom = code;
    document.getElementById('display-room-code').innerText = code;
    document.getElementById('host-controls').classList.remove('hidden');
    document.getElementById('waiting-msg').classList.add('hidden');
    showScreen('lobby-screen');
});

socket.on('roomJoined', (code) => {
    myRoom = code;
    document.getElementById('display-room-code').innerText = code;
    showScreen('lobby-screen');
});

socket.on('updatePlayerList', (players) => {
    const list = document.getElementById('player-list');
    list.innerHTML = players.map(p => `
        <div class="player-card">
            <img src="${p.avatar}" width="40"><br>
            <strong>${p.name}</strong><br>
            ${p.score} pts
        </div>
    `).join('');
});

// --- GAME LOGIC ---
btnStart.addEventListener('click', () => {
    const mode = document.getElementById('game-mode').value;
    socket.emit('startGame', { code: myRoom, selectedMode: mode });
});

socket.on('newRound', ({ meme, mode, time, round }) => {
    showScreen('game-screen');
    document.getElementById('round-count').innerText = round;
    document.getElementById('guess-tagline').value = '';
    document.getElementById('guess-platform').value = '';
    document.getElementById('feedback-msg').innerText = '';

    const container = document.getElementById('meme-container');
    container.innerHTML = ''; // Clear previous

    // Handle Content Type
    let element;
    if (meme.type === 'image') {
        element = document.createElement('img');
        element.src = meme.url;
    } else if (meme.type === 'video') {
        element = document.createElement('video');
        element.src = meme.url;
        element.autoplay = true;
        element.loop = true;
        element.muted = true;
    } else if (meme.type === 'text') {
        element = document.createElement('div');
        element.innerText = meme.content;
        element.style.color = 'white';
        element.style.padding = '20px';
        element.style.fontSize = '1.5rem';
    }

    if (element) {
        element.className = 'meme-content';
        // Apply Deep Fried Filter if mode selected
        if (mode === 'deepfried') {
            element.classList.add('deep-fried');
        }
        container.appendChild(element);
    }

    // Timer Animation
    const fill = document.getElementById('timer-fill');
    fill.style.transition = 'none';
    fill.style.width = '100%';
    setTimeout(() => {
        fill.style.transition = `width ${time}s linear`;
        fill.style.width = '0%';
    }, 100);
});

btnSubmit.addEventListener('click', () => {
    const tagline = document.getElementById('guess-tagline').value;
    const platform = document.getElementById('guess-platform').value;

    if (tagline) socket.emit('submitGuess', { code: myRoom, guess: tagline, type: 'tagline' });
    if (platform) socket.emit('submitGuess', { code: myRoom, guess: platform, type: 'platform' });
    
    document.getElementById('feedback-msg').innerText = "Submitted...";
});

socket.on('guessFeedback', (msg) => {
    document.getElementById('feedback-msg').innerText = msg;
    document.getElementById('feedback-msg').style.color = msg === 'Correct!' ? '#00b894' : '#ff7675';
});

socket.on('gameOver', (players) => {
    showScreen('results-screen');
    // Sort by score
    players.sort((a, b) => b.score - a.score);
    document.getElementById('final-scoreboard').innerHTML = players.map((p, i) => `
        <div style="font-size: 1.5rem; margin: 10px;">
            #${i+1} ${p.name}: ${p.score} pts
        </div>
    `).join('');
});