import { useState } from "react";

import AddUser from "./components/AddUser";
import UserList from "./components/UserList";
import CreateGroup from "./components/CreateGroup";
import GroupList from "./components/GroupList";
import AddExpense from "./components/AddExpense";
import Balances from "./components/Balances";

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshAll = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="container">
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Expense Sharing App
      </h1>

      {/* ---------------- Users Section ---------------- */}
      <div className="box">
        <h2>Users</h2>
        <AddUser onChange={refreshAll} />
        <UserList refreshKey={refreshKey} />
      </div>

      {/* ---------------- Groups Section ---------------- */}
      <div className="box">
        <h2>Groups</h2>
        <CreateGroup onCreate={refreshAll} />
        <GroupList refreshKey={refreshKey} />
      </div>

      {/* ---------------- Expenses & Balances Section ---------------- */}
      <div className="box">
        <h2>Expenses & Balances</h2>
        <AddExpense onChange={refreshAll} />
        <Balances refreshKey={refreshKey} />
      </div>
    </div>
  );
}
