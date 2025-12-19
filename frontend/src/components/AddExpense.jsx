import { useEffect, useState } from "react";
import api from "../api";

export default function AddExpense() {
  const [groups, setGroups] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState("");
  const [members, setMembers] = useState([]);
  const [paidBy, setPaidBy] = useState("");
  const [amount, setAmount] = useState("");
  const [splitType, setSplitType] = useState("EQUAL");
  const [splits, setSplits] = useState({});

  // Load groups & users
  useEffect(() => {
    const loadData = async () => {
      const g = await api.get("/groups");
      const u = await api.get("/users");
      setGroups(g.data);
      setUsers(u.data);
    };
    loadData();
  }, []);

  // Update members when group changes
  useEffect(() => {
    const group = groups.find(g => g.id === selectedGroup);
    if (group) {
      setMembers(users.filter(u => group.members.includes(u.id)));
      setSplits({});
    } else {
      setMembers([]);
    }
    setPaidBy("");
  }, [selectedGroup, groups, users]);

  const handleSplitChange = (userId, value) => {
    setSplits(prev => ({
      ...prev,
      [userId]: Number(value)
    }));
  };

  const handleAddExpense = async () => {
    if (!selectedGroup || !paidBy || !amount) {
      alert("Please fill all fields");
      return;
    }

    try {
      await api.post(`/groups/${selectedGroup}/expenses`, {
        paidBy,
        amount: Number(amount),
        splitType,
        splits: splitType === "EQUAL" ? undefined : splits
      });

      alert("Expense added successfully!");
      setAmount("");
      setSplits({});
    } catch (err) {
      console.error(err);
      alert("Failed to add expense");
    }
  };

  return (
    <div className="box">
      <h3>Add Expense</h3>

      {/* Group */}
      <select value={selectedGroup} onChange={e => setSelectedGroup(e.target.value)}>
        <option value="">Select Group</option>
        {groups.map(g => (
          <option key={g.id} value={g.id}>{g.name}</option>
        ))}
      </select>

      {/* Paid by */}
      <select value={paidBy} onChange={e => setPaidBy(e.target.value)}>
        <option value="">Paid By</option>
        {members.map(m => (
          <option key={m.id} value={m.id}>{m.name}</option>
        ))}
      </select>

      {/* Amount */}
      <input
        type="number"
        placeholder="Total Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      {/* Split Type */}
      <select value={splitType} onChange={e => setSplitType(e.target.value)}>
        <option value="EQUAL">Equal Split</option>
        <option value="EXACT">Exact Amount</option>
        <option value="PERCENTAGE">Percentage</option>
      </select>

      {/* Split Inputs */}
      {splitType !== "EQUAL" && members.map(m => (
        <input
          key={m.id}
          type="number"
          placeholder={
            splitType === "EXACT"
              ? `${m.name} amount`
              : `${m.name} %`
          }
          onChange={e => handleSplitChange(m.id, e.target.value)}
        />
      ))}

      <button onClick={handleAddExpense}>Add Expense</button>
    </div>
  );
}
