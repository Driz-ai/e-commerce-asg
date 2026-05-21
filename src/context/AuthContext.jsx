



import { createContext, useState } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(
    localStorage.getItem("userName") || ""
  );

  function login(userName) {
    localStorage.setItem("userName", userName);
    setUser(userName);
  }

  function logout() {
    localStorage.removeItem("userName");
    setUser("");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;