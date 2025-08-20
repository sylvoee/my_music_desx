const { app, BrowserWindow, ipcMain, dialog, Menu, globalShortcut  } = require('electron');
const path = require('node:path');
let fs = require('fs');
const { writeFile } = require('node:fs');
const { type } = require('node:os');
// const menuTemplate = require('./helpers/menuTemplate');

let win ;
let myFilePath  = undefined;


// modify your existing createWindow() function
const createWindow = () => {
   win = new BrowserWindow({
    width: 1160,
    height: 780,
    webPreferences: {
      // preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
      webviewTag : true,
      // icon: path.join('public/page-img.png')  
      
    }
  })

  win.loadFile('index.html');
}

// ...Fire up create window method
app.on('ready', () => {
  

    // run the browser window
    createWindow();
    // win.webContents.openDevTools();
  
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow() ;
    })

  });


// Open File menu
let openFile = async()=> {
  const result = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [{ name: 'Text Files', extensions: ['mp3', 'mp4'] }],
    
  });

  if (!result.canceled && result.filePaths.length > 0) {
    const filePath = result.filePaths[0];
    myFilePath = filePath ;
    // Handle the file path
    console.log(filePath);
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      // send data to renderer
      win.webContents.send('openingAFile', {content: {filePath, data }});

    });
  }
}

  // const { app } = require("electron");
  // const win = require('../main');
  
  
  // creating menu
  module.exports = menuTemplate = [
    {label : process.platform == 'darwin' ? app.getName() : '' } ,
    {
      label: 'File',
      submenu: [
          {
              label: 'Open',
              accelerator : "CmdOrCtrl+O",
              click: openFile
          }
          
      ]
  },
      {label: 'Edit',
      submenu: [
        {role : 'zoomOut'},
        {role : 'zoomIn'},
        {role : 'resetZoom'},
        {
          label : 'Full Screen',
          accelerator : "F11",
          click : ()=> globalShortcut.register('F11', ()=>{
            win.setFullScreen(!win.isFullScreen());
          })


        }
      ]
     
    },
    
    ]

  const menu = Menu.buildFromTemplate(menuTemplate)
  Menu.setApplicationMenu(menu)

  
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  });

  // open file message from renderer
  ipcMain.on('openFile', ()=>{
    // callling the open file method
    openFile() ;
  });


  // export win
  module.exports = win;