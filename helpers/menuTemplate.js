// const { app } = require("electron");
// const win = require('../main');


// // creating menu
// module.exports = menuTemplate = [
//   {label : process.platform == 'darwin' ? app.getName() : '' } ,
//   {
//     label: 'File',
//     submenu: [
//         {
//             label: 'Open',
//             click: () => {
//               console.log(app.getName());
//             }
//         },
//         {
//             label: 'Save',
//             click: () => {
//                 win.webContents.send('save', "success") ;
//             }
//         }
//     ]
// },
//     {label: 'Edit',
//     submenu: [
//       { role: 'undo' },
//       { role: 'redo' },
//       { type: 'separator' },
//       { role: 'cut' },
//       { role: 'copy' },
//       { role: 'paste' },
//       {type : 'separator'},
//       {role: 'selectAll'},
//       {role : 'zoomOut'},
//       {role : 'zoomIn'},
//       {role : 'resetZoom'}
//     ]
   
//   },
//   { label : 'Save',
//   submenu : [
//     {label : 'Save' ,role : 'Save'}
//   ]
//   }
  
//   ]