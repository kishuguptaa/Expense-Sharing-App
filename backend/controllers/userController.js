const { v4: uuidv4 } = require("uuid");
const { users } = require("../data/store");

exports.createUser = (req, res) => {
  const { name } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ message: "Name is required" });
  }

  const id = uuidv4();
  users[id] = { id, name };

  res.status(201).json(users[id]);
};

exports.getUsers = (req, res) => {
  res.json(Object.values(users));
};
