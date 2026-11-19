
import express from "express";

import { getStaffLoginController } from "../Controllers/StaffControllers/getStaffLoginController.js";
import { updateMenuController } from "../Controllers/MenuControllers/updateMenuController.js";
import { verifyToken, authorizeStaffRole } from "../middleware/authMiddleware.js";

const router = express.Router();

// Staff Login
router.get("/login", getStaffLoginController);

// JWT Authentication and Authorization
router.use(verifyToken, authorizeStaffRole("Manager"));

// Update Menu
router.put("/menu/:id", updateMenuController);

export default router;
