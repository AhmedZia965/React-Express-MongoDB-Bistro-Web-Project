
import express from "express";

import { addMenuController } from "../controllers/MenuControllers/addMenuController.js";
import { getMenuController } from "../controllers/MenuControllers/getMenuController.js";
import { updateMenuController } from "../controllers/MenuControllers/updateMenuController.js";
import { deleteMenuController } from "../controllers/MenuControllers/deleteMenuController.js";

import { verifyToken, authorizeStaffRole } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all menu items (Public)
router.get("/", getMenuController);

// Staff Authentication and Authorization
router.use(verifyToken, authorizeStaffRole("Manager"));

// Add a menu item
router.post("/", addMenuController);

// Update a menu item
router.put("/:id", updateMenuController);

// Delete a menu item
router.delete("/:id", deleteMenuController);

export default router;
