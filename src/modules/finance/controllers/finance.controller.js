import * as financeService from "../services/finance.service.js";

export const createFinance = async (req, res) => {
  try {
    const record = await financeService.createRecord(
      req.body,
      req.user.id
    );

    res.status(201).json({
      success: true,
      data: record,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getFinance = async (req, res) => {
  try {
    const records = await financeService.getRecords(
      req.query,
      req.user
    );

    res.json({
      success: true,
      data: records,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateFinance = async (req, res) => {
  try {
    const updated = await financeService.updateRecord(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteFinance = async (req, res) => {
  try {
    await financeService.deleteRecord(req.params.id);

    res.json({
      success: true,
      message: "Record deleted",
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};