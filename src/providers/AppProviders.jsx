import { NotesProvider } from "../contexts/NotesContext";

function AppProviders({ children }) {
  return <NotesProvider>{children}</NotesProvider>;
}

export default AppProviders;
