import React, { useState, useEffect } from "react";
import type { UserDataInterface } from "../interfaces/User.interface";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface FetchProps {
  handlerSelectUser: (userId: number) => void;
}

const FetchUseEffect: React.FC<FetchProps> = ({ handlerSelectUser }) => {
  const [users, setUsers] = useState<UserDataInterface[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Call API
    const fetchUserData = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) throw new Error("Error!");
        const data = await response.json();
        setUsers(data);
      } catch (error: Error | unknown) {
        setError(error as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <ul>
        {users.map((user: UserDataInterface) => (
          <li
            key={user.id}
            onClick={() => handlerSelectUser(user.id)}
            className="cursor-pointer hover:bg-gray-100 p-2 rounded"
          >
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FetchUseEffect;