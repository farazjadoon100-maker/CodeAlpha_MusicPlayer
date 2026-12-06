# Music Player

Task 4 (Music Player) of the **CodeAlpha Frontend Development Internship**.

A browser music player with a playlist. No music is bundled with the project: you add your own audio files, and they play locally in the browser without being uploaded anywhere.

**Live demo:** https://farazjadoon100-maker.github.io/CodeAlpha_MusicPlayer/

## Objectives

The task set by CodeAlpha:

- Create a music player interface using HTML and CSS
- Use JavaScript to implement audio controls
- Support Play, Pause, Next and Previous
- Display song title, artist and audio duration
- Implement a progress bar and volume control
- Bonus: implement playlist functionality and autoplay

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
- [serve](https://www.npmjs.com/package/serve) as a local development server only

## Installation and setup

You need [Node.js](https://nodejs.org/) (version 18 or newer) and [Git](https://git-scm.com/).

1. Clone the repository and open it in Visual Studio Code:

   ```bash
   git clone https://github.com/farazjadoon100-maker/CodeAlpha_MusicPlayer.git
   cd CodeAlpha_MusicPlayer
   code .
   ```

2. Open the VS Code terminal (`` Ctrl + ` ``) and install the local web server:

   ```bash
   npm install
   ```

## How to run locally

```bash
npm start
```

Then open **http://localhost:3000** in your browser. Press `Ctrl + C` in the terminal to stop the server.

The project is plain HTML, CSS and JavaScript, so it also works without the server: just open `index.html` in a browser.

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
├── package.json    Local server script (npm start)
├── index.html      Player layout
├── style.css       Styling and responsive rules
├── script.js       Playlist, audio controls and file loading
├── audio/          Put your own audio files here
└── screenshots/    Images used in this README
```

## Author

Faraz Ahmed, BS Software Engineering student at NUML, Rawalpindi.
GitHub: [farazjadoon100-maker](https://github.com/farazjadoon100-maker)
