import { useState } from "react";
import api from "../api";

export default function AddUser({ onChange }) {
  const [name, setName] = useState("");

  const createUser = async () => {
    if (!name.trim()) {
      alert("Please enter a valid name");
      return;
    }

    try {
      await api.post("/users", { name: name.trim() });
      setName("");

      // 🔥 trigger refresh in App
      if (onChange) onChange();
    } catch (err) {
      console.error("Error creating user:", err);
      alert("Failed to create user");
    }
  };

  return (
    <div className="box">
      <h3>Add User</h3>

      <input
        placeholder="User Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={createUser}>Create</button>
    </div>
  );
}
