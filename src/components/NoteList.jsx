import { useNotes, useNotesDispatch } from "../contexts/NotesContext";

function NoteList({ sortBy }) {
  const notes = useNotes();
  let sortedNotes = notes;
  if (sortBy === "latest")
    sortedNotes = [...notes].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  if (sortBy === "earliest")
    sortedNotes = [...notes].sort(
      (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
    );
  if (sortBy === "completed")
    sortedNotes = [...notes].sort(
      (a, b) => Number(a.completed) - Number(b.completed)
    );

  return (
    <div className="note-list">
      {sortedNotes.map((n) => (
        <NoteItem key={n.id} note={n} />
      ))}
    </div>
  );
}

export default NoteList;

function NoteItem({ note }) {
  const notesDispatch = useNotesDispatch();
  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  return (
    <div
      className={`note-item ${note.completed ? "completed" : ""}`}
      data-testid="note-item"
    >
      <div className="note-item__header">
        <div>
          <p className="title">{note.title}</p>
          <p className="desc">{note.description}</p>
        </div>
        <div className="actions">
          <button
            onClick={() => notesDispatch({ type: "delete", payLoad: note.id })}
          >
            ❌
          </button>
          <input
            type="checkbox"
            checked={note.completed}
            name={note.id}
            id={note.id}
            value={note.id}
            onChange={(e) => {
              const noteId = +e.target.value;
              notesDispatch({ type: "complete", payLoad: noteId });
            }}
          />
        </div>
      </div>
      <div className="note-item__footer">
        {new Date(note.createdAt).toLocaleDateString("en-US", options)}
      </div>
    </div>
  );
}
