# Music Player

Task 4 (Music Player) of the **CodeAlpha Frontend Development Internship**.

A browser music player with a playlist. No music is bundled with the project: you add your own audio files, and they play locally in the browser without being uploaded anywhere.

## Screenshots

![Music player before songs are added](screenshots/player-empty.png)

The screenshot shows the player as it opens: empty, waiting for you to add songs.

## Limitation

This repository contains **no music files**. The player has nothing to play until you add your own audio (see "Adding music" below). This is deliberate: only music you have the right to use should be added.

## Features

- Play and Pause
- Next and Previous track, with wrap-around
- Song title and artist
- Current time and total duration
- Progress bar that can be dragged to seek
- Volume control
- Playlist showing each track's length, with click to play
- Autoplay of the next track, which can be switched off
- "Add songs" button to load audio files from your device
- Keyboard support: Space to play or pause, Left and Right arrows to change track
- Responsive layout

## Technologies used

- HTML5
- CSS3 (Flexbox, Grid, media queries, transitions)
- JavaScript (ES6, no libraries or frameworks)

## Installation and setup

There is nothing to install and no build step.

1. Clone the repository:

   ```bash
   git clone https://github.com/farazjadoon100-maker/CodeAlpha_MusicPlayer.git
   ```

2. Open the folder:

   ```bash
   cd CodeAlpha_MusicPlayer
   ```

## How to run

Open `index.html` in any modern browser (double-click it, or right-click and choose "Open with").

If you use VS Code, you can also right-click `index.html` and choose "Open with Live Server".

## Adding music

There are two ways:

1. **In the page:** press **Add songs** and pick audio files (mp3, wav, ogg or m4a) from your device.
2. **In the code:** put files in `audio/` and add one line per file to the `TRACKS` list at the top of `script.js`:

   ```js
   { title: 'Song name', artist: 'Artist name', file: 'audio/song.mp3' },
   ```

Only add music you have the right to use.

## Project structure

```
CodeAlpha_MusicPlayer/
├── index.html      Player layout
├── style.css       Styling and responsive rules
├── script.js       Playlist, audio controls and file loading
├── audio/          Put your own audio files here
└── screenshots/    Images used in this README
```

## Author

Faraz Ahmed, BS Software Engineering student at NUML, Rawalpindi.
GitHub: [farazjadoon100-maker](https://github.com/farazjadoon100-maker)
