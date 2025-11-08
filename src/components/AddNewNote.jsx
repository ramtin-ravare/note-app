import { useState } from "react";
import { useNotesDispatch } from "../contexts/NotesContext";

function AddNewNote() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const notesDispatch = useNotesDispatch();

  function handleSubmit(e) {
    if (!title || !description) return;
    e.preventDefault();
    const newNote = {
      title,
      description,
      completed: false,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    notesDispatch({ type: "add", payLoad: newNote });
    setTitle("");
    setDescription("");
  }

  return (
    <div className="add-new-note">
      <h2>Add New Note</h2>
      <form className="note-form" onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          className="text-field"
          placeholder="note title..."
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          type="text"
          className="text-field"
          placeholder="note description..."
        />
        <button type="submit" className="btn btn--primary">
          Add New Note
        </button>
      </form>
    </div>
  );
}

export default AddNewNote;
