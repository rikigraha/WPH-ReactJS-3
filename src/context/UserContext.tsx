import React, { createContext, useState, type ReactNode } from "react";

// definisi type
type UserContextType = {
  user: string;
  setUser: React.Dispatch<React.SetStateAction<string>>;
};

// inisialisasi context dengan null
const UserContext = createContext<UserContextType | null>(null);

type UserProviderProps = { children: ReactNode };

// membuat provider
const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState("kyra");
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export { UserProvider, UserContext };