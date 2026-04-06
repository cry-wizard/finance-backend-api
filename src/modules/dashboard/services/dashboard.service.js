import { Finance } from "../../finance/models/finance.model.js";
import mongoose from "mongoose";

export const getDashboardData = async (userId) => {
  const userObjectId = new mongoose.Types.ObjectId(userId);

  // Total income & expense
  const totals = await Finance.aggregate([
    { $match: { createdBy: userObjectId } },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
      },
    },
  ]);

  let totalIncome = 0;
  let totalExpense = 0;

  totals.forEach((item) => {
    if (item._id === "income") totalIncome = item.total;
    if (item._id === "expense") totalExpense = item.total;
  });

  // Category-wise totals
  const categoryWise = await Finance.aggregate([
    { $match: { createdBy: userObjectId } },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" },
      },
    },
  ]);

  // Recent transactions
  const recent = await Finance.find({ createdBy: userId })
    .sort({ createdAt: -1 })
    .limit(5);

  return {
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
    categoryWise,
    recentTransactions: recent,
  };
};