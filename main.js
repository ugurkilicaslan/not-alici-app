const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const NOTES_FILE = path.join(app.getPath("userData"), "notes.json");

function readNotes() {
  try {
    if (fs.existsSync(NOTES_FILE)) {
      const raw = fs.readFileSync(NOTES_FILE, "utf8");
      return JSON.parse(raw);
    }
    return [];
  } catch (err) {
    console.error("readNotes error:", err);
    return [];
  }
}

function writeNotes(notes) {
  try {
    fs.writeFileSync(NOTES_FILE, JSON.stringify(notes, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("writeNotes error:", err);
    return false;
  }
}

let mainWindow;
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"), 
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadURL("http://localhost:5173");
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("get-notes", async () => {
  return readNotes();
});

ipcMain.handle("save-notes", async (_, notes) => {
  writeNotes(notes);
  return readNotes();
});

ipcMain.handle("add-note", async (_, note) => {
  const notes = readNotes();
  notes.push(note);
  writeNotes(notes);
  return notes;
});

ipcMain.handle("delete-note", async (_, index) => {
  const notes = readNotes();
  if (index >= 0 && index < notes.length) {
    notes.splice(index, 1);
    writeNotes(notes);
  }
  return notes;
});
