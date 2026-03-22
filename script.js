const audio = document.getElementById('hymnAudio');
const lyricsContainer = document.getElementById('lyricsContainer');
const playBtn = document.getElementById('playBtn');
const progressBar = document.getElementById('progressBar');
const timeCurrent = document.getElementById('timeCurrent');
const timeTotal = document.getElementById('timeTotal');
const volumeSlider = document.getElementById('volumeSlider');

// timestamp for lyric sync
const lyricsData = [
    { time: 13, text: "Sintang Paaralan" },
    { time: 15, text: "Tanglaw ka ng bayan" },
    { time: 18.5, text: "Pandayan ng isip ng kabataan" },
    { time: 24, text: "Kami ay dumating nang salat sa yaman" },
    { time: 29, text: "Hanap na dunong ay iyong alay" },
    { time: 35, text: "Ang layunin mong makatao" },
    { time: 41, text: "Dinarangal ang Pilipino" },
    { time: 47, text: "Ang iyong aral, diwa, adhikang taglay" },
    { time: 53, text: "PUP, aming gabay" },
    { time: 56, text: "Paaralang dakila" },
    { time: 62, text: "PUP, pinagpala" },
    { time: 68, text: "Gagamitin ang karunungan" },
    { time: 74.5, text: "Mula sa iyo, para sa bayan" },
    { time: 81, text: "Ang iyong aral, diwa, adhikang taglay" },
    { time: 86, text: "PUP, aming gabay" },
    { time: 89.5, text: "Paaralang dakila" },
    { time: 95, text: "PUP, pinagpala" }
];

// time duration translator (mins:secs format)
function formatTime(s) {
    if (isNaN(s)) return "0:00";
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}
// waiting for metadata
audio.onloadedmetadata = () => { 
    timeTotal.innerText = formatTime(audio.duration); 
};

// lyrics movement
lyricsData.forEach((line, i) => {
    const p = document.createElement('p');
    p.innerText = line.text;
    p.classList.add('lyric-line');
    p.id = `line-${i}`;
    p.onclick = () => { 
        audio.currentTime = line.time; 
        audio.play(); 
        playBtn.innerText = "⏸";
    };
    lyricsContainer.appendChild(p);
});

// progress bar and lyric sync
audio.addEventListener('timeupdate', () => {
    const ct = audio.currentTime; //updates the present/playing time duration of the song
    timeCurrent.innerText = formatTime(ct);
    
    if (audio.duration) {
        progressBar.value = (ct / audio.duration) * 100; //to get the value for the progress bar
    }

    let activeIndex = -1; //starts with a blank line/lyric
    lyricsData.forEach((line, i) => { if (ct >= line.time) activeIndex = i; }); //sync of the lyrics to the audio

    if (activeIndex !== -1) {
        document.querySelectorAll('.lyric-line').forEach(l => l.classList.remove('active')); //css style for the spotlight effect of active lyric
        const activeEl = document.getElementById(`line-${activeIndex}`);
        if (activeEl) {
            activeEl.classList.add('active');
            activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

// play button
playBtn.onclick = () => {
    if (audio.paused) { 
        audio.play(); 
        playBtn.innerText = "⏸"; 
    } else { 
        audio.pause(); 
        playBtn.innerText = "▶"; 
    }
};

// start & end buttons
document.getElementById('prevBtn').onclick = () => { audio.currentTime = 0; };
document.getElementById('nextBtn').onclick = () => { audio.currentTime = audio.duration; };

// progress bar slide
progressBar.oninput = () => { 
    audio.currentTime = (progressBar.value / 100) * audio.duration; 
};

// volume slider
volumeSlider.oninput = () => { 
    audio.volume = volumeSlider.value; 
};

// keyboard shortcut keys
document.addEventListener('keydown', (e) => {
    
    if (e.code === 'Space') {
        e.preventDefault(); 
        playBtn.click(); 
    }
    
    if (e.code === 'ArrowLeft') {
        audio.currentTime = Math.max(0, audio.currentTime - 5);
    }
    
    if (e.code === 'ArrowRight') {
        audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
    }
});