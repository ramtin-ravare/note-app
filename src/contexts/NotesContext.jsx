import { useContext } from "react";
import { createContext } from "react";
import { useReducer } from "react";

function notesReducer(notes, { type, payLoad }) {
  switch (type) {
    case "add": {
      return [...notes, payLoad];
    }
    case "delete": {
      return notes.filter((n) => n.id !== payLoad);
    }
    case "complete": {
      return notes.map((n) =>
        n.id === payLoad ? { ...n, completed: !n.completed } : n
      );
    }
    default: {
      throw new Error("Unknown action " + type);
    }
  }
}

const NotesContext = createContext(null);
const NotesDispatchContext = createContext(null);

export function NotesProvider({ children }) {
  const [notes, notesDispatch] = useReducer(notesReducer, []);

  return (
    <NotesContext.Provider value={notes}>
      <NotesDispatchContext.Provider value={notesDispatch}>
        {children}
      </NotesDispatchContext.Provider>
    </NotesContext.Provider>
  );
}

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (context === undefined)
    throw new Error("Notes context was used outside of Notes provider");
  return context;
};
export const useNotesDispatch = () => {
  const context = useContext(NotesDispatchContext);
  if (context === undefined)
    throw new Error("Notes context was used outside of Notes provider");
  return context;
};
