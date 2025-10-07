import React, { useState } from "react";

// 🚫 Jangan gunakan nama 'Map' untuk komponen — ini konflik dengan global Map
// ✅ Ganti nama komponen menjadi 'UserMap' atau 'MapComponent'
const UserMap: React.FC = () => {
  // Inisialisasi state sebagai map
  const [user, setUser] = useState<Map<string, string>>(new Map());

  // Menambah data ke map
  const handlerAddUser = () => {
    const newMap = new Map(user); // Clone map
    newMap.set("John", "john@email.com");
    newMap.set("Jane", "jane@email.com");
    setUser(newMap); // Update state
  };

  return (
    <div>
      <h1 className="text-2xl">Map as state example</h1>
      <button onClick={handlerAddUser}>Add user</button>

      {/* Iterasi di sini */}
      <ul>
        {[...user.entries()].map(([key, value]) => (
          <li key={key}>
            {key} - {value}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserMap;