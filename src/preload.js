const { contextBridge, ipcRenderer, shell } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  processFile: (filepath) => ipcRenderer.invoke('process-file', filepath),
  getFileInfo: (filepath) => ipcRenderer.invoke('get-file-info', filepath),
  showInFinder: (filepath) => shell.showItemInFolder(filepath)
}); 