const express = require("express");
const router = express.Router();
const groupController = require("../controllers/groupController");

router.get("/", groupController.getGroups);
router.post("/", groupController.createGroup);
router.post("/:groupId/expenses", groupController.addExpense);
router.get("/:groupId/balances", groupController.getBalances);
router.post("/:groupId/settle", groupController.settleDue);

module.exports = router;
