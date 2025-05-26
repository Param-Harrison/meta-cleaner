const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');

// Set the correct path for native modules
if (app.isPackaged) {
  process.env.SHARP_IGNORE_GLOBAL_LIBVIPS = '1';
  process.env.SHARP_DIST_BASE_URL = path.join(process.resourcesPath, 'app.asar.unpacked/node_modules/sharp/vendor');
}

const { processFile } = require(path.join(__dirname, 'main/fileProcessor'));

// Check if we're in development mode
const isDev = !app.isPackaged;

let mainWindow;
let autoUpdater;

// Configure auto-updater
try {
  const { autoUpdater: updater } = require('electron-updater');
  autoUpdater = updater;
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;
} catch (error) {
  console.warn('Failed to load electron-updater:', error);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: false,
      allowRunningInsecureContent: true
    }
  });

  // Load the React app
  if (isDev) {
    // In development mode, load from Vite dev server
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    // In production mode, load the built files
    const htmlPath = path.join(__dirname, 'index.html');
    console.log('Loading HTML from:', htmlPath);
    mainWindow.loadFile(htmlPath).catch(err => {
      console.error('Failed to load HTML file:', err);
    });
  }

  // Handle window state
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Log any errors
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('Failed to load:', errorCode, errorDescription);
  });
}

// Enhanced Auto-updater events
if (autoUpdater) {
  autoUpdater.on('checking-for-update', () => {
    mainWindow?.webContents.send('update-status', 'checking-for-update');
  });

  autoUpdater.on('update-available', (info) => {
    mainWindow?.webContents.send('update-status', 'update-available', info);
    // Silently start download when update is available
    autoUpdater.downloadUpdate();
  });

  autoUpdater.on('update-not-available', (info) => {
    mainWindow?.webContents.send('update-status', 'update-not-available', info);
  });

  autoUpdater.on('error', (err) => {
    mainWindow?.webContents.send('update-status', 'error', err);
    // Silently handle errors without showing dialog
    console.warn('Update error:', err.message);
  });

  autoUpdater.on('download-progress', (progressObj) => {
    mainWindow?.webContents.send('update-status', 'download-progress', progressObj);
  });

  autoUpdater.on('update-downloaded', (info) => {
    mainWindow?.webContents.send('update-status', 'update-downloaded', info);
    // Show a simple notification instead of dialog
    dialog.showMessageBox(mainWindow, {
      type: 'info',
      title: 'Update Ready',
      message: 'A new version is ready to install. Would you like to restart now?',
      buttons: ['Restart', 'Later']
    }).then(({ response }) => {
      if (response === 0) {
        autoUpdater.quitAndInstall();
      }
    });
  });
}

// IPC Handlers
ipcMain.handle('process-file', async (event, filepath) => {
  try {
    console.log('Received file for processing:', filepath);
    const result = await processFile(filepath);
    console.log('File processing result:', result);
    return result;
  } catch (error) {
    console.error('Error processing file:', error);
    throw error;
  }
});

// Add update-related IPC handlers
ipcMain.handle('check-for-updates', () => {
  if (!isDev && autoUpdater) {
    autoUpdater.checkForUpdates();
  }
});

ipcMain.handle('download-update', () => {
  if (autoUpdater) {
    autoUpdater.downloadUpdate();
  }
});

ipcMain.handle('install-update', () => {
  if (autoUpdater) {
    autoUpdater.quitAndInstall();
  }
});

// Create window when Electron is ready
app.whenReady().then(() => {
  createWindow();
  // Check for updates on app start
  if (!isDev && autoUpdater) {
    autoUpdater.checkForUpdates().catch(err => {
      console.error('Failed to check for updates:', err);
    });
  }
});

// Quit when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// On macOS, recreate window when dock icon is clicked
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
}); 