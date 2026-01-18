// src/App.jsx
// import { useEffect } from "react";
import {useSelector, Provider } from "react-redux";
import { store } from "./store/store";
// import { fetchUsers } from "./store/userSlice"; 
import Layout from "./components/Layout/Layout";
import "./App.css";

function AppContent() {
  const theme = useSelector((state) => state.theme.value);

  // Users fetching via external API is currently disabled
  // const dispatch = useDispatch();

  // useEffect(() => {
    // dispatch(fetchUsers());
  // }, [dispatch]);

  return (
    <div className={`app ${theme}`}>
      <Layout />
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;