import Header from "../Header/Header";
import styles from "./Layout.module.css";

const Layout = () => {
  return (
    <div className={styles.layoutContainer}>
      <h2 className={styles.h2}>User Dashboard</h2>
      <Header />
    </div>
  );
};

export default Layout;
