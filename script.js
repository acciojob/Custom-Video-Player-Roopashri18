/* Edit this file */
const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const progress = player.querySelector('.progress');
const progressBar = player.querySelector('.progress__filled');
const toggle = player.querySelector('.toggle');
const skipButtons = player.querySelectorAll('[data-skip]');
const ranges = player.querySelectorAll('.player__slider');

// Play or pause
function togglePlay() {
  if (video.paused) {
    video.play().catch(err => console.error('Could not play video:', err));
  } else {
    video.pause();
  }
}

// Switch the button icon to match the video state
function updateButton() {
  toggle.textContent = video.paused ? '►' : '❚ ❚';
}

// Rewind 10s or skip 25s
function skip() {
  video.currentTime += parseFloat(this.dataset.skip);
}

// Volume and playback speed (input names match video properties)
function handleRangeUpdate() {
  video[this.name] = parseFloat(this.value);
}

// Fill the progress bar as the video plays
function handleProgress() {
  const percent = video.duration ? (video.currentTime / video.duration) * 100 : 0;
  progressBar.style.flexBasis = `${percent}%`;
}

// Click or drag on the progress bar to seek
function scrub(e) {
  if (!video.duration) return;
  video.currentTime = (e.offsetX / progress.offsetWidth) * video.duration;
}

// Show a message if the video can't load
function handleError() {
  if (player.querySelector('.player__error')) return;
  const message = document.createElement('p');
  message.className = 'player__error';
  message.textContent = 'Sorry, the video could not be loaded.';
  message.style.cssText = 'color: white; font-size: 18px; text-align: center; padding: 10px;';
  player.prepend(message);
}

video.addEventListener('click', togglePlay);
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('timeupdate', handleProgress);
video.addEventListener('error', handleError);
if (video.error) handleError(); // in case it failed before this script ran

toggle.addEventListener('click', togglePlay);
skipButtons.forEach(button => button.addEventListener('click', skip));
ranges.forEach(range => range.addEventListener('input', handleRangeUpdate));

let mouseDown = false;
progress.addEventListener('click', scrub);
progress.addEventListener('mousemove', e => mouseDown && scrub(e));
progress.addEventListener('mousedown', () => (mouseDown = true));
document.addEventListener('mouseup', () => (mouseDown = false));

handleProgress(); // start the bar at 0%