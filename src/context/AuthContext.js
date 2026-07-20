import { createContext, useState, useEffect } from 'react';
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const savedUsers = localStorage.getItem('users');
    const activeUser = localStorage.getItem('activeUser');
    if (savedUsers) setUsers(JSON.parse(savedUsers));
    if (activeUser) setUser(JSON.parse(activeUser));
  }, []);
  const registerUser = (data) => {
    const updatedUsers = [...users, data];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    return true;
  };
  const loginUser = (data) => {
    const found = users.find(u => u.email === data.email && u.password === data.password);
    if (found) {
      setUser(found);
      localStorage.setItem('activeUser', JSON.stringify(found));
      return true;
    }
    return false;
  };
  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('activeUser');
  };
  return (
    <AuthContext.Provider value={{ user, users, registerUser, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};