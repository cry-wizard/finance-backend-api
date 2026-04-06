import * as dashboardService from "../services/dashboard.service.js";

export const getDashboard = async (req, res) => {
  try {
    const data = await dashboardService.getDashboardData(req.user.id);

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};