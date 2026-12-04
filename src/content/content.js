let currentUrl = location.href;
function getVideoId(urlString) {
  try {
    const url = new URL(urlString);
    if (url.hostname === "youtu.be") {
      return url.pathname.slice(1) || null;
    }

    const watchId = url.searchParams.get("v");
    if (watchId){
      return watchId;
    }
    const pathParts = url.pathname.split("/").filter(Boolean);

    if (["shorts", "live","embed"].includes(pathParts[0])){
      return pathParts[1]||null;
    }
    return null;
      }catch(error){
    return null;
  }
}

function getVideoTitle(){
  const titleElement = document.querySelector(
    "h1.ytd-watch-metadeta yt-formatted-string"
  );
  if (titleElement?.textContent.trim()){
    return titleElement.textContent.trim();
  }
  return document.title.replace("- Youtube","").trim();
}
function getVideoInfo(){
  const video = document.querySelector("video");
  if(!video){
    return{
      ok: false,
      error:"No video element was found on this page."
    };
  }
  return{
    ok: true,
    videoId: getVideoId(location.href),
    currentTime: Number.isFinite(video.currentTime)
    ? video.currentTime
    : 0,
    url:location.href
  };
}
chrome.runtime.onMessage.addListner((message, sender, sendResponse)=>{
  if(message.type !== "GET_VIDEO_INFO"){
    return;
  }
  sendResponse(getVideoInfo());
});

function detectNavigation(){
  if(location.href === currentUrl){
    return;
  }
  currentUrl = location.href;
  console.log("Zune detected Youtube navigation", currentUrl);
}
setInterval(detectNavigation, 1000);
