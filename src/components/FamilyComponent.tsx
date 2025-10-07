import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

export const GrandParent: React.FC = () => {
  return (
    <div>
      <h1>GrandParent Component</h1>
      <Parent />
    </div>
  );
};

export const Parent: React.FC = () => {
  return (
    <div>
      <h2>Parent Component</h2>
      <Child />
    </div>
  );
};

export const Child: React.FC = () => {
  return (
    <div>
      <h3>Child Component</h3>
      <GrandChild />
    </div>
  );
};

export const GrandChild: React.FC = () => {
  // Mengakses context 'user' menggunakan 'useContext'
  const context = useContext(UserContext);

  if (!context) {
    return <div>Error: UserContext not found</div>;
  }

  const { user, setUser } = context;

  return (
  <div>
    <h4>GrandChild Component</h4>
    <p>User: {user}</p>
    <button onClick={() => setUser("Jane Doe")}>Change User</button>
  </div>
);
};