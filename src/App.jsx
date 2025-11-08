import { useState } from "react";
import "./App.css";

import NoteHeader from "./components/NoteHeader";
import NoteApp from "./components/NoteApp";
import AppProviders from "./providers/AppProviders";

function App() {
  // const [notes, setNotes] = useState([]);
  const [sortBy, setSortBy] = useState("latest");

  // const handleAddNote = (newNote) => {
  //   // setNotes((prev) => [...prev, newNote]);
  //   dispatch({ type: "add", payLoad: newNote });
  // };
  // const handleDeleteNote = (id) => {
  //   // setNotes((prev) => prev.filter((n) => n.id !== id));
  //   dispatch({ type: "delete", payLoad: id });
  // };
  // const handleCompleteNote = (e) => {
  //   const noteId = +e.target.value;
  //   // setNotes((prev) =>
  //   //   prev.map((note) =>
  //   //     note.id === noteId ? { ...note, completed: !note.completed } : note
  //   //   )
  //   // );
  //   dispatch({ type: "complete", payLoad: noteId });
  // };

  return (
    <AppProviders>
      <div className="container">
        <NoteHeader sortBy={sortBy} onSort={(e) => setSortBy(e.target.value)} />
        <NoteApp sortBy={sortBy} />
      </div>
    </AppProviders>
  );
}

export default App;
