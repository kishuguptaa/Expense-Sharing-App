import { useEffect, useState } from "react";
import api from "../api";

export default function GroupList({ refreshKey }) {
  const [groups, setGroups] = useState([]);
  const [users, setUsers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      // Fetch users
      const userRes = await api.get("/users");
      const userMap = {};
      userRes.data.forEach((u) => {
        userMap[u.id] = u.name;
      });

      // Fetch groups
      const groupRes = await api.get("/groups");

      setUsers(userMap);
      setGroups(groupRes.data);
    } catch (err) {
      console.error("Failed to load groups:", err);
      setError("Failed to load groups. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 reload when refreshKey changes
  useEffect(() => {
    loadData();
  }, [refreshKey]);

  return (
    <div className="box">
      <h3>Groups</h3>

      {loading && <p>Loading groups...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="scroll-box">
        {groups.length === 0 && !loading && <p>No groups created yet.</p>}

        {groups.map((group) => (
          <div key={group.id} className="group-card">
            <h4>{group.name}</h4>
            <small>Group ID: {group.id}</small>

            <p><b>Members:</b></p>
            <ul>
              {group.members.map((memberId) => (
                <li key={memberId}>
                  {users[memberId] || "Unknown"}
                  <br />
                  <small>ID: {memberId}</small>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <button onClick={loadData} style={{ marginTop: "10px" }}>
        Refresh Groups
      </button>
    </div>
  );
}
