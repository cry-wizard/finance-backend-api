import express from "express";
import {
  createFinance,
  getFinance,
  updateFinance,
  deleteFinance,
} from "../controllers/finance.controller.js";

import { authMiddleware } from "../../../middleware/auth.middleware.js";
import { roleMiddleware } from "../../../middleware/role.middleware.js";
import { ROLES } from "../../../utils/constants.js";

const router = express.Router();

// Create → Admin only
router.post(
  "/",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  createFinance
);

// Read → All roles
router.get(
  "/",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER),
  getFinance
);

// Update → Admin only
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  updateFinance
);

// Delete → Admin only
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  deleteFinance
);

export default router;