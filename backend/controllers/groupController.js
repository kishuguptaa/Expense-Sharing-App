const { v4: uuidv4 } = require("uuid");
const { groups } = require("../data/store");
const { calculateExpense } = require("../services/expenseService");
const { simplifyBalances } = require("../services/balanceService");

// ---------------- CREATE GROUP ----------------
exports.createGroup = (req, res) => {
  const { name, members } = req.body;

  const id = uuidv4();
  groups[id] = {
    id,
    name,
    members,
    balances: {}
  };

  // initialize balances
  members.forEach(m => {
    groups[id].balances[m] = 0;
  });

  res.status(201).json(groups[id]);
};

// ---------------- ADD EXPENSE ----------------
exports.addExpense = (req, res) => {
  const { groupId } = req.params;
  const expense = req.body;

  const group = groups[groupId];
  if (!group) {
    return res.status(404).json({ error: "Group not found" });
  }

  calculateExpense(group, expense);

  res.json({
    message: "Expense added successfully",
    balances: group.balances
  });
};

// ---------------- GET SIMPLIFIED BALANCES ----------------
exports.getBalances = (req, res) => {
  const { groupId } = req.params;

  const group = groups[groupId];
  if (!group) {
    return res.status(404).json({ error: "Group not found" });
  }

  const simplified = simplifyBalances(group.balances);
  res.json(simplified);
};

// ---------------- SETTLE DUES ----------------
exports.settleDue = (req, res) => {
  const { groupId } = req.params;
  const { from, to, amount } = req.body;

  const group = groups[groupId];
  if (!group) {
    return res.status(404).json({ error: "Group not found" });
  }

  const amt = Number(amount);
  if (amt <= 0) {
    return res.status(400).json({ error: "Invalid amount" });
  }

  // Update balances
  group.balances[from] += amt;
  group.balances[to] -= amt;

  res.json({
    message: "Settlement successful",
    balances: group.balances
  });
};

// ---------------- GET ALL GROUPS ----------------
exports.getGroups = (req, res) => {
  res.json(Object.values(groups));
};
