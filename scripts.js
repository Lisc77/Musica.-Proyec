// SOLO MÚSICA FM
// JavaScript para interacciones de la página y reproductor web.

// Coloca aquí la URL real del streaming de tu radio.
// Ejemplo: "https://tu-servidor.com/stream.mp3"
const RADIO_STREAM_URL = "";

const audio = document.getElementById("radioAudio");
const btnPlay = document.getElementById("btnPlay");
const btnHeroPlay = document.getElementById("btnHeroPlay");
const btnNavbarPlay = document.getElementById("btnNavbarPlay");
const btnVolume = document.getElementById("btnVolume");
const btnNext = document.getElementById("btnNext");
const playerStatus = document.getElementById("playerStatus");
const audioProgress = document.getElementById("audioProgress");
const currentSong = document.getElementById("currentSong");
const contactForm = document.getElementById("contactForm");
const contactAlert = document.getElementById("contactAlert");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

function updatePlayButton() {
  if (audio.paused) {
    btnPlay.innerHTML = '<i class="bi bi-play-fill fs-3"></i>';
    playerStatus.textContent = "Listo para reproducir";
  } else {
    btnPlay.innerHTML = '<i class="bi bi-pause-fill fs-3"></i>';
    playerStatus.textContent = "Reproduciendo en vivo";
  }
}

function playRadio() {
  if (!RADIO_STREAM_URL) {
    playerStatus.textContent = "Agrega la URL del streaming en scripts.js";
    return;
  }

  audio.src = RADIO_STREAM_URL;

  audio.play()
    .then(() => {
      currentSong.textContent = "Radio en vivo";
      updatePlayButton();
    })
    .catch(() => {
      playerStatus.textContent = "No se pudo iniciar el streaming";
    });
}

function toggleRadio() {
  if (!RADIO_STREAM_URL) {
    playerStatus.textContent = "Agrega la URL del streaming en scripts.js";
    return;
  }

  if (audio.paused) {
    if (!audio.src || audio.src === window.location.href) {
      audio.src = RADIO_STREAM_URL;
    }

    audio.play()
      .then(() => {
        currentSong.textContent = "Radio en vivo";
        updatePlayButton();
      })
      .catch(() => {
        playerStatus.textContent = "No se pudo iniciar el streaming";
      });
  } else {
    audio.pause();
    updatePlayButton();
  }
}

btnPlay.addEventListener("click", toggleRadio);
btnHeroPlay.addEventListener("click", toggleRadio);
btnNavbarPlay.addEventListener("click", toggleRadio);

btnVolume.addEventListener("click", () => {
  audio.muted = !audio.muted;

  btnVolume.innerHTML = audio.muted
    ? '<i class="bi bi-volume-mute-fill"></i>'
    : '<i class="bi bi-volume-up-fill"></i>';
});

btnNext.addEventListener("click", () => {
  playerStatus.textContent = "La radio en vivo controla automáticamente la siguiente canción.";
});

audio.addEventListener("play", updatePlayButton);
audio.addEventListener("pause", updatePlayButton);

audio.addEventListener("timeupdate", () => {
  if (audio.duration && Number.isFinite(audio.duration)) {
    const percentage = (audio.currentTime / audio.duration) * 100;
    audioProgress.style.width = `${percentage}%`;
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  contactAlert.classList.remove("d-none");
  contactForm.reset();

  setTimeout(() => {
    contactAlert.classList.add("d-none");
  }, 5000);
});

document.getElementById("btnShowAllPrograms").addEventListener("click", () => {
  document.getElementById("programas").scrollIntoView({
    behavior: "smooth"
  });
});
