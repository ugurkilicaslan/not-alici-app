const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  getNotes: () => ipcRenderer.invoke("get-notes"),
  saveNotes: (notes) => ipcRenderer.invoke("save-notes", notes),
  addNote: (note) => ipcRenderer.invoke("add-note", note),
  deleteNote: (index) => ipcRenderer.invoke("delete-note", index),
});
