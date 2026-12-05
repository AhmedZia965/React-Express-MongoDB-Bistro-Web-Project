
import express from "express";

import { customerController } from "../Controllers/CustomerControllers/addCustomerController.js";
import { customerLoginController } from "../Controllers/CustomerControllers/getLoginController.js";
import { getCustomerProfileController } from "../Controllers/CustomerControllers/getProfileController.js.js";
import { getCustomerAddressesController } from "../Controllers/CustomerControllers/getAddressesController.js";
import { saveCustomerAddressesController } from "../Controllers/CustomerControllers/updateAddressesController.js.js";
import { addCustomerFeedbackController } from "../Controllers/CustomerControllers/addFeedbackController.js.js";

import { updateCustomerController } from "../Controllers/CustomerControllers/updateCustomerController.js";
import { updateCustomerPasswordController } from "../Controllers/CustomerControllers/updateCustomerPasswordController.js";
import { deleteAddressController } from "../Controllers/CustomerControllers/deleteAddressController.js";
import { deleteCustomerController } from "../Controllers/CustomerControllers/deleteCustomerController.js";

import { verifyToken, authorizeRole } from "../middleware/authMiddleware.js";

const router = express.Router();

// Customer registration
router.post("/register", customerController);

// Customer login
router.post("/login", customerLoginController);

// JWT Authentication and Authorization
router.use(verifyToken, authorizeRole("customer"));

// Get customer profile
router.get("/profile/:id", getCustomerProfileController);

// Update customer profile
router.put("/profile/:id", updateCustomerController);

// Update customer password
router.put("/password/:id", updateCustomerPasswordController);

// Get customer's saved addresses
router.get("/addresses/:id", getCustomerAddressesController);

// Update customer's addresses
router.post("/addresses/:id", saveCustomerAddressesController);

// Delete a saved address
router.delete("/addresses/:id/:addressId", deleteAddressController);

// Delete customer account
router.delete("/account/:id", deleteCustomerController);

// Submit customer feedback
router.post("/feedback/:id", addCustomerFeedbackController);

export default router;
