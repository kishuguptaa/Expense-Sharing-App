import { useEffect, useState } from "react";
import api from "../api";

export default function CreateGroup({ onCreate }) {
  const [name, setName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [users, setUsers] = useState([]);
  const [group, setGroup] = useState(null);

  // Load users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users");
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, []);

  const toggleMember = (id) => {
    setSelectedMembers((prev) =>
      prev.includes(id)
        ? prev.filter((m) => m !== id)
        : [...prev, id]
    );
  };

  const createGroup = async () => {
    if (!name.trim() || selectedMembers.length === 0) {
      alert("Please enter group name and select members");
      return;
    }

    try {
      const res = await api.post("/groups", {
        name: name.trim(),
        members: selectedMembers,
      });

      setGroup(res.data);
      setName("");
      setSelectedMembers([]);

      // 🔥 trigger group refresh in App
      if (onCreate) onCreate();
    } catch (err) {
      alert("Backend error");
      console.error(err);
    }
  };

  return (
    <div className="box">
      <h3>Create Group</h3>

      <input
        placeholder="Group Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div style={{ margin: "10px 0" }}>
        <strong>Select Members:</strong>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {users.map((u) => (
            <li key={u.id}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedMembers.includes(u.id)}
                  onChange={() => toggleMember(u.id)}
                />
                {" "}{u.name}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <button onClick={createGroup}>Create</button>

      {group && (
        <div style={{ marginTop: "10px" }}>
          <strong>Group Created!</strong>
          <p><b>ID:</b> {group.id}</p>
          <p><b>Name:</b> {group.name}</p>
        </div>
      )}
    </div>
  );
}
