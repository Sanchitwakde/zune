const videoTitleElement = document.querySelector("#video-title");
const currentTimeElement = document.querySelector("#current-time");
const durationElement = document.querySelector("#video-duration");
const statusElement = document.querySelector("#status");

function formatTime(totalSeconds){
  if(!Number.isFinite(totalSeconds)|| totalSeconds<0){
    return "--:--";
  }
  const seconds = Math.floor(totalSeconds);
}
