import { useSelector, useDispatch } from "react-redux";
import { updateName } from "../../store/userSlice";
import styles from "./UserInfo.module.css";

const UserInfo = () => {
  const adminName = useSelector((state) => state.user.name);
  const theme = useSelector((state) => state.theme.value);
  const dispatch = useDispatch();
  // const users = useSelector((state) => state.user.users);
  // const loading = useSelector((state) => state.user.loading);

  const handleUpdateName = () => {
    const newName = prompt("Enter new Admin name:", adminName);
    if (newName && newName.trim() !== "") {
      dispatch(updateName(newName));
    }
  };

    return (
    <div className={styles.container}>
      <div
        className={`${styles.adminCard} ${
          theme === "dark" && styles.darkCard
        }`}
      >
        <p className={styles.adminName}>Current Admin: {adminName}</p>
        <button className={styles.updateBtn} onClick={handleUpdateName}>
          Update Admin Name
        </button>
      </div>
    </div>
  );
};

  // return (
//     <div className={styles.container}>
//       <div className={`${styles.adminCard} ${theme === "dark" && styles.darkCard}`}>
//         <p className={styles.adminName}>Current Admin: {adminName}</p>
//         <button className={styles.updateBtn} onClick={handleUpdateName}>
//           Update Admin Name
//         </button>
//       </div>

//       <hr className={styles.divider} />

//       <div className={styles.gridContainer}>
//         {
//         loading ? (
//           <p>Loading Users...</p>
//         ) : (
//           users.map((user) => (
//             <div 
//               key={user.id} 
//               className={`${styles.userCard} ${theme === "dark" && styles.darkCard}`}
//             >
//               <div className={styles.cardHeader}>
//                 <div className={styles.avatar}>
//                   {user.name.charAt(0)}
//                 </div>
//                 <h4 className={styles.userName}>{user.name}</h4>
//               </div>

//               <div className={styles.userDetails}>
                
//                 <div className={styles.userDetail}>
//                  {user.email.toLowerCase()}
//                 </div>
//                 <div className={styles.userDetail}>
//                  {user.company.name}
//                 </div>
//                 <div className={styles.userDetail}>
//                   {user.address.city}
//                 </div>
//               </div>

//               <div className={styles.viewButton}>
//                 View Profile
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

export default UserInfo;