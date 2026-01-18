// src/components/UserInfo/UserInfo.jsx
import { useContext } from "react";
import { UserContext } from "../../context/UserContext"; 
import { ThemeContext } from "../../context/ThemeContext"; 
import styles from "./UserInfo.module.css";

const UserInfo = () => {
  const userContext = useContext(UserContext);
  const themeContext = useContext(ThemeContext);

  // Extract required values from each context
    const { users } = userContext;
  const { theme } = themeContext;

  return (
    <div>
      <div className={styles.gridContainer}>
        {users.map((user) => (
          <div
            key={user.id}
            className={`${styles.userCard} ${
              theme === "dark" && styles.darkCard 
            }`}
          >
            <div className={styles.cardHeader}>
              <div className={styles.avatar}>
                {user.name.charAt(0)}
              </div>
              <h4 className={styles.userName}>{user.name}</h4>
            </div>

            <div className={styles.userDetails}>
              <div className={styles.userDetail}>
                {user.email.toLowerCase()}
              </div>

              <div className={styles.userDetail}>
                {user.phone}
              </div>

              <div className={styles.userDetail}>
                {user.company.name}
              </div>
            </div>

            <div className={styles.viewButton}>
              View Full Profile
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserInfo;