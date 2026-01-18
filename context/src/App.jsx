import { useContext } from "react";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import { UserProvider } from "./context/UserContext";
import Layout from "./components/Layout/Layout";
import "./App.css";

function AppContent() {
  const themeContext = useContext(ThemeContext);
  const theme = themeContext ? themeContext.theme : "light";
  
  return (
    <div className={`app ${theme}`}>
      <Layout /> 
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <AppContent />
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;