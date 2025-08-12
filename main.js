const path = require('path');
const { app, BrowserWindow } = require('electron');

// autoplay 정책 플래그는 앱 시작 전에 반드시 호출해야 합니다.
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createWindow() {
  const win = new BrowserWindow({
    width: 1920,
    height: 1080,
    kiosk: true,             // 전체화면 kiosk 모드
    autoHideMenuBar: true,
    frame: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    }
  });

  win.loadURL('https://www.memory24.co.kr');

  // 콘솔에 Chromium 버전 찍기 (디버깅용)
  win.webContents.on('did-finish-load', () => {
    console.log('Chromium version:', process.versions.chrome);
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
