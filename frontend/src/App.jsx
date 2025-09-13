import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await window.electronAPI?.getNotes();
        setNotes(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("load notes error:", err);
        setNotes([]);
      }
    };
    load();
  }, []);

  const addNote = async () => {
    if (!newNote.trim()) return;
    const timestamp = new Date().toLocaleString("tr-TR");
    const noteWithDate = `[${timestamp}] ${newNote}`;
    try {
      const updated = await window.electronAPI?.addNote(noteWithDate);
      setNotes(Array.isArray(updated) ? updated : [...notes, noteWithDate]);
      setNewNote("");
    } catch (err) {
      console.error("addNote error:", err);
    }
  };

  const deleteNote = async (index) => {
    try {
      const updated = await window.electronAPI?.deleteNote(index);
      setNotes(Array.isArray(updated) ? updated : notes.filter((_, i) => i !== index));
    } catch (err) {
      console.error("deleteNote error:", err);
    }
  };

  return (
    <div className="app-container">
      <h1 className="title">📝 Not Alıcı</h1>

      <div className="note-input">
        <textarea
          rows="3"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Notunu buraya yaz..."
        />
        <button onClick={addNote}>Not Ekle</button>
      </div>

      <div className="notes-list">
        {notes.length === 0 ? (
          <p className="empty-text">Henüz hiç not yok ✨</p>
        ) : (
          notes.map((note, i) => (
            <div key={i} className="note-item">
              <div className="note-text">{note}</div>
              <button className="delete-btn" onClick={() => deleteNote(i)}>
                ❌
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
