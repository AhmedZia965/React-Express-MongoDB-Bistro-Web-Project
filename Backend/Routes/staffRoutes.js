import express from "express";

import { getStaffLoginController } from "../Controllers/StaffControllers/getStaffLoginController.js";
import { updateMenuController } from "../Controllers/MenuControllers/updateMenuController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Staff Login
router.get("/login", getStaffLoginController);

// JWT Authentication
router.use(verifyToken);

// Update Menu
router.put("/menu/:id", updateMenuController);

export default router;