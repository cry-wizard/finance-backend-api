import express from "express";
import authRoutes from "./modules/auth/routes/auth.routes.js";
import { authMiddleware } from "./middleware/auth.middleware.js";
import { roleMiddleware } from "./middleware/role.middleware.js";
import { ROLES } from "./utils/constants.js";
import financeRoutes from "./modules/finance/routes/finance.routes.js";
import dashboardRoutes from "./modules/dashboard/routes/dashboard.routes.js";

export const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/finance", financeRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Protected route (only admin)
app.get(
  "/api/admin",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  (req, res) => {
    res.json({
      message: "Welcome Admin",
    });
  },
);

// Protected route (admin + analyst)
app.get(
  "/api/analytics",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN, ROLES.ANALYST),
  (req, res) => {
    res.json({
      message: "Analytics data",
    });
  },
);

// Viewer allowed
app.get(
  "/api/dashboard",
  authMiddleware,
  roleMiddleware(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER),
  (req, res) => {
    res.json({
      message: "Dashboard data",
    });
  },
);

app.get("/", (req, res) => {
  res.send("API is running...");
});
