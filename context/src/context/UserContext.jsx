import { createContext, useState, useEffect } from "react";
import axios from "axios";

const UserContext = createContext({
  users: [],
  setUsers: () => {},
});

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setUsers(response.data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <UserContext.Provider value={{ users, setUsers }}>
      {children}
    </UserContext.Provider>
  );
};

// 3. لتجنب مشكلة الـ Fast Refresh، لا تصدر الـ Context مباشرة
// بدلاً من ذلك، يمكننا تصدير الـ Context في كائن واحد أو بقائه هكذا 
// ولكن الحل الأدق لـ Vite هو فصلهما. 
// إذا أصررت على نفس الملف، تأكد أن التصدير للمكونات فقط.
export { UserContext };