import { useEffect, useState } from "react";
import api from "../api";

export default function UserList({ refreshKey }) {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to load users:", err);
    }
  };

  // 🔥 reload users when refreshKey changes
  useEffect(() => {
    loadUsers();
  }, [refreshKey]);

  return (
    <div className="box">
      <h3>Users</h3>

      {users.length === 0 && <p>No users created yet</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <b>{user.name}</b>
            <br />
            <small>ID: {user.id}</small>
          </li>
        ))}
      </ul>

      <button onClick={loadUsers}>Refresh Users</button>
    </div>
  );
}
