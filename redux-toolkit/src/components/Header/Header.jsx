import { useSelector, useDispatch } from "react-redux"; 
import { toggleTheme as toggleThemeAction } from "../../store/themeSlice";
import { increment } from "../../store/notificationSlice";
import UserInfo from "../UserInfo/UserInfo";
import styles from "./Header.module.css";

const Header = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.value);

  const notificationCount = useSelector((state) => state.notifications.count);

  const handleToggleTheme = () => {
    dispatch(toggleThemeAction());
  };

  const handleAddNotification = () => {
    dispatch(increment()); 
  };

  return (
    <div className={styles.headerContainer}>
      <div className={styles.headerTopRow}>
        <h3>All Users List</h3>

        <div className={styles.notifications}>
          Notifications: {notificationCount}
          <button onClick={handleAddNotification}>Add</button> 
        </div>

        <label className={styles.switch}>
          <input 
            type="checkbox" 
            onChange={handleToggleTheme} 
            checked={theme === "dark"} 
          />
          <span className={styles.slider}></span>
        </label>
      </div>

      <UserInfo /> 
    </div>
  );
};

export default Header;
