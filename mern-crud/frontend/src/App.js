import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");

  const fetchNotes = async () => {
    const res = await axios.get("http://localhost:5000/notes");
    setNotes(res.data);
  };

  const addNote = async () => {
    await axios.post("http://localhost:5000/notes/add", { title });
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/notes/${id}`);
    fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <h1>Notes App</h1>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={addNote}>Add</button>

      {notes.map((n) => (
        <div key={n._id}>
          <p>{n.title}</p>
          <button onClick={() => deleteNote(n._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;