import { createContext, useState } from "react";
export const AuthContext = createContext();

function AuthcontextProvider({ children }) {
  const [isAuth, setIsAuth] = useState(false);
  return (
    <AuthContext.Provider
      value={{
        isAuth,
        setIsAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthcontextProvider;
