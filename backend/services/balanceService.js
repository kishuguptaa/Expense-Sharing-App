exports.simplifyBalances = (balances) => {
  const creditors = [];
  const debtors = [];

  for (let user in balances) {
    if (balances[user] > 0) creditors.push([user, balances[user]]);
    if (balances[user] < 0) debtors.push([user, -balances[user]]);
  }

  const result = [];

  let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const min = Math.min(debtors[i][1], creditors[j][1]);

    result.push({
      from: debtors[i][0],
      to: creditors[j][0],
      amount: Math.round(min * 100) / 100
    });

    debtors[i][1] -= min;
    creditors[j][1] -= min;

    if (debtors[i][1] === 0) i++;
    if (creditors[j][1] === 0) j++;
  }

  return result;
};
