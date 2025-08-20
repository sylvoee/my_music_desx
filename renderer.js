
const electron = require('electron');
const{ipcRenderer} = electron ;

let openFileBtn = document.getElementById('openFileBtn');
let playerArea = document.getElementById('player-area');
let aPath = document.getElementById('aPath');
let pauseBtn = document.getElementById('pauseBtn');
let adjustVolume = document.getElementById('volume');
let  showVolume = document.getElementById('show-volume');
let  pageImage = document.getElementById('page-image');


// open File
openFileBtn.addEventListener('click', ()=>{
  // location.reload();
  ipcRenderer.send('openFile');
});



// listening to open file event from main
ipcRenderer.on('openingAFile', (e, res)=>{
  let localPath = res.content.filePath
  // Replace all backslashes with forward slashes
 const remotePath = localPath.replace(/\\/g, '/');
 

// videoSrc.src = remotePath;
pageImage.style.display = "none";
playerArea.style.display = "block" ;
playerArea.src = remotePath;
aPath.innerHTML = localPath;
adjustVolume.disabled = false ;
// playerArea.onload();
// playerArea.play(); 

 


})

adjustVolume.addEventListener('change', ()=>{
  showVolume.innerHTML = adjustVolume.value;
  playerArea.volume = adjustVolume.value/100;
});


