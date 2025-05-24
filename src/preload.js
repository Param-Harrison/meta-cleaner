const { contextBridge, ipcRenderer, shell } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  processFile: (filepath) => ipcRenderer.invoke('process-file', filepath),
  getFileInfo: (filepath) => ipcRenderer.invoke('get-file-info', filepath),
  showInFinder: (filepath) => shell.showItemInFolder(filepath),
  checkForUpdates: () => ipcRenderer.invoke('check-for-updates'),
  downloadUpdate: () => ipcRenderer.invoke('download-update'),
  installUpdate: () => ipcRenderer.invoke('install-update'),
  onUpdateStatus: (callback) => {
    ipcRenderer.on('update-status', (event, status, info) => callback(status, info));
    return () => {
      ipcRenderer.removeAllListeners('update-status');
    };
  }
}); 