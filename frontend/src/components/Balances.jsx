import { useEffect, useState } from "react";
import api from "../api";

export default function Balances({ refreshKey }) {
  const [groupId, setGroupId] = useState("");
  const [balances, setBalances] = useState([]);
  const [users, setUsers] = useState({});
  const [groups, setGroups] = useState([]);
  const [summary, setSummary] = useState({});

  // Load users & groups
  useEffect(() => {
    const fetchData = async () => {
      const [u, g] = await Promise.all([
        api.get("/users"),
        api.get("/groups"),
      ]);

      const map = {};
      u.data.forEach((x) => (map[x.id] = x.name));

      setUsers(map);
      setGroups(g.data);
    };
    fetchData();
  }, [refreshKey]);

  const fetchBalances = async () => {
    if (!groupId) return alert("Select group");

    const res = await api.get(`/groups/${groupId}/balances`);
    setBalances(res.data);

    // Build per-user summary
    const temp = {};
    res.data.forEach(({ from, to, amount }) => {
      temp[from] = (temp[from] || 0) - amount;
      temp[to] = (temp[to] || 0) + amount;
    });
    setSummary(temp);
  };

  const settle = async (from, to, amount) => {
    await api.post(`/groups/${groupId}/settle`, {
      from,
      to,
      amount,
    });

    alert("Settled successfully!");
    fetchBalances(); // refresh balances
  };

  return (
    <div className="box">
      <h3>Group Balances</h3>

      {/* Select Group */}
      <select value={groupId} onChange={(e) => setGroupId(e.target.value)}>
        <option value="">Select Group</option>
        {groups.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>

      <button onClick={fetchBalances}>Get Balances</button>

      {/* USER SUMMARY */}
      {Object.keys(summary).length > 0 && (
        <>
          <h4>User Summary</h4>
          <ul>
            {Object.entries(summary).map(([id, amt]) => (
              <li key={id} className="balance-item">
                <b>{users[id]}</b>{" "}
                {amt < 0
                  ? `owes ₹${Math.abs(amt)}`
                  : `gets ₹${amt}`}
              </li>
            ))}
          </ul>
        </>
      )}

      {/* SIMPLIFIED BALANCES */}
      <h4>Who Owes Whom</h4>

      {balances.length === 0 && <p>No dues 🎉</p>}

      <ul>
        {balances.map((b, i) => (
          <li key={i}>
            <b>{users[b.from]}</b> owes <b>{users[b.to]}</b> ₹{b.amount}

            <button
              style={{ marginTop: "6px" }}
              onClick={() => settle(b.from, b.to, b.amount)}
            >
              Settle
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
