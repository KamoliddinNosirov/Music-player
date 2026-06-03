const title1 = document.querySelector(".title1")
const title2 = document.querySelector(".title2")
const mainImg = document.querySelector(".imgmusic")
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


const musics = ["Billie Eilish - Lovely", "Yengib o't", "Konsta", "Odamlar nima deydi", "Ramil", "Rauf Faik - метро", "Shoxruh Ergashev"]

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

var index = 0

const changeMusic = (id) => {
    mainImg.setAttribute("src", `./img/${musics[id]}.jpg`)
    audio.setAttribute("src", `./musics/${musics[id]}.mp3`)
    title1.textContent = musics[id]
    title2.textContent = musics[id]
}

changeMusic(index)

function nextMusic() {
    if (index < musics.length - 1) index++
    else index = 0

    changeMusic(index)

    audio.pause()
    audioPlay()
}

function priveMusic() {
    if (index > 0) index--
    else index = musics.length - 1

    changeMusic(index)

    audio.pause()
    audioPlay()
}

nextBtn.addEventListener("click", nextMusic)
priveBtn.addEventListener("click", priveMusic)


function audioPlay() {
    if (audio.paused) {
        audio.play()
        block.classList.add("play")
        play.innerHTML = `<i class="fa-solid fa-circle-pause icon_play stop"></i>`
    } else {
        audio.pause()
        block.classList.remove("play")
        play.innerHTML = `<i class="fa-solid fa-circle-play icon_play stop"></i>`
    }
}

play.addEventListener("click", audioPlay)

const progress = (e) => {
    const duration = e.srcElement.duration
    const currentTime = e.srcElement.currentTime

    if (duration) {
        start.textContent = formatData(duration)
        end.textContent = formatData(currentTime)
    } else {
        start.textContent = "00:00"
        end.textContent = "00:00"
    }


    var audioProgress = (currentTime * 100) / duration;

    progres.style.width = `${audioProgress}%`
}

const formatData = (data) => {
    const minut = Math.floor(data / 60)
    const sekond = Math.floor(data % 60)

    return ` ${minut < 10 ? "0" : ""}${minut} :
    ${sekond < 10 ? "0" : ""}${sekond}`
}

const changeProgress = (e) => {
    const currentPoint = e.offsetX;
    const fullWidth = progressBar.clientWidth

    audio.currentTime = (currentPoint * audio.duration) / fullWidth

}

const changeVolume = () => {
    audio.volume = Number(volume.value)
}

document.addEventListener("keydown", (e) => {
   if (e.key == "ArrowRight") {
        nextMusic()
    } else if (e.key == "ArrowLeft") {
        priveMusic()
    } else if (e.key == " ") {
        audioPlay()
    } else if (e.key == "ArrowDown") {
        const step = 0.05
        audio.volume = Math.max(0, audio.volume - step)
        volume.value = audio.volume
    } else if (e.key == "ArrowUp") {
        const step = 0.05
        audio.volume = Math.min(1, audio.volume + step)
        volume.value = audio.volume
    }
})

volume.addEventListener("input", changeVolume)

audio.addEventListener("timeupdate", progress)

progressBar.addEventListener("click", changeProgress)