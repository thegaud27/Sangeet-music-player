console.log("Welcome to Sangeet");
let songIndex= 0;
let audioElement = new Audio('songs/Kahani Suno 2 Kaifi Khalil 320 Kbps.mp3');
let myProgressBar = document.getElementById('myProgressBar');
let masterSongName = document.getElementById('masterSongName');
let gif = document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('SongItem'));

let songs= [
    {songName: "Kahani Suno 2.0", filePath:"songs/Kahani Suno 2 Kaifi Khalil 320 Kbps.mp3", coverPath:"images/kahaniSuno.jpg"},
    {songName: "Kalank" , filePath: "songs/Kalank (Title Track) - Kalank 128 Kbps.mp3", coverPath: "images/kalank.jpg"},
    {songName: "Zaroori tha" , filePath: "songs/Zaroori Tha 2 Rahat Fateh Ali Khan 320 Kbps.mp3", coverPath: "images/zaruri tha.jpg"},
    {songName: "Kaho Na Kaho" , filePath: "songs/Kaho Na Kahowith Dialogue 128 Kbps.mp3", coverPath: "images/Kaho-Na-Kaho-.jpg"},
    {songName: "Maula Mere Maula" , filePath: "songs/Maula Mere Maula Sunset Lounge Mix Anwar 128 Kbps.mp3", coverPath: "images/Maula Mere Maula.jpg"},
    {songName: "Dhara kamar rajaji" , filePath: "songs/Dhara Dhara Tani Kamar Raja Ji_64(BhojpuriPlanet.In).mp3", coverPath: "images/Kamar raja ji.jpg"},
    {songName: "Dabang" , filePath: "songs/Hud Hud Dabangg (PenduJatt.Com.Se).mp3", coverPath: "images/Dabang.jpg"}
]

songItems.forEach((element, i) => {
    element.getElementsByTagName('img')[0].src = songs[i].coverPath;
    element.getElementsByClassName('songName')[0].innerText = songs[i].songName;
});


// handle play pause
masterPlay.addEventListener('click', ()=>{
   if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove("bx-play-circle");
        masterPlay.classList.add("bx-pause-circle");
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove("bx-pause-circle");
        masterPlay.classList.add("bx-play-circle");
         gif.style.opacity = 0;
    }
})


// // PROGRESS BAR
 audioElement.addEventListener("timeupdate", () => {
    //Update seekbar
    progress = parseInt((audioElement.currentTime / audioElement.duration) * 100)
    myProgressBar.value = progress || 0;
});

 myProgressBar.addEventListener("change", () => {
   audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100; //  audioElement.currentTime / duration * 100 = percentage
 });

// buttons 
const makeAllPlays = ()=>{
     Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('bx-pause-circle');
        element.classList.add('bx-play-circle');
        })
}
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        const clickedIndex = parseInt(e.target.id);

        if (songIndex === clickedIndex && !audioElement.paused) {
            audioElement.pause();
            e.target.classList.remove('bx-pause-circle');
            e.target.classList.add('bx-play-circle');

            masterPlay.classList.remove('bx-pause-circle');
            masterPlay.classList.add('bx-play-circle');
            gif.style.opacity = 0;
        }
        else {
            makeAllPlays();

            songIndex = clickedIndex;
            audioElement.src = songs[songIndex].filePath;
            audioElement.currentTime = 0;
            audioElement.play();

            e.target.classList.remove('bx-play-circle');
            e.target.classList.add('bx-pause-circle');

            masterPlay.classList.remove('bx-play-circle');
            masterPlay.classList.add('bx-pause-circle');

            masterSongName.innerText = songs[songIndex].songName;
            gif.style.opacity = 1;
        }
    });
});


// previous and next
document.getElementById('next').addEventListener('click', ()=> {
    if(songIndex>6){
        songIndex = 0
    }
    else {
        songIndex += 1;
    }
     audioElement.src = songs[songIndex].filePath;
     masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove("bx-play-circle");
        masterPlay.classList.add("bx-pause-circle");
})

document.getElementById('previous').addEventListener('click', ()=> {
    if(songIndex <= 0){
        songIndex = songs.length - 1;
    } else {
        songIndex -= 1;
    }

    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove("bx-play-circle");
    masterPlay.classList.add("bx-pause-circle");
});
