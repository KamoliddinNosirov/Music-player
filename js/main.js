const title1 = document.querySelector(".title1")
const title2 = document.querySelector(".title2")
const img = document.querySelector(".imgmusic")
const nextBtn = document.querySelector(".right")
const priveBtn = document.querySelector(".left")
const play = document.querySelector(".playbtn")
const audio = document.querySelector(".audio")
const block = document.querySelector(".block")
const start = document.querySelector(".start")
const end = document.querySelector(".end")
const progres = document.querySelector(".line")
const progressBar = document.querySelector(".box")
const volume = document.querySelector("#volume")
const ovoz = document.querySelector("#ovoz")
const aboutme = document.querySelector("#aboutme")
const modal = document.querySelector("#modalclass")
const menu = document.querySelector("#menuclass")
const modal2 = document.querySelector(".modal2")
const modal_info = document.querySelector(".modal_info")
const h3tag = document.querySelector("#h3class")

const musics = [
    "Ramil",
    "Billie Eilish - Lovely",
    "Konsta",
    "Shoxruh Ergashev",
    "Rauf Faik - метро",
    "Odamlar nima deydi",
    "Yengib  ot",
    "Elmurod Haqnazarov "
];

menu.addEventListener("click", ()=>{
    modal.classList.toggle("active")
    modal2.classList.remove("active")
})

aboutme.addEventListener("click", ()=>{
    modal2.classList.toggle("active")
    modal.classList.remove("active")
})

musics.forEach((e)=>{
    modal_info.innerHTML +=`
    <h3 id="h3class"> <i class="fa-solid fa-music"></i>${e}</h3>
    `
})


var index = 3


const writeData = (id) => {
    title1.textContent = musics[id]
    title2.textContent = musics[id]
    img.setAttribute("src", `/img/${musics[id]}.jpg`)
    audio.setAttribute("src", `../musics/${musics[id]}.mp3`)
}

writeData(index)

const nextMusic = () => {
    if (index == 3) {
        index = 0
    } else {
        index++
    }
    writeData(index)
    audio.play()
    block.classList.add("play")
    play.innerHTML = `<i class="fa-solid fa-circle-pause icon_play stop"></i>`
}

nextBtn.addEventListener("click", nextMusic)

const priveMusic = () => {
    if (index == 0) {
        index = 3
    } else {
        index--
    }
    writeData(index)
    audio.play()
    block.classList.add("play")
    play.innerHTML = `<i class="fa-solid fa-circle-pause icon_play stop"></i>`
}

priveBtn.addEventListener("click", priveMusic)


play.addEventListener("click", () => {
    audio.play()
    block.classList.toggle("play")
    if (block.classList.contains("play")) {
        play.innerHTML = `<i class="fa-solid fa-circle-pause icon_play stop"></i>`
    } else {
        play.innerHTML = `<i class="fa-solid fa-circle-play icon_play stop"></i>`
        audio.pause()
    }
})


const progress = (e) => {
    console.log();
    var currentTime = e.srcElement.currentTime
    var duration = e.srcElement.duration

    var min = Math.floor(duration / 60)
    var secund = Math.floor(duration % 60)

    if (min && secund) {
        end.textContent = `${min < 10 ? "0" + min : min}:${secund < 10 ? "0" + secund : secund}`
    } else {
        end.textContent = "00:00"
    }

    var startMin = Math.floor(currentTime / 60)
    var startSecund = Math.floor(currentTime % 60)

    start.textContent = `${startMin < 10 ? "0" + startMin : startMin}:${startSecund < 10 ? "0" + startSecund : startSecund}`


    const procent = currentTime * 100 / duration

    progres.style.width = `${procent}%`

}

const setProgress = (e) => {
    const width = progressBar.offsetWidth;
    const widthX = e.offsetX;
    const duration = audio.duration

    audio.currentTime = widthX * duration / width
}

const changeVolume = () => {
    audio.volume = volume.value
}

document.addEventListener("keydown", (e) => {
    if (e.key == "ArrowRight") {
        nextMusic()
    } else if (e.key == "ArrowLeft") {
        priveMusic()
    } else if (e.key == " ") {
        audio.play()
        block.classList.toggle("play")
        if (block.classList.contains("play")) {
            play.innerHTML = `<i class="fa-solid fa-circle-pause icon_play stop"></i>`
        } else {
            play.innerHTML = `<i class="fa-solid fa-circle-play icon_play stop"></i>`
            audio.pause()
        }
    }
})

audio.addEventListener("timeupdate", progress);
audio.addEventListener("ended", nextMusic);
progressBar.addEventListener("click", setProgress);
volume.addEventListener("input", changeVolume);


