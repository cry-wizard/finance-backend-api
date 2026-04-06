import { Finance } from "../models/finance.model.js";

export const createRecord = async (data, userId) => {
  return await Finance.create({
    ...data,
    createdBy: userId,
  });
};

export const getRecords = async (query, user) => {
  const filter = {};

  // Filtering
  if (query.type) filter.type = query.type;
  if (query.category) filter.category = query.category;

  if (query.startDate && query.endDate) {
    filter.date = {
      $gte: new Date(query.startDate),
      $lte: new Date(query.endDate),
    };
  }

  return await Finance.find(filter).sort({ createdAt: -1 });
};

export const updateRecord = async (id, data) => {
  return await Finance.findByIdAndUpdate(id, data, { new: true });
};

export const deleteRecord = async (id) => {
  return await Finance.findByIdAndDelete(id);
};