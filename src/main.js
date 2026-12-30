const{
    app, BrowserWindow} = require('electron')

function createWindow(){
    const win = new BrowserWindow({
        width: 1280,
        height: 800,
        webPreferences:{
            nodeIntegration: true,
            contextIsolation: false
        }
    })
    win.loadFile('src/index.html')
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
    app.quit()
})