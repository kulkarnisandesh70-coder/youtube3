var arr = [
    {
        songName: "pehele bhi mein",
        url: "./songs/pehele bhi mein.mp3",
        img: "./images/pehele bhi mein.jpg"
    },

    {
        songName: "Jale 2",
        url: "./songs/jale.mp3",
        img: "./images/jale.jpg"
    },

    {
        songName: "Ram Siya Ram",
        url: "./songs/ram siya ram.mp3",
        img: "./images/ram.jpg"
    },

    {
        songName: "Arjan Vailly",
        url: "./songs/Arjan vaillyne.mp3",
        img: "./images/animal.jpg"
    }
];

// var allSongs = document.querySelector("#all-songs");
// var poster = document.querySelector("#left");

// var play = document.querySelector("#play");
// var backward = document.querySelector("#backward");
// var forward = document.querySelector("#forward");

// var audio = new Audio();
// var selectedSong = 0;
// var flag = 0;

// function mainFunction() {
//     var clutter = "";

    arr.forEach(function (elem, index) {
        clutter += `
        <div class="song-card" id="${index}">
            <div class="part1">
                <img src="${elem.images}" alt="">
                <h2>${elem.songs}</h2>
            </div>
            <h6>3:56</h6>
        </div>`;
    });

//     allSongs.innerHTML = clutter;

//     audio.src = arr[selectedSong].url;
//     poster.style.backgroundImage = `url(${arr[selectedSong].img})`;
// }

// mainFunction();

// allSongs.addEventListener("click", function (dets) {
//     let card = dets.target.closest(".song-card");

//     if (card) {
//         selectedSong = Number(card.id);

//         audio.src = arr[selectedSong].url;
//         poster.style.backgroundImage = `url(${arr[selectedSong].img})`;

//         play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
//         flag = 1;
//         audio.play();
//     }
// });

// play.addEventListener("click", function () {
//     if (flag === 0) {
//         audio.play();
//         play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
//         flag = 1;
//     } else {
//         audio.pause();
//         play.innerHTML = `<i class="ri-play-mini-fill"></i>`;
//         flag = 0;
//     }
// });

// forward.addEventListener("click", function () {
//     if (selectedSong < arr.length - 1) {
//         selectedSong++;

//         audio.src = arr[selectedSong].url;
//         poster.style.backgroundImage = `url(${arr[selectedSong].img})`;

//         audio.play();
//         play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
//         flag = 1;
//     }
// });

// backward.addEventListener("click", function () {
//     if (selectedSong > 0) {
//         selectedSong--;

//         audio.src = arr[selectedSong].url;
//         poster.style.backgroundImage = `url(${arr[selectedSong].img})`;

//         audio.play();
//         play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
//         flag = 1;
//     }
// });

// audio.addEventListener("ended", function () {
//     if (selectedSong < arr.length - 1) {
//         selectedSong++;

//         audio.src = arr[selectedSong].url;
//         poster.style.backgroundImage = `url(${arr[selectedSong].img})`;

//         audio.play();
//     } else {
//         play.innerHTML = `<i class="ri-play-mini-fill"></i>`;
//         flag = 0;
//     }
// });