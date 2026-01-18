// src/components/Header/Header.jsx
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import UserInfo from "../UserInfo/UserInfo";
import styles from "./Header.module.css";

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div className={styles.headerContainer}>
      <div className={styles.headerTopRow}>
        <h3>All Users List</h3>

        <label className={styles.switch}>
          <input 
            type="checkbox" 
            onChange={toggleTheme} 
            checked={theme === 'dark'} 
          />
          <span className={styles.slider}></span>
        </label>
      </div>
      
{/* 
  Notice: no props are passed to UserInfo anymore.
  It accesses the required data directly from Context.
*/}
      <UserInfo /> 
    </div>
  );
};

export default Header;