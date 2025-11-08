import { NotesProvider } from "../contexts/notesContext";

function AppProviders({ children }) {
  return <NotesProvider>{children}</NotesProvider>;
}

export default AppProviders;
