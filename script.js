// CodeAlpha Task 4 - Music Player
//
// No music is bundled with this project. There are two ways to add songs:
//   1. In the page: press "Add songs" and pick audio files from your device.
//   2. In the code: put files in /audio and add one line per file to TRACKS below, e.g.
//        { title: 'Song name', artist: 'Artist name', file: 'audio/song.mp3' },
// Only add music you have the right to use.
const TRACKS = [];

// Cover colours, used in turn for each track
const COVER_COLORS = [['#38bdf8', '#6366f1'], ['#34d399', '#0e7490'], ['#f472b6', '#7c3aed'], ['#fbbf24', '#ea580c']];

const audio = document.getElementById('audio');
const cover = document.getElementById('cover');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const seek = document.getElementById('seek');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const volume = document.getElementById('volume');
const volumeIcon = document.getElementById('volumeIcon');
const autoplay = document.getElementById('autoplay');
const playlistEl = document.getElementById('playlist');
const emptyEl = document.getElementById('empty');
const fileInput = document.getElementById('fileInput');

let index = 0;
let seeking = false; // true while the user drags the progress bar

// 75 seconds -> "1:15"
function formatTime(seconds) {
  if (!isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

// ---- Playlist ----
function buildPlaylist() {
  playlistEl.innerHTML = '';
  const hasTracks = TRACKS.length > 0;
  emptyEl.hidden = hasTracks;
  [playBtn, prevBtn, nextBtn, seek].forEach((control) => { control.disabled = !hasTracks; });

  TRACKS.forEach((track, i) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.className = 'track';
    button.dataset.index = i;

    const name = document.createElement('span');
    name.textContent = track.title;
    const artist = document.createElement('small');
    artist.textContent = track.artist;
    name.appendChild(artist);

    const length = document.createElement('span');
    length.className = 'len';
    length.textContent = track.length || '--:--';

    button.append(name, length);
    item.appendChild(button);
    playlistEl.appendChild(item);

    // read each file's length once so the playlist can show it
    if (!track.length) {
      const probe = new Audio();
      probe.preload = 'metadata';
      probe.src = track.file;
      probe.addEventListener('loadedmetadata', () => {
        track.length = formatTime(probe.duration);
        length.textContent = track.length;
      });
    }
  });
  markActive();
}

function markActive() {
  playlistEl.querySelectorAll('.track').forEach((el, i) => el.classList.toggle('active', i === index));
}

playlistEl.addEventListener('click', (event) => {
  const button = event.target.closest('.track');
  if (button) loadTrack(Number(button.dataset.index), true);
});

// ---- Add songs from the visitor's device ----
fileInput.addEventListener('change', () => {
  const wasEmpty = TRACKS.length === 0;
  [...fileInput.files].filter((file) => file.type.startsWith('audio/')).forEach((file) => {
    TRACKS.push({
      title: file.name.replace(/\.[^.]+$/, ''), // file name without ".mp3"
      artist: 'From your device',
      file: URL.createObjectURL(file),
    });
  });
  fileInput.value = '';
  buildPlaylist();
  if (wasEmpty && TRACKS.length) loadTrack(0, false);
});

// ---- Loading and playing ----
function loadTrack(newIndex, shouldPlay) {
  if (!TRACKS.length) return;
  // wrap around: after the last track comes the first one
  index = (newIndex + TRACKS.length) % TRACKS.length;
  const track = TRACKS[index];
  const colors = track.colors || COVER_COLORS[index % COVER_COLORS.length];

  audio.src = track.file;
  titleEl.textContent = track.title;
  artistEl.textContent = track.artist;
  cover.style.setProperty('--c1', colors[0]);
  cover.style.setProperty('--c2', colors[1]);
  seek.value = 0;
  currentTimeEl.textContent = '0:00';
  durationEl.textContent = '0:00';

  markActive();
  if (shouldPlay) play();
}

function play() {
  if (!TRACKS.length) return;
  // browsers can block playback until the user clicks; ignore that error
  audio.play().catch(() => {});
}

function togglePlay() {
  if (audio.paused) play();
  else audio.pause();
}

audio.addEventListener('play', () => {
  playBtn.innerHTML = '&#10074;&#10074;';
  playBtn.setAttribute('aria-label', 'Pause');
  cover.classList.add('playing');
});

audio.addEventListener('pause', () => {
  playBtn.innerHTML = '&#9654;';
  playBtn.setAttribute('aria-label', 'Play');
  cover.classList.remove('playing');
});

playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', () => loadTrack(index + 1, true));
prevBtn.addEventListener('click', () => {
  // like most players: first press restarts the song, second goes back
  if (audio.currentTime > 3) audio.currentTime = 0;
  else loadTrack(index - 1, true);
});

// ---- Progress bar and times ----
audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
  currentTimeEl.textContent = formatTime(audio.currentTime);
  if (!seeking && audio.duration) seek.value = (audio.currentTime / audio.duration) * 100;
});

seek.addEventListener('input', () => {
  seeking = true;
  if (audio.duration) currentTimeEl.textContent = formatTime((seek.value / 100) * audio.duration);
});

seek.addEventListener('change', () => {
  if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
  seeking = false;
});

// ---- Volume ----
function setVolume() {
  audio.volume = Number(volume.value);
  volumeIcon.innerHTML = audio.volume === 0 ? '&#128263;' : audio.volume < 0.5 ? '&#128265;' : '&#128266;';
}
volume.addEventListener('input', setVolume);

// ---- Autoplay: when a song ends, start the next one if the box is ticked ----
audio.addEventListener('ended', () => {
  if (autoplay.checked) loadTrack(index + 1, true);
  else audio.currentTime = 0;
});

// ---- Keyboard: space = play/pause, arrows = previous/next ----
document.addEventListener('keydown', (event) => {
  if (event.target.matches('input, button')) return;
  if (event.code === 'Space') { event.preventDefault(); togglePlay(); }
  else if (event.key === 'ArrowRight') loadTrack(index + 1, true);
  else if (event.key === 'ArrowLeft') loadTrack(index - 1, true);
});

buildPlaylist();
setVolume();
loadTrack(0, false);
