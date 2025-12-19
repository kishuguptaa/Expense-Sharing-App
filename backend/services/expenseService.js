exports.calculateExpense = (group, expense) => {
  const { paidBy, amount, splitType, splits } = expense;

  switch (splitType) {
    case "EQUAL":
      const perPerson = amount / group.members.length;
      group.members.forEach((member) => {
        if (member !== paidBy) {
          group.balances[member] -= perPerson;
          group.balances[paidBy] += perPerson;
        }
      });
      break;

    case "EXACT":
      Object.entries(splits).forEach(([user, amt]) => {
        const userId = user;
        if (userId !== paidBy) {
          group.balances[userId] -= amt;
          group.balances[paidBy] += amt;
        }
      });
      break;

    case "PERCENTAGE":
      Object.entries(splits).forEach(([user, percent]) => {
        const amt = (amount * percent) / 100;
        const userId = user;
        if (userId !== paidBy) {
          group.balances[userId] -= amt;
          group.balances[paidBy] += amt;
        }
      });
      break;

    default:
      throw new Error("Invalid split type");
  }
};
