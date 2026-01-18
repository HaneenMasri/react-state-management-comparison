// src/components/Layout/Layout.jsx
import Header from "../Header/Header";
import styles from "./Layout.module.css";

const Layout = () => {
  return (
    <div className={styles.layoutContainer}>
      <h2 className={styles.h2}>User Dashboard</h2>

     {/* 
  No props are needed anymore.
  Header retrieves its data directly from Context.
*/}

      <Header />
    </div>
  );
};

export default Layout;