import express from "express";
import { getDashboard } from "../controllers/dashboard.controller.js";

import { authMiddleware } from "../../../middleware/auth.middleware.js";
import { roleMiddleware } from "../../../middleware/role.middleware.js";
import { ROLES } from "../../../utils/constants.js";

const router = express.Router();

// All roles can access dashboard
router.get(
  "/",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER),
  getDashboard
);

export default router;