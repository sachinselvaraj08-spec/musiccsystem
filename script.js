const songs = [
    {title:"Dream", artist:"Unknown", src:"music/song1.mp3", cover:"C:\Users\varsh\OneDrive\Desktop\music playing system\img\cover1.jpg.jpeg"},
    {title:"Relax", artist:"Unknown", src:"music/song2.mp3", cover:"C:\Users\varsh\OneDrive\Desktop\music playing system\img\cover2.webp"}
];

let index = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const playBtn = document.getElementById("playBtn");
const card = document.querySelector(".music-card");

loadSong(index);

function loadSong(i){
    title.innerText = songs[i].title;
    artist.innerText = songs[i].artist;
    audio.src = songs[i].src;
    cover.src = songs[i].cover;
}

function playPause(){
    if(audio.paused){
        audio.play();
        playBtn.innerText = "⏸";
        card.classList.add("playing");
    } else {
        audio.pause();
        playBtn.innerText = "▶";
        card.classList.remove("playing");
    }
}

function nextSong(){
    index = (index + 1) % songs.length;
    loadSong(index);
    audio.play();
    card.classList.add("playing");
    playBtn.innerText = "⏸";
}

function prevSong(){
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    audio.play();
    card.classList.add("playing");
    playBtn.innerText = "⏸";
}

audio.addEventListener("timeupdate", () => {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = percent + "%";
});

document.getElementById("progressContainer").addEventListener("click", e => {
    const width = e.target.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
});

