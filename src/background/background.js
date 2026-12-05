chrome.runtime.onMessage.addListner(
  (message,sender,sendResponse)=>{
    if (message.type != "GET_ACTIVE_VIDEO"){
      return;
    }
    chrome.tabs.query(
      {
        active: true,
        currentWindow: true
      },
      (tabs)=>{
        const activeTab = tabs[0];
        if(!activeTab?.id){
          sendResponse({
            ok: false,
            error: "No active browser tab was found."
          });
          return;
        }
        chrome.tabs.sendMessage(
          activeTab.id,
          {
            type: "GET_VIDEO_INFO"
          },
          (response) => {
            if(chrome.runtime.lastError){
              sendResponse({
                ok: false,
                error:"Zune could not communicate with this tab."
              });
              return;
            }
            sendResponse(response);
          }
        );
      }
    );
    return true;
  }
);
